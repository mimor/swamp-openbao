import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { createModelTestContext } from "jsr:@swamp-club/swamp-testing@0.20261223.97";
import { ADDRESS, answer, fakeBao, refuse } from "./fake_bao.ts";
import {
  connection,
  type Context,
  type Operation,
  run,
  split,
  until,
} from "./operation.ts";

const TOKEN = "s3cret-token";
const setup = () => {
  const made = createModelTestContext({
    globalArgs: { address: ADDRESS, token: TOKEN },
  });
  return { ...made, context: made.context as unknown as Context };
};
const read: Operation = { name: "read", verb: "GET", path: "sys/x/{name}" };

Deno.test("an answer is stored in two records, the secrets first", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() =>
    answer({ username: "u", password: "pw-1" }, {
      lease_id: "l",
      lease_duration: 60,
      renewable: true,
      warnings: ["mind this"],
    })
  );
  await run(read, fetcher)({ name: "one" }, context);
  const [secret, open] = getWrittenResources();
  assertEquals([secret.specName, secret.name], ["secret", "read-one-secret"]);
  assertEquals(secret.data, { password: "pw-1" });
  assertEquals([open.specName, open.name], ["answer", "read-one"]);
  assertEquals(open.data.data, { username: "u" });
  assertEquals(open.data.secrets, ["password"]);
  assertEquals(open.data.lease, { id: "l", duration: 60, renewable: true });
  assertEquals(open.data.warnings, ["mind this"]);
  assertEquals(JSON.stringify(open.data).includes("pw-1"), false);
});

Deno.test("a token that is given goes to the secret record", () => {
  const { open, secret } = split(read, {
    request_id: "r",
    data: null,
    auth: { client_token: "t", accessor: "a", policies: ["p"] },
  });
  assertEquals(secret, { client_token: "t", accessor: "a" });
  assertEquals(open, { auth: { policies: ["p"] } });
});

Deno.test("a wrapping token goes to the secret record", () => {
  const { open, secret } = split(read, {
    request_id: "r",
    data: null,
    wrap_info: { token: "t", accessor: "a", wrapped_accessor: "w", ttl: 60 },
  });
  assertEquals(secret, {
    wrapping_token: "t",
    wrapping_accessor: "a",
    wrapped_accessor: "w",
  });
  assertEquals(open, { wrapped: { ttl: 60 } });
});

Deno.test("what is not known to be open is secret", () => {
  const op = { ...read, open: ["metadata"], unfold: "data" };
  assertEquals(
    split(op, {
      request_id: "r",
      data: { data: { user: "u" }, metadata: { version: 1 }, odd: "x" },
    }),
    {
      open: { data: { metadata: { version: 1 } } },
      secret: { user: "u", odd: "x" },
    },
  );
  assertEquals(split({ ...read, open: [] }, { request_id: "r", data: "x" }), {
    open: {},
    secret: { data: "x" },
  });
});

Deno.test("an empty field of a secret keeps its name", () => {
  assertEquals(
    split({ ...read, open: [] }, {
      request_id: "r",
      data: { user: "", none: null, v: "x" },
    }),
    { open: { data: { user: "", none: null } }, secret: { v: "x" } },
  );
});

Deno.test("a batch of which a part failed gives a warning", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() =>
    answer({ batch_results: [{ ciphertext: "c" }, { error: "too new" }] })
  );
  await run(read, fetcher)({ name: "x" }, context);
  assertEquals(getWrittenResources()[0].data.warnings, [
    "1 of 2 items failed: item 1: too new",
  ]);
  const whole = setup();
  await run(
    read,
    fakeBao(() => answer({ batch_results: [{ ciphertext: "c" }] })).fetcher,
  )({ name: "x" }, whole.context);
  assertEquals(whole.getWrittenResources()[0].data.warnings, undefined);
});

Deno.test("the warning on a secret batch keeps its reason", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() =>
    answer({ batch_results: [{ plaintext: "s3cret" }, { error: "no prefix" }] })
  );
  await run({ ...read, open: [] }, fetcher)({ name: "x" }, context);
  const open = getWrittenResources().find((one) => one.specName === "answer")!;
  assertEquals(open.data.warnings, ["1 of 2 items failed: item 1: no prefix"]);
});

