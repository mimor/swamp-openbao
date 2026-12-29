/**
 * `@mimor/openbao` is a vault backend: it serves the secrets under one path of
 * a key-value store of version 2 to swamp. One entry is one secret, held in
 * one field. It logs in with an AppRole and keeps its token in memory. It only
 * reads, unless `writable` is set, and never looks anywhere else for a secret.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  Bao,
  BaoError,
  type Fetch,
  parse,
  refusal,
  segment,
} from "./client.ts";

const ConfigSchema = z.object({
  address: z.string().min(1).describe(
    "OpenBao's address, such as https://bao.example.net:8200.",
  ),
  namespace: z.string().min(1).optional().describe(
    "The namespace the store is in.",
  ),
  loginMount: z.string().min(1).default("approle").describe(
    "Where the AppRole login is mounted.",
  ),
  roleId: z.string().min(1).describe("The role id of the AppRole."),
  // swamp-quality-ignore credentials-sensitive-field: the path of a file
  secretIdFile: z.string().min(1).optional().describe(
    "A file that holds the secret id. Read at every login.",
  ),
  // swamp-quality-ignore credentials-sensitive-field: the name of a variable
  secretIdEnv: z.string().min(1).optional().describe(
    "The name of an environment variable that holds the secret id.",
  ),
  mount: z.string().min(1).default("secret").describe(
    "Where the key-value store, version 2, is mounted.",
  ),
  path: z.string().min(1).optional().describe(
    "The path in the store that holds the secrets; by default its top.",
  ),
  field: z.string().min(1).default("value").describe(
    "The field of an entry that holds the secret.",
  ),
  writable: z.boolean().default(false).describe(
    "Allows swamp to write secrets here.",
  ),
  caCertFile: z.string().min(1).optional().describe(
    "A PEM file of the authority that signed the server's certificate.",
  ),
  allowHttp: z.boolean().optional().describe(
    "Allows http to another machine. Everything, secrets included, is then readable on the way.",
  ),
}).refine(
  (config) =>
    (config.secretIdFile === undefined) !== (config.secretIdEnv === undefined),
  {
    message:
      "give one of secretIdFile and secretIdEnv; the secret id itself never goes in the configuration",
  },
);

/** A key that is not there, by the code swamp tells it from a broken vault. */
class SecretNotFound extends Error {
  readonly code = "secret_not_found";
  constructor(vault: string, key: string) {
    super(`Secret '${key}' not found in vault '${vault}'`);
    this.name = "SecretNotFoundError";
  }
}

const Mount = z.object({
  data: z.object({
    options: z.object({ version: z.string().optional() }).nullish(),
  }),
});
const Listing = z.object({ data: z.object({ keys: z.array(z.string()) }) });
const Entry = z.object({
  data: z.object({
    data: z.record(z.string(), z.unknown()).nullable(),
    metadata: z.object({ version: z.number() }),
  }),
});

/** Keys swamp makes itself hold no slash, and one entry is one secret. */
const KEY = /^[^/]+$/;

