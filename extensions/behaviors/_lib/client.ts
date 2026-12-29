/**
 * The HTTP client of every type here, the vault backend included. This is the
 * only file that calls `fetch`, and the only one that handles a token.
 *
 * extensions/vaults/openbao/client.ts is a copy: a vault and a behavior are
 * packed apart. tools/generate.ts makes it and a test compares the two.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

/** How to log in for a token. */
export interface Login {
  /** The kind of login method. */
  method:
    | "approle"
    | "userpass"
    | "ldap"
    | "radius"
    | "jwt"
    | "kubernetes"
    | "cert";
  /** Where it is mounted; by default the name of the method. */
  mount?: string;
  /** The role id (approle) or the role (jwt, kubernetes, cert). */
  role?: string;
  /** The user, for userpass, ldap and radius. */
  username?: string;
  /** Gives the secret id, the password or the JWT, each time it is needed. */
  secret?: () => Promise<string>;
}

/** An OpenBao server, and who asks. */
export interface Connection {
  address: string;
  namespace?: string;
  /** Allows http to an address that is not this machine. */
  allowHttp?: boolean;
  caCertFile?: string;
  clientCertFile?: string;
  clientKeyFile?: string;
  /** Gives the token, when there is one without a login. */
  token?: () => Promise<string>;
  login?: Login;
}

/** One request. */
export interface Call {
  verb: string;
  /** Without /v1 and without a leading slash, already encoded. */
  path: string;
  query?: Record<string, unknown>;
  body?: unknown;
  /** Sent as it is, in place of body. */
  upload?: ReadableStream<Uint8Array>;
  headers?: Record<string, string>;
  /** Whether it changes something; by default as its verb says. */
  writes?: boolean;
  /** Whether it goes without a token when there is none. */
  anonymous?: boolean;
  /** Whether it brings its own token in a header, so that none is added. */
  bearer?: boolean;
  /** What must not show in an error besides the secrets of the connection. */
  hidden?: string[];
  signal?: AbortSignal;
}

/** What replaces `fetch` in tests. */
export type Fetch = (
  url: string,
  init: RequestInit & { client?: Deno.HttpClient },
) => Promise<Response>;

/** An answer of OpenBao that is not a success. */
export class BaoError extends Error {
  /** The HTTP status. */
  readonly status: number;
  /** Builds the error from the status and the server's own words. */
  constructor(status: number, what: string, reason: string) {
    super(`${what}: OpenBao answers ${status}${reason ? ` ${reason}` : ""}`);
    this.name = "BaoError";
    this.status = status;
  }
}

const Refusal = z.object({ errors: z.array(z.string()) });
const Batch = z.object({
  data: z.object({
    batch_results: z.array(z.looseObject({ error: z.string().optional() })),
  }),
});
const OidcRefusal = z.object({
  error: z.string(),
  error_description: z.string().optional(),
});
const Warned = z.object({ warnings: z.array(z.string()) });
const Gone = z.object({
  data: z.object({
    data: z.null(),
    metadata: z.object({ version: z.number() }),
  }),
});

/** What the items of a batch that failed say; undefined when none did. */
export function failures(answer: unknown): string | undefined {
  const batch = Batch.safeParse(answer);
  if (!batch.success) return undefined;
  const results = batch.data.data.batch_results;
  const failed = results.flatMap(({ error }, at) =>
    error ? [`item ${at}: ${error}`] : []
  );
  return failed.length === 0
    ? undefined
    : `${failed.length} of ${results.length} items failed: ${
      failed.join("; ")
    }`;
}

type Reviver = (
  key: string,
  value: unknown,
  at: { source?: string },
) => unknown;

/**
 * Reads JSON without rounding whole numbers that JavaScript cannot hold. Such
 * a number becomes its text; with `exact` every number goes out again as it
 * came in, but only JSON.stringify can read those that would have changed.
 */