Deno.test("a token for a header is one line, or nothing is sent", async () => {
  for (const kind of ["bearer", "negotiate"] as const) {
    const op = { ...read, verb: "POST", [kind]: "own", hidden: ["own"] };
    const { calls, fetcher } = fakeBao(() => answer({ a: 1 }));
    const send = (own: string) =>
      run(op, fetcher)({ name: "x", own }, setup().context);
    for (const own of ["first\nsecond\n", "first second", " \n"]) {
      const error = await assertRejects(() => send(own), Error, "own must be");
      assert(!/first|second/.test(error.message), error.message);
    }
    assertEquals(calls.length, 0);
    await send("first\n");
    assert(/ first$/.test(calls[0].headers.get("Authorization")!));
  }
});

Deno.test("a token given with a line end is hidden as it was sent", async () => {
  const op = { ...read, verb: "POST", bearer: "own", hidden: ["own"] };
  const { fetcher } = fakeBao(({ headers }) =>
    refuse(400, "bad token " + headers.get("Authorization"))
  );
  const error = await assertRejects(
    () => run(op, fetcher)({ name: "x", own: "made-up\n" }, setup().context),
    Error,
    "[hidden]",
  );
  assert(!error.message.includes("made-up"), error.message);
});

Deno.test("what is refused before it is sent does not show a secret", async () => {
  const op = { ...read, verb: "POST", body: ["own"], hidden: ["own"] };
  await assertRejects(
    () =>
      run(op, () => Promise.reject(new TypeError("cannot take my-secret")))(
        { name: "x", own: "my-secret" },
        setup().context,
      ),
    Error,
    "cannot take [hidden]",
  );
});

Deno.test("a file that is not there gives a warning", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() => new Response(null, { status: 204 }));
  await run({ ...read, file: true }, fetcher)({ name: "x" }, context);
  assertEquals(getWrittenResources()[0].data.warnings, [
    "OpenBao has nothing there",
  ]);
});

Deno.test("a whole number too large for JavaScript is given as text", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() =>
    new Response(
      '{"request_id":"r","data":{"id":123456789012345678,"n":5,"f":1.50}}',
    )
  );
  await run({ ...read, open: [] }, fetcher)({ name: "x" }, context);
  assertEquals(getWrittenResources()[0].data, {
    id: "123456789012345678",
    n: 5,
    f: 1.5,
  });
});

Deno.test("a secret name is caught however deep it is", () => {
  const { open, secret } = split(read, {
    request_id: "r",
    data: { list: [{ name: "a", client_secret: "x" }], token_ttl: 5 },
  });
  assertEquals(secret, { list_0_client_secret: "x" });
  assertEquals(open, { data: { list: [{ name: "a" }], token_ttl: 5 } });
});

Deno.test("an answer without an envelope is taken as it is", () => {
  assertEquals(split(read, { sealed: false }).open, {
    data: { sealed: false },
  });
});

Deno.test("a list with nothing in it is empty, not an error", async () => {
  const { context, getWrittenResources } = setup();
  const list = { ...read, verb: "LIST" };
  const { calls, fetcher } = fakeBao(() => refuse(404));
  await run(list, fetcher)({ name: "x" }, context);
  assertEquals(getWrittenResources()[0].data.data, { keys: [] });
  assertEquals([calls[0].verb, calls[0].query.get("list")], ["GET", "true"]);
  await assertRejects(
    () => run(read, fetcher)({ name: "x" }, setup().context),
    Error,
    "read: OpenBao answers 404",
  );
  const wrong = fakeBao(() => refuse(404, "no handler for route"));
  await assertRejects(
    () => run(list, wrong.fetcher)({ name: "x" }, setup().context),
    Error,
    "no handler",
  );
});

Deno.test("what cannot be undone waits for its confirmation", async () => {
  const { calls, fetcher } = fakeBao(() => new Response(null, { status: 204 }));
  const remove = run(
    { ...read, name: "remove", verb: "DELETE", confirm: "name" },
    fetcher,
  );
  for (const confirm of [undefined, "", "other"]) {
    await assertRejects(
      () => remove({ name: "one", confirm }, setup().context),
      Error,
      "set confirm to the value of name",
    );
  }
  assertEquals(calls.length, 0);
  await remove({ name: "one", confirm: "one" }, setup().context);
  assertEquals(calls.length, 1);
});

Deno.test("an answer that comes once is not asked for without a vault", async () => {
  const { calls, fetcher } = fakeBao(() => answer({ keys: ["k"] }));
  const { context } = setup();
  context.writeResource = () => Promise.reject(new Error("no vault"));
  await assertRejects(
    () => run({ ...read, once: true }, fetcher)({ name: "x" }, context),
    Error,
    "nothing was sent, for swamp cannot store a secret: no vault",
  );
  assertEquals(calls.length, 0);
});

