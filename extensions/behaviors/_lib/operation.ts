/**
 * Runs one operation of the API as a method. The generated types say per
 * operation what it is; everything they have in common is here.
 *
 * An answer is stored in two records: what is open, and what is secret. swamp
 * puts every field of the second in a vault and keeps a reference.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { checked } from "./archive.ts";
import {
  Bao,
  BaoError,
  type Connection,
  failures,
  type Fetch,
  parse,
  refusal,
  segment,
} from "./client.ts";

/** What the generator says about one operation. */
export interface Operation {
  /** The name of the method. */
  name: string;
  verb: string;
  /** The path; {name} is an argument, {name...} one that may hold slashes. */
  path: string;
  /** The mount it uses by default; another one shows in the record's name. */
  mount?: string;
  /** Whether names say nothing of secrets here, as in a list of loggers. */
  plain?: boolean;
  /** Arguments that go in the query. */
  query?: string[];
  /** Arguments that go in the body. */
  body?: string[];
  /** The argument that holds the less common ones of these. */
  grouped?: string;
  /** The argument that is the whole body. */
  whole?: string;
  /** The argument that names a file to send as the body. */
  upload?: string;
  /** The content type of that file. */
  sends?: string;
  /** The argument that goes in the Authorization header. */
  negotiate?: string;
  /** The argument that is a token of its own, in place of the connection's. */
  bearer?: string;
  /** Query parameters that are always sent. */
  always?: Record<string, string>;
  /** The only fields of the answer that are open; all when absent. */
  open?: string[];
  /** Fields of the answer that are secret, however deep they are. */
  closed?: string[];
  /** The field whose own fields are the answer, as in a key-value store. */
  unfold?: string;
  /** Arguments that must not come back in an error. */
  hidden?: string[];
  /** The argument that confirm must repeat; "" stands for the method's name. */
  confirm?: string;
  /** The argument that makes it need confirm; always when absent. */
  when?: string;
  /** Whether what the answer holds can never be asked for again. */
  once?: boolean;
  /** Whether it changes something though it is a GET. */
  acts?: boolean;
  /** Whether it needs no token. */
  anonymous?: boolean;
  /** Statuses besides 2xx that are an answer and no refusal. */
  answers?: number[];
  /** Arguments that choose such a status. */
  statuses?: string[];
  /**
   * Whether it may answer with a file; a text is how the only type the file may
   * have starts, and a list how each does. Anything else must be JSON.
   */
  file?: boolean | string | string[];
  /** A field without which the answer is a refusal, and what to say then. */
  needs?: { field: string; why: string };
  /** Whether that file is a raft snapshot, which must be whole. */
  snapshot?: boolean;
  /** Whether it answers without end, so that `seconds` stops it. */
  endless?: boolean;
}

/** The global arguments of every type: the server, and who asks. */
export const ConnectionArgs = z.object({
  address: z.string().optional().describe(
    "OpenBao's address, such as https://bao.example.net:8200. By default the BAO_ADDR environment variable.",
  ),
  namespace: z.string().optional().describe(
    "The namespace to work in. By default the BAO_NAMESPACE environment variable.",
  ),
  token: z.string().meta({ sensitive: true }).optional().describe(
    "A token. Wire it with a vault expression. By default tokenFile, then the BAO_TOKEN environment variable.",
  ),
  // swamp-quality-ignore credentials-sensitive-field: the path of a file
  tokenFile: z.string().optional().describe(
    "A file that holds the token, such as the sink of an OpenBao Agent.",
  ),
  login: z.object({
    method: z.enum([
      "approle",
      "userpass",
      "ldap",
      "radius",
      "jwt",
      "kubernetes",
      "cert",
    ]).describe("The login method."),
    mount: z.string().optional().describe(
      "Where it is mounted; by default its own name.",
    ),
    role: z.string().optional().describe(
      "The role id for approle; the role for jwt, kubernetes and cert.",
    ),
    username: z.string().optional().describe(
      "The user, for userpass, ldap and radius.",
    ),
    secret: z.string().meta({ sensitive: true }).optional().describe(
      "The secret id, password or JWT. Wire it with a vault expression.",
    ),
    // swamp-quality-ignore credentials-sensitive-field: the path of a file
    secretFile: z.string().optional().describe(
      "A file that holds the secret, in place of secret.",
    ),
    // swamp-quality-ignore credentials-sensitive-field: the name of a variable
    secretEnv: z.string().optional().describe(
      "An environment variable that holds the secret, in place of secret.",
    ),
  }).optional().describe(
    "Logs in for a token, in place of token and tokenFile.",
  ),
  caCertFile: z.string().optional().describe(
    "A PEM file of the authority that signed the server's certificate. By default the BAO_CACERT environment variable.",
  ),
  clientCertFile: z.string().optional().describe(
    "A PEM file with a client certificate, for the cert login.",
  ),
  clientKeyFile: z.string().optional().describe(
    "A PEM file with the key of the client certificate.",
  ),
  allowHttp: z.boolean().optional().describe(
    "Allows http to another machine. Everything, secrets included, is then readable on the way.",
  ),
});