export function parse(text: string, exact = false): unknown {
  const { rawJSON } = JSON as unknown as { rawJSON(text: string): unknown };
  const revive: Reviver = (_key, value, { source }) => {
    if (typeof value !== "number" || source === undefined) return value;
    if (exact) return String(value) === source ? value : rawJSON(source);
    return /^-?\d+$/.test(source) && !Number.isSafeInteger(value)
      ? source
      : value;
  };
  return JSON.parse(text, revive as Parameters<typeof JSON.parse>[1]);
}

/** Why OpenBao refused, in its own words; reads the body to its end. */
export async function refusal(response: Response): Promise<string> {
  const text = await response.text();
  let answer: unknown;
  try {
    answer = JSON.parse(text);
  } catch {
    // Not OpenBao's JSON, so perhaps a proxy. Its page helps nobody.
    // OpenBao itself gives a few reasons as one line of plain text.
    const line = text.trim();
    return line === "" || /^[\w .,:'"-]{1,200}$/.test(line)
      ? line
      : "(not an answer of OpenBao)";
  }
  const known = Refusal.safeParse(answer);
  if (known.success && known.data.errors.length > 0) {
    return known.data.errors.join("; ").trim();
  }
  // A batch in which a part fails is refused as a whole, with all its results.
  const failed = failures(answer);
  if (failed) {
    return `${failed}. The results of the others are not kept; set partial_failure_response_code to 200 to get them`;
  }
  // A version that was deleted is a 404 with what is left of it.
  if (Gone.safeParse(answer).success) return "that version is deleted";
  const oidc = OidcRefusal.safeParse(answer);
  if (oidc.success) {
    const { error, error_description } = oidc.data;
    return error + (error_description ? `: ${error_description}` : "");
  }
  // A version 2 store says so when it is asked in the way of version 1.
  const warned = Warned.safeParse(answer);
  return warned.success ? warned.data.warnings.join("; ").trim() : "";
}

/** The text with every one of these values taken out. */
export function without(text: string, secrets: Iterable<string>): string {
  let clean = text;
  // The longest first, for one may be a part of another.
  const forms = [...secrets].flatMap((one) => {
    // A key of several lines is often repeated with its line ends escaped.
    const escaped = JSON.stringify(one).slice(1, -1);
    return escaped === one ? [one] : [one, escaped];
  });
  for (const secret of forms.sort((a, b) => b.length - a.length)) {
    if (secret.length >= 4) clean = clean.replaceAll(secret, "[hidden]");
  }
  return clean;
}

/** One value of a path, encoded; with `deep` it may hold slashes. */
export function segment(name: string, value: string, deep = false): string {
  const parts = deep ? value.replace(/^\/+|\/+$/g, "").split("/") : [value];
  for (const part of parts) {
    if (part === "" || part === "." || part === "..") {
      throw new Error(
        `${name} is no usable path: it has an empty, "." or ".." part`,
      );
    }
  }
  return parts.map(encodeURIComponent).join("/");
}

const Auth = z.object({
  auth: z.object({
    client_token: z.string().min(1),
    lease_duration: z.number(),
  }),
});

const LOOPBACK = /^(localhost|127(\.\d+){3}|\[::1\])$/;

/** The setting that sends http to this address through a proxy, if any. */
function proxied(host: string): string | undefined {
  const env = (name: string) =>
    Deno.env.get(name) || Deno.env.get(name.toLowerCase());
  const name = ["HTTP_PROXY", "ALL_PROXY"].find(env);
  // As Deno reads it: an empty NO_PROXY hides no_proxy, and * is for names.
  const direct = (Deno.env.get("NO_PROXY") ?? Deno.env.get("no_proxy") ?? "")
    .split(",").map((one) => one.trim());
  const plain = host.replace(/^\[|\]$/g, "");
  return direct.some((one) =>
      one === "*" && plain === "localhost" || one === plain ||
      one === "127.0.0.0/8" && plain.startsWith("127.")
    )
    ? undefined
    : name;
}

function base(connection: Connection): string {
  let url: URL;
  try {
    url = new URL(connection.address);
  } catch {
    throw new Error("address is no URL, such as https://bao.example.net:8200");
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error("address must be a plain URL, without a user or a query");
  }
  if (url.protocol === "http:") {
    if (!LOOPBACK.test(url.hostname) && !connection.allowHttp) {
      throw new Error(
        `address is http, which sends every secret readable to ${url.host}: use https, or set allowHttp`,
      );
    }
    const proxy = connection.allowHttp ? undefined : proxied(url.hostname);
    if (proxy) {
      throw new Error(
        `${proxy} would send every secret for ${url.host} readable through a proxy: add ${
          url.hostname.replace(/^\[|\]$/g, "")
        } to NO_PROXY`,
      );
    }
  } else if (url.protocol !== "https:") {
    throw new Error("address must start with https:// or http://");
  }
  return url.href.replace(/\/+$/, "");
}

/** A client of one server. Holds its token in memory only. */
export class Bao {
  private readonly base: string;
  private readonly http?: Deno.HttpClient;
  private current?: { value: string; until: number };
  /** The login under way, for all who wait for a token. */
  private pending?: Promise<string>;
  /** Every secret this client sent or got for itself, to keep out of errors. */
  private readonly seen = new Set<string>();

  /** Checks the address and reads the certificates; sends nothing yet. */
  constructor(
    private readonly connection: Connection,
    private readonly fetcher: Fetch = fetch,
    private readonly now: () => number = Date.now,
  ) {
    this.base = base(connection);
    const { caCertFile, clientCertFile, clientKeyFile } = connection;
    if ((clientCertFile === undefined) !== (clientKeyFile === undefined)) {
      throw new Error("clientCertFile and clientKeyFile go together");
    }
    if (caCertFile || clientCertFile) {
      this.http = Deno.createHttpClient({
        ...(caCertFile ? { caCerts: [Deno.readTextFileSync(caCertFile)] } : {}),
        ...(clientCertFile && clientKeyFile
          ? {
            cert: Deno.readTextFileSync(clientCertFile),
            key: Deno.readTextFileSync(clientKeyFile),
          }
          : {}),
      });
    }
  }

  /** Lets go of the connections. */
  close(): void {
    this.http?.close();
  }

  /** The text without the secrets this client knows, and without these. */
  hide(text: string, more: Iterable<string> = []): string {
    return without(text, [...this.seen, ...more]);
  }

  private async post(call: Call, token?: string): Promise<Response> {
    const url = new URL(`${this.base}/v1/${call.path}`);
    for (const [name, value] of Object.entries(call.query ?? {})) {
      if (value === undefined) continue;
      for (const one of Array.isArray(value) ? value : [value]) {
        url.searchParams.append(name, String(one));
      }
    }
    const { namespace } = this.connection;
    const sends = call.upload ??
      (call.body === undefined ? undefined : JSON.stringify(call.body));
    try {
      return await this.fetcher(url.href, {
        method: call.verb,
        headers: {
          "X-Vault-Request": "true",
          ...(token === undefined ? {} : { "X-Vault-Token": token }),
          ...(namespace ? { "X-Vault-Namespace": namespace } : {}),
          ...(call.body === undefined ? {} : {
            "Content-Type": call.verb === "PATCH"
              ? "application/merge-patch+json"
              : "application/json",
          }),
          ...call.headers,
        },
        body: sends,
        // A redirect would carry the token to whatever host it names.
        redirect: "manual",
        signal: call.signal,
        ...(this.http ? { client: this.http } : {}),
      });
    } catch (error) {
      const unsure = !(call.writes ?? !/^(GET|HEAD)$/.test(call.verb))
        ? ""
        : ". If it broke off half way it may have been done: look before you run it again";
      if (call.signal?.aborted) {
        if (unsure === "") throw error;
        const name = error instanceof Error ? error.name : "AbortError";
        throw new DOMException(`the request was stopped${unsure}`, name);
      }
      const reason = error instanceof Error ? error.message : String(error);
      throw new Error(
        // Deno names the URL, whose query may hold a code.
        this.hide(
          `OpenBao does not answer at ${this.base}: ${
            reason.replaceAll(url.search || "?", "")
          }${unsure}`,
          call.hidden,
        ),
      );
    }
  }

  private async login(login: Login, signal?: AbortSignal): Promise<string> {
    const { method, role, username } = login;
    const mount = segment("the login's mount", login.mount ?? method, true);
    const secret = method === "cert" ? "" : await login.secret?.();
    if (secret === undefined) {
      throw new Error(`the ${method} login has no secret`);
    }
    if (secret !== "") this.seen.add(secret);
    const named = ["userpass", "ldap", "radius"].includes(method);
    if (named && !username) {
      throw new Error(`the ${method} login has no username`);
    }
    if (!named && method !== "cert" && !role) {
      throw new Error(`the ${method} login has no role`);
    }
    const response = await this.post({
      verb: "POST",
      path: `auth/${mount}/login${
        named ? `/${segment("username", username!)}` : ""
      }`,
      body: named
        ? { password: secret }
        : method === "approle"
        ? { role_id: role, secret_id: secret }
        : method === "cert"
        ? { name: role }
        : { role, jwt: secret },
      // A second login makes up for one that broke off.
      writes: false,
      signal,
    });
    if (!response.ok) {
      throw new BaoError(
        response.status,
        `the ${method} login is refused`,
        this.hide(await refusal(response)),
      );
    }
    // The messages of the parser and of Zod could quote the answer.
    const parsed = Auth.safeParse(await response.json().catch(() => null));
    if (!parsed.success) {
      throw new Error(
        `the ${method} login gave no token, as with a second factor`,
      );
    }
    const { client_token, lease_duration } = parsed.data.auth;
    this.seen.add(client_token);
    this.current = {
      value: client_token,
      // A lease of 0 does not end.
      until: lease_duration === 0 ? Infinity : this.now() +
        Math.max(lease_duration * 0.9, lease_duration - 60) * 1000,
    };
    return client_token;
  }

  private async token(signal?: AbortSignal): Promise<string | undefined> {
    const { login, token } = this.connection;
    if (login) {
      if (this.current && this.current.until > this.now()) {
        return this.current.value;
      }
      if (this.pending) {
        try {
          return await this.pending;
        } catch (error) {
          // It may have run out of the time of whoever started it.
          if (!(error instanceof DOMException) || signal?.aborted) throw error;
          return await this.token(signal);
        }
      }
      this.pending = this.login(login, signal).finally(() => {
        this.pending = undefined;
      });
      return await this.pending;
    }
    const value = await token?.();
    if (value !== undefined) this.seen.add(value);
    return value;
  }

  /** Sends one request. The answer may be a refusal; the caller looks. */
  async send(call: Call): Promise<Response> {
    const token = call.bearer || call.anonymous && !this.connection.token
      ? undefined
      : await this.token(call.signal);
    if (token === undefined && !call.anonymous && !call.bearer) {
      throw new Error(
        "no token: give token, tokenFile or login, or set BAO_TOKEN",
      );
    }
    const response = await this.post(call, token);
    if (response.status >= 300 && response.status < 400) {
      await response.body?.cancel();
      throw new Error(
        "OpenBao redirects, as a standby node may, and that is not followed: set address to the active node",
      );
    }
    // A token that ended early is refused like a missing right. A new login
    // tells the two apart; an upload is spent and cannot be sent again.
    if (
      response.status !== 403 || !this.connection.login || !token || call.upload
    ) return response;
    await response.body?.cancel();
    // Another request may have a new one already.
    if (this.current?.value === token) this.current = undefined;
    return await this.post(call, await this.token(call.signal));
  }
}
