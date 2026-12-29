/**
 * An in-memory stand-in of an OpenBao server, in place of `fetch` in tests: an
 * AppRole login and one key-value store of version 2, mounted at secret/.
 *
 * @module
 */

/** One request the stand-in saw. */
export interface Seen {
  verb: string;
  /** Without /v1/. */
  path: string;
  query: URLSearchParams;
  headers: Headers;
  body: unknown;
}

/** The secret id that logs in. */
export const SECRET_ID = "s3cret-id-of-the-role";
/** Where the stand-in listens. */
export const ADDRESS = "http://127.0.0.1:8200";

/** An answer in the envelope of OpenBao. */
export const answer = (data: unknown, more: Record<string, unknown> = {}) =>
  Response.json({
    request_id: "r",
    lease_id: "",
    renewable: false,
    lease_duration: 0,
    data,
    wrap_info: null,
    warnings: null,
    auth: null,
    ...more,
  });

/** A refusal of OpenBao. */
export const refuse = (status: number, ...errors: string[]) =>
  Response.json({ errors }, { status });

/** The stand-in. `over` answers first; undefined leaves it to the store. */
export function fakeBao(
  over: (seen: Seen) => Response | undefined = () => undefined,
) {
  const calls: Seen[] = [];
  const tokens = new Set<string>();
  const store = new Map<string, (Record<string, unknown> | null)[]>();
  const handle = (seen: Seen): Response => {
    const { verb, path, query, headers, body } = seen;
    if (path === "auth/approle/login") {
      if ((body as { secret_id: string }).secret_id !== SECRET_ID) {
        return refuse(400, "invalid role or secret ID");
      }
      const token = `token-${tokens.size + 1}`;
      tokens.add(token);
      return answer(null, {
        auth: { client_token: token, lease_duration: 1200 },
      });
    }
    if (!tokens.has(headers.get("X-Vault-Token") ?? "")) {
      return refuse(403, "permission denied");
    }
    if (path.startsWith("secret/metadata") && query.get("list") === "true") {
      const folder = path.slice("secret/metadata".length + 1);
      const keys = [...store.keys()].filter((key) => key.startsWith(folder))
        .map((key) => key.slice(folder.length).replace(/\/.*/, "/"));
      return keys.length > 0
        ? answer({ keys: [...new Set(keys)] })
        : refuse(404);
    }
    if (!path.startsWith("secret/data/")) return refuse(404);
    const key = decodeURIComponent(path.slice("secret/data/".length));
    const versions = store.get(key) ?? [];
    if (verb === "GET") {
      if (versions.length === 0) return refuse(404);
      const data = versions.at(-1);
      const found = { data, metadata: { version: versions.length } };
      return data
        ? answer(found)
        : Response.json({ request_id: "r", data: found }, { status: 404 });
    }
    const sent = body as {
      data: Record<string, unknown>;
      options?: { cas?: number };
    };
    if ((sent.options?.cas ?? versions.length) !== versions.length) {
      return refuse(
        400,
        "check-and-set parameter did not match the current version",
      );
    }
    store.set(key, [...versions, sent.data]);
    return answer({ version: versions.length + 1 });
  };
  const fetcher = async (
    url: string | URL | Request,
    init: RequestInit = {},
  ): Promise<Response> => {
    const { pathname, searchParams } = new URL(String(url));
    const sent = init.body instanceof ReadableStream
      ? await new Response(init.body).text()
      : init.body;
    let body: unknown = sent ?? undefined;
    try {
      body = JSON.parse(String(sent));
    } catch {
      // Not every body is JSON.
    }
    const seen = {
      verb: init.method ?? "GET",
      path: pathname.replace(/^\/v1\//, ""),
      query: searchParams,
      headers: new Headers(init.headers),
      body,
    };
    calls.push(seen);
    return over(seen) ?? handle(seen);
  };
  return { calls, store, fetcher };
}