/** The arguments of every method. */
export const common = {
  record: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/).optional()
    .describe(
      "The name to store the answer under; by default the method and what it was asked about.",
    ),
  wrapTtl: z.union([z.string(), z.number()]).optional().describe(
    "Has OpenBao wrap the answer: only a token that unwraps it once, within this time, comes back.",
  ),
};

/** The resources of every type. */
export const resources = {
  answer: {
    description: "What OpenBao answered, without its secrets.",
    schema: z.looseObject({
      operation: z.string().describe("The operation, as the API writes it."),
      status: z.number().describe("The HTTP status."),
      at: z.string().describe("When it was answered."),
      data: z.unknown().optional().describe("The answer."),
      warnings: z.array(z.string()).optional().describe(
        "What OpenBao warned of.",
      ),
      lease: z.unknown().optional().describe(
        "The lease of what was given, if any.",
      ),
      auth: z.unknown().optional().describe(
        "The token that was given, without the token itself.",
      ),
      wrapped: z.unknown().optional().describe(
        "How the answer was wrapped, without the token.",
      ),
      secrets: z.array(z.string()).optional().describe(
        "The names of the fields in the secret record.",
      ),
    }),
    lifetime: "infinite" as const,
    garbageCollection: 10,
  },
  secret: {
    description: "The secrets of an answer, each field in a vault.",
    schema: z.looseObject({}),
    sensitiveOutput: true,
    lifetime: "infinite" as const,
    garbageCollection: 10,
  },
};

/** The files of every type. */
export const files = {
  download: {
    description:
      "An answer that is not JSON: a snapshot, a certificate, a profile, a log.",
    contentType: "application/octet-stream",
    lifetime: "infinite" as const,
    garbageCollection: 5,
  },
};

type Handle = { name: string };

/** What the methods use of the context swamp gives them. */
export interface Context {
  /** The connection. */
  globalArgs: z.infer<typeof ConnectionArgs>;
  /** Fires when the run is cancelled. */
  signal: AbortSignal;
  /** The log of the run. */
  logger: {
    info(message: string, props?: Record<string, unknown>): void;
    warning(message: string, props?: Record<string, unknown>): void;
  };
  /** Writes a new version of a record. */
  writeResource: (
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ) => Promise<Handle>;
  /** Opens a new version of a file. */
  createFileWriter: (
    spec: string,
    name: string,
    overrides?: { contentType?: string },
  ) => {
    writeStream(stream: ReadableStream<Uint8Array>): Promise<Handle>;
  };
}

type Fields = Record<string, unknown>;

const isFields = (value: unknown): value is Fields =>
  value !== null && typeof value === "object" && !Array.isArray(value);

async function fromFile(what: string, path: string): Promise<string> {
  const value = (await Deno.readTextFile(path)).trim();
  if (value === "") throw new Error(`${what} ${path} is empty`);
  return value;
}