Deno.test("an error holds no token, no argument and no secret of an answer", async () => {
  const op = {
    ...read,
    verb: "POST",
    body: ["password"],
    hidden: ["password"],
  };
  const args = { name: "x", password: "pw-long", extra: { deep: ["ex-tra"] } };
  const { fetcher } = fakeBao(() =>
    refuse(400, `bad pw-long, ex-tra and ${TOKEN}`)
  );
  await assertRejects(
    () => run(op, fetcher)(args, setup().context),
    Error,
    "bad [hidden], [hidden] and [hidden]",
  );
  const { context } = setup();
  context.writeResource = (_spec, _name, data) =>
    Promise.reject(new Error(`cannot store ${JSON.stringify(data)}`));
  const given = fakeBao(() => answer({ password: "given-pw" }));
  const lost = await assertRejects(
    () => run(op, given.fetcher)(args, context),
    Error,
    "its secrets could not be stored",
  );
  assertEquals(lost.message.includes("given-pw"), false);
});

Deno.test("records that differ only in odd signs do not share a name", async () => {
  const { fetcher } = fakeBao(() => answer({ a: 1 }));
  const names = [];
  for (const path of ["a/b", "a-b", "a b"]) {
    const { context, getWrittenResources } = setup();
    await run({ ...read, path: "s/{path...}" }, fetcher)({ path }, context);
    names.push(getWrittenResources()[0].name);
  }
  assertEquals(new Set(names).size, 3);
  for (const name of names) assert(/^[\w.-]+$/.test(name), name);
});

Deno.test("two questions never share a record", async () => {
  const op = { ...read, path: "{mount}/data/{path...}?", mount: "secret" };
  const names: string[] = [];
  for (
    const args of [
      { mount: "secret", path: "team-db" },
      { mount: "team", path: "db" },
      { mount: "team-db" },
      { mount: "secret", path: "app" },
      { mount: "secret", path: "app-secret" },
    ]
  ) {
    const { context, getWrittenResources } = setup();
    const { fetcher } = fakeBao(() => answer({ a: 1, password: "p" }));
    await run(op, fetcher)(args, context);
    names.push(...getWrittenResources().map((one) => one.name));
  }
  assertEquals(new Set(names).size, 10, names.join());
  assertEquals(names.slice(0, 2), ["read-team-db-secret", "read-team-db"]);
});

Deno.test("an answer that is a file becomes one", async () => {
  const { context, getWrittenFiles, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() =>
    new Response("PEM", {
      headers: { "Content-Type": "application/pkix-cert" },
    })
  );
  await run({ ...read, file: true }, fetcher)({ name: "x" }, context);
  assertEquals(new TextDecoder().decode(getWrittenFiles()[0].content), "PEM");
  assertEquals(getWrittenResources()[0].data.status, 200);
});

Deno.test("a stream without an end is stopped without an error", async () => {
  const stop = new AbortController();
  const endless = new ReadableStream<Uint8Array>({
    start: (to) => to.enqueue(new TextEncoder().encode("line")),
  });
  const text = new Response(until(endless, stop.signal)).text();
  setTimeout(() => stop.abort(), 10);
  assertEquals(await text, "line");
});

Deno.test("the connection takes one way in", () => {
  const login = { method: "approle" as const, role: "r", secret: "x" };
  assertThrows(
    () => connection({ address: ADDRESS, token: "t", login }),
    Error,
    "not both",
  );
  assertThrows(
    () =>
      connection({ address: ADDRESS, login: { ...login, secretFile: "f" } }),
    Error,
    "one of secret",
  );
});

Deno.test("the environment fills in what is not given", () => {
  const set = {
    BAO_ADDR: "https://bao.example.net",
    BAO_NAMESPACE: "team",
    BAO_TOKEN: "t",
    BAO_CACERT: "/ca.pem",
  };
  const before = Object.keys(set).map((name) => [name, Deno.env.get(name)]);
  try {
    for (const [name, value] of Object.entries(set)) Deno.env.set(name, value);
    const { address, namespace, caCertFile, token } = connection({});
    assertEquals([address, namespace, caCertFile], [
      set.BAO_ADDR,
      set.BAO_NAMESPACE,
      set.BAO_CACERT,
    ]);
    assert(token);
    for (const name of Object.keys(set)) Deno.env.delete(name);
    const none = assertThrows(() => connection({}), Error);
    assertStringIncludes(none.message, "BAO_ADDR");
  } finally {
    for (const [name, value] of before) {
      if (value === undefined) Deno.env.delete(name!);
      else Deno.env.set(name!, value);
    }
  }
});