/** The provider for one vault; `fetcher` is for tests. */
export function provider(
  name: string,
  given: Record<string, unknown>,
  fetcher?: Fetch,
): {
  get(key: string): Promise<string>;
  put(key: string, value: string): Promise<void>;
  list(): Promise<string[]>;
  getName(): string;
} {
  const config = ConfigSchema.parse(given);
  const { secretIdFile, secretIdEnv, field } = config;
  const secretId = async () => {
    const value = secretIdFile
      ? await Deno.readTextFile(secretIdFile)
      : Deno.env.get(secretIdEnv!) ?? "";
    if (value.trim() === "") {
      throw new Error(
        `vault '${name}' has no secret id: ${
          secretIdFile ?? secretIdEnv
        } is empty`,
      );
    }
    return value.trim();
  };
  const bao = new Bao({
    address: config.address,
    namespace: config.namespace,
    allowHttp: config.allowHttp,
    caCertFile: config.caCertFile,
    login: {
      method: "approle",
      mount: config.loginMount,
      role: config.roleId,
      secret: secretId,
    },
  }, fetcher);
  const mount = segment("mount", config.mount, true);
  const folder = config.path ? segment("path", config.path, true) + "/" : "";
  const at = (kind: string, key = "") => `${mount}/${kind}/${folder}${key}`;
  const send = (
    verb: string,
    path: string,
    more: { query?: Record<string, unknown>; body?: unknown } = {},
  ) => bao.send({ verb, path, ...more, signal: AbortSignal.timeout(30_000) });
  const refused = async (what: string, response: Response) =>
    new BaoError(
      response.status,
      `vault '${name}': ${what}`,
      bao.hide(await refusal(response)),
    );
  let known = false;
  /**
   * Throws when the store is one of version 1, to which every path of version 2
   * is just another one with nothing there.
   */
  const versioned = async () => {
    if (known) return;
    const response = await send("GET", `sys/internal/ui/mounts/${mount}`);
    const found = Mount.safeParse(await response.json().catch(() => null));
    // Who may not ask gets no answer, and is not held up for it.
    if (!response.ok || !found.success) return;
    if (found.data.data.options?.version !== "2") {
      throw new Error(
        `vault '${name}': '${config.mount}' is no key-value store of version 2`,
      );
    }
    known = true;
  };
  /** Throws unless a 404 gives no reason: with one, the store is not there. */
  const absent = async (what: string, response: Response) => {
    const why = await refusal(response);
    if (why !== "") {
      throw new BaoError(404, `vault '${name}': ${what}`, bao.hide(why));
    }
    await versioned();
  };
  /** The entry; its data is null where its last version is deleted. */
  const entry = async (key: string) => {
    const response = await send("GET", at("data", segment("key", key)));
    if (!response.ok && response.status !== 404) {
      throw await refused(`'${key}' cannot be read`, response);
    }
    const again = response.clone();
    // Zod's own message could quote the secret.
    const text = await response.text();
    let answer: unknown;
    try {
      // put writes the other fields back, so their numbers must stay as they are.
      answer = parse(text, true);
    } catch {
      // Refused below, like any other answer that is not an entry.
    }
    const parsed = Entry.safeParse(answer);
    if (!parsed.success) {
      // A deleted version is a 404 that still tells its number.
      if (response.status === 404) {
        await absent(`'${key}' cannot be read`, again);
        return undefined;
      }
      throw new Error(
        `vault '${name}': the answer for '${key}' is not one of a version 2 store`,
      );
    }
    return parsed.data.data;
  };

  return {
    get: async (key) => {
      if (!KEY.test(key)) throw new SecretNotFound(name, key);
      const found = await entry(key);
      if (!found?.data) throw new SecretNotFound(name, key);
      const value = found.data[field];
      if (typeof value !== "string") {
        throw new Error(
          `vault '${name}': '${key}' has no text in its field '${field}'`,
        );
      }
      return value;
    },
    put: async (key, value) => {
      if (!config.writable) {
        throw new Error(
          `vault '${name}' only reads: '${key}' was not written. Set writable: true to allow it`,
        );
      }
      if (!KEY.test(key)) {
        throw new Error(`vault '${name}': a key holds no slash`);
      }
      // A write replaces the whole entry, so its other fields go along, and the
      // version guards them against somebody who writes at the same time.
      const found = await entry(key);
      const cas = found?.metadata.version ?? 0;
      const response = await send("POST", at("data", segment("key", key)), {
        body: {
          data: { ...found?.data, [field]: value },
          options: { cas },
        },
      });
      if (!response.ok) {
        const why = bao.hide(await refusal(response), [value]);
        throw new BaoError(
          response.status,
          `vault '${name}': '${key}' cannot be written`,
          why,
        );
      }
      await response.body?.cancel();
    },
    list: async () => {
      const response = await send("GET", at("metadata"), {
        query: { list: "true" },
      });
      if (response.status === 404) {
        await absent("its keys cannot be listed", response);
        return [];
      }
      if (!response.ok) {
        throw await refused("its keys cannot be listed", response);
      }
      const parsed = Listing.safeParse(await response.json());
      if (!parsed.success) {
        throw new Error(
          `vault '${name}': the list is not one of a version 2 store`,
        );
      }
      // What ends in a slash is a folder, whose entries are not of this vault.
      return parsed.data.data.keys.filter((key) => !key.endsWith("/")).sort();
    },
    getName: () => name,
  };
}

/** Vault definition of `@mimor/openbao`. */
export const vault = {
  type: "@mimor/openbao",
  name: "OpenBao",
  description:
    "Serves the secrets under one path of an OpenBao key-value store (version 2) with an AppRole login; read-only unless writable is set",
  configSchema: ConfigSchema,
  createProvider: (name: string, config: Record<string, unknown>) =>
    provider(name, config),
};