/** The connection the global arguments and the environment describe. */
export function connection(args: z.infer<typeof ConnectionArgs>): Connection {
  const env = (name: string) => Deno.env.get(name)?.trim() || undefined;
  const address = args.address?.trim() || env("BAO_ADDR");
  if (!address) throw new Error("no address: give address, or set BAO_ADDR");
  const { login, tokenFile } = args;
  if (login && (args.token || tokenFile)) {
    throw new Error("give login, or token or tokenFile, not both");
  }
  const token = args.token?.trim() ||
    (tokenFile ? undefined : env("BAO_TOKEN"));
  let secret: (() => Promise<string>) | undefined;
  if (login) {
    const { secretFile, secretEnv } = login;
    if (
      [login.secret, secretFile, secretEnv].filter((one) => one !== undefined)
        .length > 1
    ) {
      throw new Error(
        "the login takes one of secret, secretFile and secretEnv",
      );
    }
    if (secretFile) secret = () => fromFile("secretFile", secretFile);
    else if (secretEnv) {
      secret = () => {
        const value = env(secretEnv);
        return value
          ? Promise.resolve(value)
          : Promise.reject(new Error(`${secretEnv} is not set`));
      };
    } else if (login.secret) {
      secret = () => Promise.resolve(login.secret!.trim());
    }
  }
  return {
    address,
    namespace: args.namespace?.trim() || env("BAO_NAMESPACE"),
    allowHttp: args.allowHttp,
    caCertFile: args.caCertFile ?? env("BAO_CACERT"),
    clientCertFile: args.clientCertFile,
    clientKeyFile: args.clientKeyFile,
    ...(login
      ? {
        login: {
          method: login.method,
          mount: login.mount,
          role: login.role,
          username: login.username,
          secret,
        },
      }
      : token
      ? { token: () => Promise.resolve(token) }
      : tokenFile
      ? { token: () => fromFile("tokenFile", tokenFile) }
      : {}),
  };
}

/**
 * Names that hold a secret wherever they turn up, also in an answer that is
 * open: a net under the rules of the generator.
 */
const SECRET_NAME =
  /(^|[_-])(password|passwd|bindpass|secret|secret_id|secret_id_accessor|secret_key|client_secret|api_key|token|jwt|private_key|connection_url|tls_certificate_key|pem_bundle|pem_json)$/i;

/** A private key in PEM, which some answers give in a field for something else. */
const PRIVATE_KEY = /PRIVATE KEY-----/;

/**
 * Takes every value that is secret by its name or by what it holds out of
 * `value`, into `secret`.
 */
function sift(
  value: unknown,
  secret: Fields,
  closed: string[] = [],
  at: string[] = [],
): unknown {
  if (typeof value === "string" && PRIVATE_KEY.test(value)) {
    secret[at.join("_") || "data"] = value;
    return "(secret)";
  }
  if (Array.isArray(value)) {
    return value.map((one, index) =>
      sift(one, secret, closed, [...at, String(index)])
    );
  }
  if (!isFields(value)) return value;
  const open: Fields = {};
  for (const [name, inner] of Object.entries(value)) {
    const empty = inner === null || inner === "";
    if (
      !empty &&
      (closed.includes(name) ||
        typeof inner === "string" &&
          (SECRET_NAME.test(name) || PRIVATE_KEY.test(inner)))
    ) secret[[...at, name].join("_")] = inner;
    else open[name] = sift(inner, secret, closed, [...at, name]);
  }
  return open;
}

/** An answer in its two halves. */
export interface Halves {
  open: Fields;
  secret: Fields;
}