const KEY = "-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----\n";

Deno.test("a private key is secret under any name", () => {
  const { open, secret } = split({ ...read, closed: ["private_key"] }, {
    request_id: "r",
    data: { certificate: KEY + "CERT", chain: ["CERT", KEY], serial: "1" },
  });
  assertEquals(secret, { certificate: KEY + "CERT", chain_1: KEY });
  assertEquals(open, { data: { chain: ["CERT", "(secret)"], serial: "1" } });
  assertEquals(split(read, KEY).open, { data: "(secret)" });
});

Deno.test("a closed field is secret however deep it is", () => {
  const options = { headers: '{"Authorization":["Bearer t"]}' };
  const { open, secret } = split({ ...read, closed: ["options"] }, {
    request_id: "r",
    data: { "http/": { type: "http", options } },
  });
  assertEquals(secret, { "http/_options": options });
  assertEquals(open, { data: { "http/": { type: "http" } } });
});

Deno.test("the keys of a database connection are secret", () => {
  const { open, secret } = split(read, {
    request_id: "r",
    data: {
      connection_details: {
        username: "u",
        tls_certificate_key: "k",
        pem_bundle: "b",
        pem_json: "j",
      },
    },
  });
  assertEquals(Object.values(secret), ["k", "b", "j"]);
  assertEquals(open, { data: { connection_details: { username: "u" } } });
});

Deno.test("only an operation known for it stores a file", async () => {
  const { context, getWrittenResources, getWrittenFiles } = setup();
  const keys = fakeBao(() => new Response('{"keys":["unseal-key"]}'));
  await run({ ...read, open: [] }, keys.fetcher)({ name: "x" }, context);
  assertEquals(getWrittenResources()[0].data, { keys: ["unseal-key"] });
  const page = fakeBao(() => new Response("<p>unseal-key</p>"));
  const error = await assertRejects(
    () => run(read, page.fetcher)({ name: "x" }, context),
    Error,
    "is no JSON",
  );
  assertEquals(error.message.includes("unseal-key"), false);
  assertEquals(getWrittenFiles().length, 0);
});

Deno.test("a warning is stored without the secrets it repeats", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() =>
    answer({ password: "pw-long" }, {
      warnings: [`weak: pw-long, given with ${TOKEN}`],
    })
  );
  await run(read, fetcher)({ name: "x" }, context);
  assertEquals(getWrittenResources()[1].data.warnings, [
    "weak: [hidden], given with [hidden]",
  ]);
});

Deno.test("extra cannot stand in for an argument", async () => {
  const { calls, fetcher } = fakeBao();
  const op = {
    ...read,
    verb: "POST",
    body: ["server_id"],
    confirm: "server_id",
  };
  for (const name of ["server_id", "server-id", "name"]) {
    await assertRejects(
      () =>
        run(op, fetcher)({
          name: "x",
          server_id: "a",
          confirm: "a",
          extra: { [name]: "b" },
        }, setup().context),
      Error,
      "not in extra",
    );
  }
  assertEquals(calls.length, 0);
});

Deno.test("a confirmation can depend on an argument", async () => {
  const { calls, fetcher } = fakeBao(() => new Response(null, { status: 204 }));
  const restore = run({
    ...read,
    name: "restore",
    verb: "POST",
    path: "transit/restore/{name}?",
    body: ["force"],
    confirm: "name",
    when: "force",
  }, fetcher);
  await restore({ name: "k" }, setup().context);
  assertEquals(calls.length, 1);
  await assertRejects(
    () => restore({ name: "k", force: true }, setup().context),
    Error,
    "the value of name",
  );
  await assertRejects(
    () => restore({ force: true }, setup().context),
    Error,
    "the name of this method",
  );
  await restore({ force: true, confirm: "restore" }, setup().context);
  assertEquals(calls.at(-1)?.path, "transit/restore");
});

Deno.test("a list starts at the top without a path", async () => {
  const { calls, fetcher } = fakeBao(() => answer({ keys: [] }));
  const list = run(
    { ...read, verb: "LIST", path: "kv/metadata/{path...}?" },
    fetcher,
  );
  for (const path of [undefined, "", "/"]) {
    await list({ path }, setup().context);
    assertEquals(calls.at(-1)?.path, "kv/metadata");
  }
  await list({ path: "a/b/" }, setup().context);
  assertEquals(calls.at(-1)?.path, "kv/metadata/a/b");
});

