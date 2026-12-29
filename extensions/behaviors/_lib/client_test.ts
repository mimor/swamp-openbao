import {
  assertEquals,
  assertRejects,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { Bao, type Connection, refusal, segment, without } from "./client.ts";
import { ADDRESS, answer, fakeBao, refuse, SECRET_ID } from "./fake_bao.ts";

const approle = (over: Partial<Connection> = {}): Connection => ({
  address: ADDRESS,
  login: {
    method: "approle",
    role: "r",
    secret: () => Promise.resolve(SECRET_ID),
  },
  ...over,
});
const get = { verb: "GET", path: "secret/data/a" };

Deno.test("one login serves until its token is about to end", async () => {
  const { calls, fetcher } = fakeBao();
  let now = 0;
  const bao = new Bao(approle(), fetcher, () => now);
  await (await bao.send(get)).body?.cancel();
  await (await bao.send(get)).body?.cancel();
  assertEquals(calls.filter((one) => /login/.test(one.path)).length, 1);
  now = 1_150_000;
  await (await bao.send(get)).body?.cancel();
  assertEquals(calls.filter((one) => /login/.test(one.path)).length, 2);
});

Deno.test("requests that start together share one login", async () => {
  const { calls, fetcher } = fakeBao();
  const bao = new Bao(approle(), fetcher);
  const logins = () => calls.filter((one) => /login/.test(one.path)).length;
  const all = async () => {
    for (const one of await Promise.all([1, 2, 3].map(() => bao.send(get)))) {
      await one.body?.cancel();
    }
  };
  await all();
  assertEquals(logins(), 1);
  // A login that failed does not stand in the way of the next.
  let broken = true;
  const again = fakeBao(({ path }) =>
    broken && /login/.test(path) ? refuse(503, "Vault is sealed") : undefined
  );
  const other = new Bao(approle(), again.fetcher);
  await assertRejects(() => other.send(get), Error, "sealed");
  broken = false;
  await (await other.send(get)).body?.cancel();
});

Deno.test("who waits for a login does not run out of another's time", async () => {
  const inner = fakeBao();
  let logins = 0;
  const bao = new Bao(approle(), (url, init) => {
    // The first login hangs until its caller gives up.
    if (!/login/.test(String(url)) || ++logins > 1) {
      return inner.fetcher(url, init);
    }
    return new Promise((_, reject) => {
      const { signal } = init as RequestInit;
      if (signal!.aborted) return reject(signal!.reason);
      signal!.addEventListener("abort", () => reject(signal!.reason));
    });
  });
  const first = new AbortController();
  const gone = assertRejects(() => bao.send({ ...get, signal: first.signal }));
  const waits = bao.send({ ...get, signal: new AbortController().signal });
  first.abort();
  await gone;
  await (await waits).body?.cancel();
  assertEquals(logins, 2);
});

Deno.test("a login is renewed once on a 403, a given token never", async () => {
  const denies = () =>
    fakeBao(({ path }) =>
      /login/.test(path) ? undefined : refuse(403, "permission denied")
    );
  const login = denies();
  const first = await new Bao(approle(), login.fetcher).send(get);
  assertEquals([first.status, login.calls.length], [403, 4]);
  await first.body?.cancel();
  const token = denies();
  const second = await new Bao({
    address: ADDRESS,
    token: () => Promise.resolve("t"),
  }, token.fetcher).send(get);
  assertEquals([second.status, token.calls.length], [403, 1]);
  await second.body?.cancel();
});

Deno.test("each login method sends what its page asks for", async () => {
  const cases = [
    ["approle", "auth/approle/login", { role_id: "r", secret_id: "word" }],
    ["userpass", "auth/userpass/login/u", { password: "word" }],
    ["ldap", "auth/ldap/login/u", { password: "word" }],
    ["radius", "auth/radius/login/u", { password: "word" }],
    ["jwt", "auth/jwt/login", { role: "r", jwt: "word" }],
    ["kubernetes", "auth/kubernetes/login", { role: "r", jwt: "word" }],
    ["cert", "auth/cert/login", { name: "r" }],
  ] as const;
  for (const [method, path, body] of cases) {
    const { calls, fetcher } = fakeBao(({ path }) =>
      /login/.test(path)
        ? answer(null, { auth: { client_token: "t", lease_duration: 0 } })
        : answer({})
    );
    const bao = new Bao({
      address: ADDRESS,
      login: {
        method,
        role: "r",
        username: "u",
        secret: () => Promise.resolve("word"),
      },
    }, fetcher);
    await (await bao.send(get)).body?.cancel();
    assertEquals([calls[0].path, calls[0].body], [path, body]);
    assertEquals(calls[1].headers.get("X-Vault-Token"), "t");
  }
});

Deno.test("a login that is refused does not repeat its secret", async () => {
  const { fetcher } = fakeBao(() => refuse(400, `no ${SECRET_ID} here`));
  await assertRejects(
    () => new Bao(approle(), fetcher).send(get),
    Error,
    "the approle login is refused: OpenBao answers 400 no [hidden] here",
  );
});

Deno.test("a login that asks for a second factor gives no token", async () => {
  const { fetcher } = fakeBao(() =>
    answer(null, { auth: { client_token: "", mfa_requirement: {} } })
  );
  await assertRejects(
    () => new Bao(approle(), fetcher).send(get),
    Error,
    "gave no token",
  );
});

Deno.test("a redirect is not followed, for it would carry the token along", async () => {
  const { calls, fetcher } = fakeBao(({ path }) =>
    /login/.test(path) ? undefined : new Response(null, {
      status: 307,
      headers: { Location: "https://elsewhere.example/" },
    })
  );
  await assertRejects(
    () => new Bao(approle(), fetcher).send(get),
    Error,
    "redirects",
  );
  assertEquals(calls.length, 2);
});

Deno.test("an address that would give secrets away is refused", () => {
  const at = (address: string, allowHttp?: boolean) => () =>
    new Bao({ address, allowHttp });
  assertThrows(at("http://bao.example.net:8200"), Error, "https");
  assertThrows(at("http://localhost.example.net"), Error, "https");
  assertThrows(at("https://u:p@bao.example.net"), Error, "plain URL");
  assertThrows(at("ftp://bao.example.net"), Error, "https://");
  assertThrows(at("nonsense"), Error, "no URL");
  at("http://bao.example.net:8200", true)();
  at("http://localhost:8200")();
  at("http://[::1]:8200")();
  at("https://bao.example.net/sub/")();
});

Deno.test("without a token nothing is sent, unless the operation needs none", async () => {
  const { calls, fetcher } = fakeBao(() => answer({}));
  const bao = new Bao({ address: ADDRESS }, fetcher);
  await assertRejects(() => bao.send(get), Error, "no token");
  assertEquals(calls.length, 0);
  await (await bao.send({ ...get, anonymous: true })).body?.cancel();
  assertEquals(calls[0].headers.has("X-Vault-Token"), false);
});

Deno.test("a server that is away is named, without the token", async () => {
  const bao = new Bao(
    { address: ADDRESS, token: () => Promise.resolve("s3cret-token") },
    () => Promise.reject(new Error("refused for s3cret-token")),
  );
  await assertRejects(
    () => bao.send(get),
    Error,
    `OpenBao does not answer at ${ADDRESS}: refused for [hidden]`,
  );
});

Deno.test("a server that is away does not bring the query into the error", async () => {
  const bao = new Bao(
    { address: ADDRESS },
    (url) => Promise.reject(new Error(`cannot reach ${url}`)),
  );
  const error = await assertRejects(
    () => bao.send({ ...get, query: { code: "s3cret" }, anonymous: true }),
    Error,
  );
  assertEquals(error.message.includes("s3cret"), false);
});

Deno.test("a path cannot leave its place", () => {
  assertEquals(segment("p", "a b/c"), "a%20b%2Fc");
  assertEquals(segment("p", "/a b/c/", true), "a%20b/c");
  for (const bad of ["", ".", "..", "a//b", "a/../b"]) {
    assertThrows(() => segment("p", bad, true), Error, "no usable path");
  }
});

Deno.test("secrets are taken out of a text, the longest first", () => {
  assertEquals(
    without("abcdef and abcd", ["abcd", "abcdef"]),
    "[hidden] and [hidden]",
  );
  assertEquals(without("a cat", ["cat"]), "a cat");
});

Deno.test("the reason of a refusal is OpenBao's own, never a proxy's page", async () => {
  assertEquals(await refusal(refuse(400, "one", "two")), "one; two");
  assertEquals(await refusal(new Response("")), "");
  assertEquals(
    await refusal(new Response("prometheus is not enabled\n")),
    "prometheus is not enabled",
  );
  assertEquals(
    await refusal(new Response("<html>")),
    "(not an answer of OpenBao)",
  );
  assertEquals(
    await refusal(Response.json({
      data: { data: null, metadata: { version: 2 } },
    })),
    "that version is deleted",
  );
});

Deno.test("the vault backend has the same client", async () => {
  const read = (path: string) =>
    Deno.readTextFile(new URL(path, import.meta.url));
  assertEquals(
    await read("../../vaults/openbao/client.ts"),
    await read("./client.ts"),
  );
});

Deno.test("a secret is found in its escaped form too", () => {
  assertEquals(without('bad "a\\nbcd"', ["a\nbcd"]), 'bad "[hidden]"');
});

Deno.test("a batch that fails in part names what failed", async () => {
  const why = await refusal(
    Response.json({
      data: { batch_results: [{ ciphertext: "c" }, { error: "no key" }] },
    }, { status: 400 }),
  );
  assertEquals(why.startsWith("1 of 2 items failed: item 1: no key."), true);
  assertEquals(why.includes("partial_failure_response_code"), true);
});

Deno.test("a write that broke off may have been done", async () => {
  const bao = new Bao(
    { address: ADDRESS, token: () => Promise.resolve("t") },
    () => Promise.reject(new Error("reset")),
  );
  const ask = (verb: string) =>
    assertRejects(() => bao.send({ verb, path: "sys/x" }), Error);
  assertEquals((await ask("GET")).message.includes("may have been"), false);
  assertEquals((await ask("DELETE")).message.includes("may have been"), true);
});

Deno.test("an OIDC refusal keeps its reason", async () => {
  const why = (more: Record<string, string>) =>
    refusal(
      Response.json({ error: "invalid_client", ...more }, { status: 401 }),
    );
  assertEquals(await why({}), "invalid_client");
  assertEquals(
    await why({ error_description: "client failed" }),
    "invalid_client: client failed",
  );
});

Deno.test("a write that is cancelled may have been done", async () => {
  const stop = new AbortController();
  const bao = new Bao(
    { address: ADDRESS, token: () => Promise.resolve("t") },
    () => {
      stop.abort();
      return Promise.reject(stop.signal.reason);
    },
  );
  const error = await assertRejects(
    () => bao.send({ verb: "DELETE", path: "sys/x", signal: stop.signal }),
    DOMException,
    "may have been done",
  );
  assertEquals(error.name, "AbortError");
});

Deno.test("only a login itself goes without the warning", async () => {
  const bao = new Bao(
    { address: ADDRESS, token: () => Promise.resolve("t") },
    () => Promise.reject(new Error("reset")),
  );
  const warns = async (
    call: { verb: string; path: string; writes?: boolean },
  ) =>
    (await assertRejects(() => bao.send(call), Error)).message
      .includes("may have been done");
  assertEquals(
    await warns({ verb: "POST", path: "secret/data/app/login" }),
    true,
  );
  assertEquals(
    await warns({ verb: "GET", path: "pki/crl/rotate", writes: true }),
    true,
  );
  const login = new Bao(
    {
      address: ADDRESS,
      login: {
        method: "approle",
        role: "r",
        secret: () => Promise.resolve("s"),
      },
    },
    () => Promise.reject(new Error("reset")),
  );
  const error = await assertRejects(
    () => login.send({ verb: "GET", path: "sys/x" }),
    Error,
  );
  assertEquals(error.message.includes("may have been done"), false);
});

Deno.test("a damaged login answer does not show the token", async () => {
  const bao = new Bao(
    {
      address: ADDRESS,
      login: {
        method: "approle",
        role: "r",
        secret: () => Promise.resolve("s"),
      },
    },
    () =>
      Promise.resolve(new Response('{"auth":{"client_token":s.TOPSECRET"}}')),
  );
  const error = await assertRejects(
    () => bao.send({ verb: "GET", path: "sys/x" }),
    Error,
    "gave no token",
  );
  assertEquals(error.message.includes("TOP"), false);
});

Deno.test("http on this machine does not go through a proxy unseen", () => {
  const names = ["HTTP_PROXY", "http_proxy", "NO_PROXY", "no_proxy"];
  const before = names.map((name) => Deno.env.get(name));
  const make = (address: string, allowHttp = false) =>
    new Bao({ address, allowHttp });
  try {
    for (const name of names) Deno.env.delete(name);
    Deno.env.set("HTTP_PROXY", "http://proxy.example.net:3128");
    assertThrows(() => make(ADDRESS), Error, "add 127.0.0.1 to NO_PROXY");
    assertThrows(() => make("http://[::1]:8200"), Error, "add ::1 to NO_PROXY");
    make(ADDRESS, true);
    make("https://bao.example.net");
    Deno.env.set("NO_PROXY", "example.org, 127.0.0.1");
    make(ADDRESS);
    assertThrows(() => make("http://localhost:8200"), Error, "HTTP_PROXY");
    // Deno takes * for names only, and wants ::1 without brackets.
    Deno.env.set("NO_PROXY", "*");
    make("http://localhost:8200");
    assertThrows(() => make(ADDRESS), Error, "HTTP_PROXY");
    Deno.env.set("NO_PROXY", "[::1]");
    assertThrows(() => make("http://[::1]:8200"), Error, "HTTP_PROXY");
    // An empty one hides the other.
    Deno.env.set("NO_PROXY", "");
    Deno.env.set("no_proxy", "127.0.0.1");
    assertThrows(() => make(ADDRESS), Error, "HTTP_PROXY");
  } finally {
    for (const [at, name] of names.entries()) {
      const value = before[at];
      if (value === undefined) Deno.env.delete(name);
      else Deno.env.set(name, value);
    }
  }
});