/** Splits an answer in what is open and what is secret. */
export function split(op: Operation, answer: unknown): Halves {
  const secret: Fields = {};
  const open: Fields = {};
  const top = isFields(answer) ? answer : { data: answer };
  // Most answers come in an envelope; some of /sys and OIDC do not.
  const enveloped = "request_id" in top || "auth" in top || !isFields(answer);
  let data: unknown = enveloped ? top.data : top;
  if (isFields(data)) {
    const seen: Fields = {};
    for (const [name, value] of Object.entries(data)) {
      const closed = op.closed?.includes(name) ||
        (op.open !== undefined && !op.open.includes(name));
      // What is empty is no secret, and one who reads the field must find it.
      if (!closed || value === "" || value === null) seen[name] = value;
      else if (name === op.unfold && isFields(value)) {
        Object.assign(secret, value);
      } else secret[name] = value;
    }
    data = op.plain ? seen : sift(seen, secret, op.closed);
    if (Object.keys(data as Fields).length > 0) open.data = data;
  } else if (data !== null && data !== undefined) {
    if (op.open !== undefined) secret.data = data;
    else open.data = sift(data, secret, op.closed);
  }
  if (!enveloped) return { open, secret };
  if (Array.isArray(top.warnings) && top.warnings.length > 0) {
    open.warnings = top.warnings;
  }
  if (top.lease_id) {
    open.lease = {
      id: top.lease_id,
      duration: top.lease_duration,
      renewable: top.renewable,
    };
  }
  for (
    const [part, name, prefix] of [["auth", "auth", ""], [
      "wrap_info",
      "wrapped",
      "wrapping_",
    ]]
  ) {
    const given = top[part];
    if (!isFields(given)) continue;
    const { client_token, token, accessor, wrapped_accessor, ...rest } = given;
    if (client_token) secret[prefix + "client_token"] = client_token;
    if (token) secret[prefix + "token"] = token;
    if (accessor) secret[prefix + "accessor"] = accessor;
    if (wrapped_accessor) secret.wrapped_accessor = wrapped_accessor;
    open[name] = sift(rest, secret, [], [part]);
  }
  return { open, secret };
}

/**
 * A name for the record, unique for the method and what it was asked: the
 * arguments in the path, each with its name.
 */
async function recordName(
  op: Operation,
  asked: [string, string][],
): Promise<string> {
  const plain = [op.name, ...asked.map(([, value]) => value)].join("-");
  const safe = plain.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/[-.]+$/, "")
    .slice(0, 80);
  // Two that differ only in what was replaced must not share a record, nor two
  // that differ in where one value ends, nor one with the secrets of another.
  const sure = safe === plain && asked.length <= 1 &&
    asked[0]?.[0] !== "mount" && !/-(secret|file|ready)$/.test(plain);
  if (sure) return safe;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify([op.name, ...asked])),
  );
  return safe + "-" +
    [...new Uint8Array(digest).slice(0, 4)].map((byte) =>
      byte.toString(16).padStart(2, "0")
    ).join("");
}

/** Every text in a value, however deep, but not in a field of that name. */
function* texts(value: unknown, except?: string): Generator<string> {
  if (typeof value === "string") yield value;
  else if (Array.isArray(value)) {
    for (const one of value) yield* texts(one, except);
  } else if (isFields(value)) {
    for (const [name, one] of Object.entries(value)) {
      if (name !== except) yield* texts(one, except);
    }
  }
}

const reason = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