Deno.test("a status that an argument chose is an answer", async () => {
  const { fetcher } = fakeBao(() =>
    new Response('{"sealed":true}', { status: 418 })
  );
  const op = { ...read, query: ["sealedcode"], statuses: ["sealedcode"] };
  await run(op, fetcher)({ name: "x", sealedcode: 418 }, setup().context);
  await assertRejects(
    () => run(op, fetcher)({ name: "x" }, setup().context),
    Error,
    "418",
  );
});

Deno.test("an answer that breaks off says that the request was accepted", async () => {
  const { fetcher } = fakeBao(() =>
    new Response(
      new ReadableStream({
        start: (controller) => controller.error(new Error("reset")),
      }),
      { headers: { "Content-Type": "application/json" } },
    )
  );
  await assertRejects(
    () => run(read, fetcher)({ name: "x" }, setup().context),
    Error,
    "broke off: reset. The request itself was accepted",
  );
});

/** A gzipped tar archive with these files. */
function archive(files: Record<string, string>): Promise<Uint8Array> {
  const parts: Uint8Array[] = [];
  const encode = (text: string) => new TextEncoder().encode(text);
  for (const [name, content] of Object.entries(files)) {
    const header = new Uint8Array(512);
    header.set(encode(name));
    header.set(encode(content.length.toString(8).padStart(11, "0")), 124);
    header.set(encode("0"), 156);
    const body = new Uint8Array(Math.ceil(content.length / 512) * 512);
    body.set(encode(content));
    parts.push(header, body);
  }
  parts.push(new Uint8Array(1024));
  return new Response(
    new Blob(parts as BlobPart[]).stream().pipeThrough(
      new CompressionStream("gzip"),
    ),
  ).bytes();
}

Deno.test("a snapshot that is not whole fails", async () => {
  const op = { ...read, file: true, snapshot: true };
  const body = { "meta.json": "{}", "state.bin": "s".repeat(5000) };
  const good = await archive({ ...body, "SHA256SUMS.sealed": "sum" });
  const take = (bytes: Uint8Array) =>
    run(
      op,
      fakeBao(() =>
        new Response(bytes as BodyInit, {
          headers: { "Content-Type": "application/gzip" },
        })
      ).fetcher,
    )({ name: "x" }, setup().context);
  await take(good);
  for (
    const bad of [
      good.slice(0, good.length / 2),
      await archive(body),
      await archive({ ...body, "SHA256SUMS.sealed": "" }),
      new Uint8Array(0),
      new TextEncoder().encode("no archive"),
    ]
  ) await assertRejects(() => take(bad), Error, "is not whole");
});

Deno.test("a file of the wrong type is read as JSON", async () => {
  const { context, getWrittenResources, getWrittenFiles } = setup();
  const op = { ...read, file: "text/html" };
  const send = (body: string, type: string) =>
    run(
      op,
      fakeBao(() => new Response(body, { headers: { "Content-Type": type } }))
        .fetcher,
    )(
      { name: "x" },
      context,
    );
  await send('{"auth":{"client_token":"t"}}', "text/plain");
  assertEquals(getWrittenResources()[0].data, { client_token: "t" });
  assertEquals(getWrittenFiles().length, 0);
  await send("<p>done</p>", "text/html; charset=utf-8");
  assertEquals(getWrittenFiles().length, 1);
});

Deno.test("a list by GET is empty like the others", async () => {
  const { context, getWrittenResources } = setup();
  const { fetcher } = fakeBao(() => refuse(404));
  await run({ ...read, always: { list: "true" } }, fetcher)(
    { name: "x" },
    context,
  );
  assertEquals(getWrittenResources()[0].data.data, { keys: [] });
});

Deno.test("a store of the other version is not an empty one", async () => {
  const { fetcher } = fakeBao(() =>
    Response.json({
      request_id: "r",
      data: null,
      warnings: ["Invalid path for a versioned K/V secrets engine."],
    }, { status: 404 })
  );
  await assertRejects(
    () =>
      run({ ...read, verb: "LIST" }, fetcher)({ name: "x" }, setup().context),
    Error,
    "404 Invalid path for a versioned",
  );
});

Deno.test("an answer that cannot be stored says that it was done", async () => {
  const { context } = setup();
  context.writeResource = () => Promise.reject(new Error("disk full"));
  const { fetcher } = fakeBao(() => new Response(null, { status: 204 }));
  await assertRejects(
    () => run({ ...read, verb: "DELETE" }, fetcher)({ name: "x" }, context),
    Error,
    "read succeeded, but its answer could not be stored: disk full",
  );
});
