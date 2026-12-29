import {
  assertEquals,
  assertRejects,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  assertVaultConformance,
  assertVaultExportConformance,
} from "jsr:@swamp-club/swamp-testing@0.20261223.97";
import {
  ADDRESS,
  answer,
  fakeBao,
  refuse,
  SECRET_ID,
} from "../../behaviors/_lib/fake_bao.ts";
import { provider, vault } from "./mod.ts";

const file = await Deno.makeTempFile();
await Deno.writeTextFile(file, SECRET_ID + "\n");
globalThis.addEventListener("unload", () => Deno.removeSync(file));

const config = { address: ADDRESS, roleId: "r", secretIdFile: file };
const open = (
  fake: ReturnType<typeof fakeBao>,
  more: Record<string, unknown> = {},
) => provider("bao", { ...config, ...more }, fake.fetcher);

Deno.test("the vault has the shape swamp asks for", () => {
  assertVaultExportConformance(vault, {
    validConfigs: [config, {
      address: ADDRESS,
      roleId: "r",
      secretIdEnv: "SECRET_ID",
      writable: true,
    }],
    invalidConfigs: [
      {},
      { address: ADDRESS, roleId: "r" },
      { ...config, secretIdEnv: "SECRET_ID" },
    ],
  });
});

Deno.test("a writable vault keeps the contract of swamp", async () => {
  await assertVaultConformance(open(fakeBao(), { writable: true }));
  await assertVaultConformance(
    open(fakeBao(), { writable: true, path: "a/b" }),
  );
});

Deno.test("a vault that is not writable sends nothing to write", async () => {
  const fake = fakeBao();
  await assertRejects(() => open(fake).put("key", "v"), Error, "only reads");
  assertEquals(fake.calls.length, 0);
});

Deno.test("a write keeps the other fields and guards the version", async () => {
  const fake = fakeBao();
  fake.store.set("key", [{ note: "n", value: "old" }]);
  await open(fake, { writable: true }).put("key", "new");
  assertEquals(fake.store.get("key")?.at(-1), { note: "n", value: "new" });
  assertEquals(
    (fake.calls.at(-1)?.body as { options: unknown }).options,
    { cas: 1 },
  );
});

Deno.test("a write leaves the numbers of the other fields as they are", async () => {
  const fake = fakeBao();
  const sent: string[] = [];
  const fields = '"chat_id":123456789012345678,"deep":[1.50,2]';
  const bao = provider("bao", { ...config, writable: true }, (url, init) => {
    if (!url.endsWith("/secret/data/key")) return fake.fetcher(url, init);
    if (init.method === "POST") sent.push(String(init.body));
    return Promise.resolve(
      new Response(
        `{"data":{"data":{${fields},"value":"old"},"metadata":{"version":3}}}`,
      ),
    );
  });
  await bao.put("key", "new");
  assertEquals(sent, [
    `{"data":{${fields},"value":"new"},"options":{"cas":3}}`,
  ]);
});

Deno.test("a deleted entry is not there, and can be written again", async () => {
  const fake = fakeBao();
  fake.store.set("key", [{ value: "old" }, null]);
  const bao = open(fake, { writable: true });
  const gone = await assertRejects(() => bao.get("key"), Error);
  assertEquals((gone as { code?: string }).code, "secret_not_found");
  await bao.put("key", "new");
  assertEquals(await bao.get("key"), "new");
});

Deno.test("a vault that is sealed or refuses is told from a missing key", async () => {
  for (
    const [status, why] of [[503, "Vault is sealed"], [
      403,
      "permission denied",
    ]] as const
  ) {
    const fake = fakeBao(({ path }) =>
      /login/.test(path) ? undefined : refuse(status, why)
    );
    for (const ask of [() => open(fake).get("key"), () => open(fake).list()]) {
      const error = await assertRejects(ask, Error, `${status} ${why}`);
      assertEquals((error as { code?: string }).code, undefined);
    }
  }
});

Deno.test("a secret that is not text is refused without showing it", async () => {
  const fake = fakeBao();
  fake.store.set("key", [{ value: 42, other: "x" }]);
  await assertRejects(
    () => open(fake).get("key"),
    Error,
    "'key' has no text in its field 'value'",
  );
  const odd = fakeBao(({ path }) =>
    /login/.test(path) ? undefined : answer({ value: "s3cret-one" })
  );
  const error = await assertRejects(() => open(odd).get("key"), Error);
  assertEquals(error.message.includes("s3cret-one"), false);
});

Deno.test("a write that is refused does not repeat the secret", async () => {
  const fake = fakeBao(({ verb, path }) =>
    verb === "POST" && !/login/.test(path)
      ? refuse(400, "cannot take my-secret")
      : undefined
  );
  await assertRejects(
    () => open(fake, { writable: true }).put("key", "my-secret"),
    Error,
    "cannot take [hidden]",
  );
});

Deno.test("only the entries of its own path are listed", async () => {
  const fake = fakeBao();
  for (const key of ["swamp/b", "swamp/a", "swamp/deep/c", "else"]) {
    fake.store.set(key, [{ value: "v" }]);
  }
  const bao = open(fake, { path: "swamp" });
  assertEquals(await bao.list(), ["a", "b"]);
  await assertRejects(() => bao.get("deep/c"), Error, "not found");
  await assertRejects(() => bao.get("../else"), Error, "not found");
});

Deno.test("the secret id never goes in the configuration", () => {
  assertThrows(
    () => provider("bao", { address: ADDRESS, roleId: "r", secretId: "x" }),
    Error,
    "never goes in the configuration",
  );
});

Deno.test("a store that is not there is no empty one", async () => {
  const fake = fakeBao(({ path }) =>
    /login/.test(path) ? undefined : refuse(404, "no handler for route")
  );
  for (const ask of [() => open(fake).get("key"), () => open(fake).list()]) {
    const error = await assertRejects(ask, Error, "404 no handler for route");
    assertEquals((error as { code?: string }).code, undefined);
  }
});

Deno.test("a store of version 1 is refused, not taken for an empty one", async () => {
  const fake = fakeBao(({ path }) =>
    path.startsWith("sys/internal/ui/mounts/")
      ? answer({ type: "kv", options: { version: "1" } })
      : undefined
  );
  const bao = open(fake, { writable: true });
  for (
    const ask of [
      () => bao.get("key"),
      () => bao.list(),
      () => bao.put("k", "v"),
    ]
  ) await assertRejects(ask, Error, "no key-value store of version 2");
  assertEquals(
    fake.calls.some(({ verb, path }) => verb === "POST" && !/login/.test(path)),
    false,
  );
});