/** The method that runs this operation. */
export function run(op: Operation, fetcher?: Fetch) {
  return async (
    { ...args }: Fields,
    context: Context,
  ): Promise<{ dataHandles: Handle[] }> => {
    if (op.grouped) Object.assign(args, args[op.grouped]);
    const asked: [string, string][] = [];
    const inPath: string[] = [];
    const given = op.path.replace(
      /\{([\w-]+)(\.\.\.)?\}(\?)?/g,
      (_match, name, deep, optional) => {
        const value = args[name];
        inPath.push(name);
        if (
          optional &&
          (value === undefined || deep && /^\/*$/.test(String(value)))
        ) return "";
        if (
          typeof value !== "string" && typeof value !== "number"
        ) throw new Error(`${name} is not given`);
        if (name !== "mount" || value !== op.mount) {
          asked.push([name, String(value)]);
        }
        return segment(
          name,
          String(value),
          deep !== undefined || name === "mount",
        );
      },
    ).replace(/\/+/g, "/");
    // Only a part that was left out leaves a slash that is not the server's.
    const path = op.path.endsWith("?") ? given.replace(/\/$/, "") : given;
    if (op.confirm !== undefined && (!op.when || args[op.when])) {
      const named = op.confirm !== "" &&
        !(op.when && args[op.confirm] === undefined);
      const target = named ? String(args[op.confirm] ?? "") : op.name;
      if (target === "" || args.confirm !== target) {
        throw new Error(
          `${op.name} cannot be undone. To go on, set confirm to ${
            !named ? "the name of this method" : `the value of ${op.confirm}`
          }`,
        );
      }
    }
    // An argument in extra would win from the one that confirm was held against.
    const plain = (name: string) => name.replaceAll("-", "_");
    const own = [...op.body ?? [], ...inPath].map(plain);
    for (const name of Object.keys((args.extra as Fields | undefined) ?? {})) {
      if (own.includes(plain(name))) {
        throw new Error(
          `${name} is an argument of ${op.name}: give it there, not in extra`,
        );
      }
    }
    const pick = (names: string[] = []) =>
      Object.fromEntries(
        names.filter((name) => args[name] !== undefined).map((
          name,
        ) => [name, args[name]]),
      );
    const body = op.whole
      ? args[op.whole] ?? {}
      : op.body
      ? { ...pick(op.body), ...(args.extra as Fields | undefined) }
      : undefined;
    /** An argument for a header, which Deno would empty at a line break. */
    const line = (name: string) => {
      const value = String(args[name]).trim();
      if (value === "" || /[^!-~]/.test(value)) {
        throw new Error(
          `${name} must be one line without spaces; nothing was sent`,
        );
      }
      return value;
    };
    // As given and as sent: a header takes it without the line end.
    const hidden = [...texts(pick(op.hidden)), ...texts(args.extra)]
      .flatMap((one) => [one, one.trim()]).filter((one) => one !== "");
    const name = (args.record as string | undefined) ??
      await recordName(op, asked);
    const operation = `${op.verb} /${path}`;

    const bao = new Bao(connection(context.globalArgs), fetcher);
    let upload: Deno.FsFile | undefined;
    const dataHandles: Handle[] = [];
    try {
      if (op.once) {
        // Shows that a vault takes secrets, before there is one to lose.
        await context.writeResource("secret", name + "-ready", { ready: "yes" })
          .catch((error) => {
            throw new Error(
              `nothing was sent, for swamp cannot store a secret: ${
                reason(error)
              }`,
            );
          });
      }
      if (op.upload) {
        upload = await Deno.open(String(args[op.upload]), { read: true });
      }
      const seconds = op.endless ? Number(args.seconds) : undefined;
      const stop = seconds === undefined
        ? undefined
        : AbortSignal.timeout(seconds * 1000);
      const response = await bao.send({
        verb: op.verb === "LIST" || op.verb === "SCAN" || op.verb === "ACME"
          ? "GET"
          : op.verb,
        path,
        query: {
          ...(op.verb === "LIST"
            ? { list: "true" }
            : op.verb === "SCAN"
            ? { scan: "true" }
            : {}),
          ...op.always,
          ...pick(op.query),
        },
        body,
        upload: upload?.readable,
        headers: {
          ...(args.wrapTtl === undefined
            ? {}
            : { "X-Vault-Wrap-TTL": String(args.wrapTtl) }),
          ...(op.sends ? { "Content-Type": op.sends } : {}),
          ...(op.negotiate
            ? { Authorization: `Negotiate ${line(op.negotiate)}` }
            : {}),
          ...(op.bearer ? { Authorization: `Bearer ${line(op.bearer)}` } : {}),
        },
        anonymous: op.anonymous,
        bearer: op.bearer !== undefined,
        // Deno repeats a header it does not take.
        hidden,
        writes: op.acts,
        signal: context.signal,
      });
      const { status } = response;
      const answered = response.ok || op.answers?.includes(status) ||
        op.statuses?.some((name) => args[name] === status);
      if (!answered) {
        // An empty list is a 404 without a reason.
        const why = await refusal(response);
        if (
          !(status === 404 && why === "" &&
            (op.verb === "LIST" || op.verb === "SCAN" || op.always?.list))
        ) {
          throw new BaoError(status, op.name, bao.hide(why, hidden));
        }
      }
      const stamp = { operation, status, at: new Date().toISOString() };
      const type = response.headers.get("Content-Type") ?? "";
      if (
        op.file &&
        (op.file === true ||
          [op.file].flat().some((one) => type.startsWith(one))) &&
        answered && response.body && !type.includes("json") &&
        op.verb !== "HEAD" && status !== 204
      ) {
        const stream = op.snapshot
          ? checked(response.body)
          : stop
          ? until(response.body, stop)
          : response.body;
        dataHandles.push(
          await context.createFileWriter(
            "download",
            name + "-file",
            type ? { contentType: type } : undefined,
          )
            .writeStream(stream),
        );
        dataHandles.push(await context.writeResource("answer", name, stamp));
        context.logger.info("{operation} answered with a file", { operation });
        return { dataHandles };
      }
      const text = answered
        ? await response.text().catch((error) => {
          throw new Error(
            bao.hide(
              `${op.name}: OpenBao answers ${status}, but the answer broke off: ${
                reason(error)
              }. The request itself was accepted`,
              hidden,
            ),
          );
        })
        : "";
      let halves: Halves = {
        open: answered ? {} : { data: { keys: [] } },
        secret: {},
      };
      if (text !== "") {
        let answer: unknown;
        try {
          answer = parse(text);
        } catch {
          throw new Error(
            `${op.name}: OpenBao's answer is no JSON; the request itself was accepted`,
          );
        }
        halves = split(op, answer);
        const { data } = answer as { data?: Fields | null };
        if (
          op.needs && data && op.needs.field in data && !data[op.needs.field]
        ) {
          throw new Error(
            `${op.name}: the answer has no ${op.needs.field}. ${op.needs.why}`,
          );
        }
        const failed = failures(answer);
        if (failed) {
          halves.open.warnings = [
            ...(halves.open.warnings as unknown[] | undefined) ?? [],
            failed,
          ];
        }
      }
      if (op.file && op.verb === "GET" && status === 204) {
        halves.open.warnings = ["OpenBao has nothing there"];
      }
      const warnings = ((halves.open.warnings ?? []) as unknown[]).map((one) =>
        // Why an item of a batch failed stands among the secrets of the others.
        bao.hide(String(one), [...hidden, ...texts(halves.secret, "error")])
      );
      if (warnings.length > 0) halves.open.warnings = warnings;
      // The secrets go first: the server may never show them again.
      const names = Object.keys(halves.secret);
      if (names.length > 0) {
        dataHandles.push(
          await context.writeResource("secret", name + "-secret", halves.secret)
            .catch((error) => {
              throw new Error(
                bao.hide(
                  `${op.name} succeeded, but its secrets could not be stored: ${
                    reason(error)
                  }`,
                  texts(halves.secret),
                ),
              );
            }),
        );
      }
      dataHandles.push(
        await context.writeResource("answer", name, {
          ...stamp,
          ...halves.open,
          ...(names.length > 0 ? { secrets: names } : {}),
        }).catch((error) => {
          throw new Error(
            bao.hide(
              `${op.name} succeeded, but its answer could not be stored: ${
                reason(error)
              }`,
              [...hidden, ...texts(halves.secret)],
            ),
          );
        }),
      );
      for (const warning of warnings) {
        context.logger.warning("OpenBao: {warning}", { warning });
      }
      context.logger.info("{operation} answered {status}", {
        operation,
        status,
      });
      return { dataHandles };
    } finally {
      bao.close();
      try {
        upload?.close();
      } catch {
        // Sent to its end, which closes it.
      }
    }
  };
}

/** What a stream gives until the signal fires, which ends it without error. */
export function until(
  stream: ReadableStream<Uint8Array>,
  stop: AbortSignal,
): ReadableStream<Uint8Array> {
  const reader = stream.getReader();
  const stopped = new Promise<{ done: true; value: undefined }>((resolve) => {
    if (stop.aborted) resolve({ done: true, value: undefined });
    stop.addEventListener(
      "abort",
      () => resolve({ done: true, value: undefined }),
      { once: true },
    );
  });
  return new ReadableStream({
    async pull(controller) {
      const { done, value } = await Promise.race([reader.read(), stopped]);
      if (value) controller.enqueue(value);
      if (done) {
        controller.close();
        await reader.cancel().catch(() => {});
      }
    },
    cancel: (why) => reader.cancel(why),
  });
}
