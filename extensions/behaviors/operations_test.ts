/**
 * Holds every method against OpenBao's documentation, as spec/catalogue.json
 * has it: each documented operation has one method, which sends what the
 * documentation says and keeps secrets out of URLs and errors.
 *
 * @module
 */

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { createModelTestContext } from "jsr:@swamp-club/swamp-testing@0.20261223.97";
import { z } from "npm:zod@4.6.7";
import type { Operation as Documented } from "../../tools/catalogue_types.ts";
import { PATHS, VERBS } from "../../tools/rules.ts";
import {
  ADDRESS,
  answer,
  fakeBao,
  refuse,
  SECRET_ID,
} from "./_lib/fake_bao.ts";
import type { Context } from "./_lib/operation.ts";
import { behavior as auth } from "./auth.ts";
import { behavior as cubbyhole } from "./cubbyhole.ts";
import { behavior as database } from "./database.ts";
import { behavior as identity } from "./identity.ts";
import { behavior as kubernetes } from "./kubernetes.ts";
import { behavior as kv } from "./kv.ts";
import { behavior as ldap } from "./ldap.ts";
import { behavior as pki } from "./pki.ts";
import { behavior as rabbitmq } from "./rabbitmq.ts";
import { behavior as ssh } from "./ssh.ts";
import { behavior as system } from "./system.ts";
import { behavior as totp } from "./totp.ts";
import { behavior as transit } from "./transit.ts";

interface Method {
  description: string;
  kind: string;
  arguments: z.ZodObject;
  execute(args: Record<string, unknown>, context: Context): Promise<unknown>;
}
const types: Record<string, { methods: Record<string, Method> }> = {
  auth,
  cubbyhole,
  database,
  identity,
  kubernetes,
  kv,
  ldap,
  pki,
  rabbitmq,
  ssh,
  system,
  totp,
  transit,
} as never;

const json = async (path: string) =>
  JSON.parse(await Deno.readTextFile(new URL(path, import.meta.url)));
const catalogue: Documented[] = await json("../../spec/catalogue.json");
const index: Record<string, string> = await json("../../spec/methods.json");

interface Schema {
  type?: string;
  enum?: unknown[];
  anyOf?: Schema[];
  items?: Schema;
  sensitive?: boolean;
}

/** A value for an argument; that of a secret says so. */
function sample(
  name: string,
  schema: Schema,
  secret = schema.sensitive,
): unknown {
  if (schema.enum) return schema.enum[0];
  if (schema.anyOf) return sample(name, schema.anyOf[0], secret);
  switch (schema.type) {
    case "integer":
    case "number":
      return 1;
    case "boolean":
      return true;
    case "array":
      return [sample(name, schema.items ?? {}, secret)];
    case "object":
      return { inner: sample(name, { type: "string" }, secret) };
  }
  return (secret ? "s3cret-" : "v-") + name;
}

const file = await Deno.makeTempFile();
globalThis.addEventListener("unload", () => Deno.removeSync(file));

function argumentsOf(method: Method, name: string) {
  const { properties } = z.toJSONSchema(method.arguments, {
    io: "input",
    unrepresentable: "any",
  }) as { properties: Record<string, Schema> };
  const args: Record<string, unknown> = {};
  for (const [key, schema] of Object.entries(properties)) {
    if (["mount", "record", "wrapTtl", "confirm"].includes(key)) continue;
    args[key] = key === "file" ? file : sample(key, schema);
  }
  if ("confirm" in properties) {
    const target = /repeat (?:the name of the method, )?([\w-]+)\.$/.exec(
      (properties.confirm as { description: string }).description,
    )![1];
    args.confirm = target === name
      ? name
      : target === "mount"
      ? (properties.mount as { default?: string }).default
      : args[target];
  }
  return { args: method.arguments.strict().parse(args), properties };
}

const context = () =>
  createModelTestContext({
    globalArgs: { address: ADDRESS, token: "s3cret-token" },
  }).context as unknown as Context;

async function withFetch(
  fetcher: typeof fetch,
  body: () => Promise<unknown>,
): Promise<void> {
  const real = globalThis.fetch;
  globalThis.fetch = fetcher;
  try {
    await body();
  } finally {
    globalThis.fetch = real;
  }
}

/** The path the documentation gives, as a pattern. */
function pattern({ path }: Documented): RegExp {
  const known = (PATHS[path] ?? path).slice(1);
  return new RegExp(
    "^" +
      known.replace("(root|recovery)", "root")
        .replace(/^:secret-mount-path/, "secret")
        .replace(/[.]/g, "\\.")
        .replace(/\(\/:[\w-]+\)/g, "(/[^/]+)?")
        .replace(/:[\w-]+/g, "[^/]+") +
      "$",
  );
}

Deno.test("every documented operation has one method, and no method is made up", () => {
  const documented = catalogue.map((one) => `${one.verb} ${one.path}`);
  assertEquals(documented.length, 707);
  assertEquals(Object.keys(index).sort(), documented.sort());
  const methods = Object.entries(types).flatMap(([type, { methods }]) =>
    Object.keys(methods).map((name) => `${type}.${name}`)
  );
  assertEquals(Object.values(index).sort(), methods.sort());
});

for (const doc of catalogue) {
  const id = `${doc.verb} ${doc.path}`;
  const [type, name] = index[id].split(".");
  Deno.test(`${index[id]} sends ${id}`, async () => {
    const method = types[type].methods[name];
    const { args, properties } = argumentsOf(method, name);
    const { calls, fetcher } = fakeBao(() => answer({ ok: true }));
    await withFetch(fetcher, () => method.execute(args, context()));
    assertEquals(calls.length, 1);
    const [{ verb, path, query, body, headers }] = calls;
    const listed = ["LIST", "SCAN", "ACME"].includes(doc.verb);
    assertEquals(verb, listed ? "GET" : VERBS[id] ?? doc.verb);
    if (doc.verb === "LIST") assertEquals(query.get("list"), "true");
    if (doc.verb === "SCAN") assertEquals(query.get("scan"), "true");
    assert(pattern(doc).test(path), `${path} is not ${pattern(doc)}`);
    // This one brings a token of its own, which OpenBao reads there only.
    const own = id === "POST /identity/oidc/provider/:name/userinfo";
    assertEquals(headers.get("X-Vault-Token"), own ? null : "s3cret-token");
    if (own) {
      assertEquals(headers.get("Authorization"), "Bearer s3cret-access_token");
    }

    // Every argument gets there, and a secret one not in the URL.
    const url = path + "?" + query;
    const sent = url + JSON.stringify(body) + headers.get("Authorization");
    for (const [key, schema] of Object.entries(properties)) {
      if (["seconds", "file", "confirm"].includes(key) || !(key in args)) {
        continue;
      }
      const value = JSON.stringify(args[key]);
      if (/"(v|s3cret)-/.test(value)) {
        const text = (schema.sensitive ? "s3cret-" : "v-") + key;
        assert(sent.includes(text), `${key} is not sent`);
      }
    }
    // OIDC itself has the browser bring its code in the URL.
    if (id !== "GET /auth/jwt/oidc/callback") {
      assert(!url.includes("s3cret-"), `a secret is in ${url}`);
    }

    // An error that repeats everything must not reach the caller whole.
    const echo = fakeBao(() =>
      refuse(400, JSON.stringify(own ? [args] : [args, "s3cret-token"]))
    );
    await withFetch(echo.fetcher, async () => {
      const error = await assertRejects(
        () => method.execute(args, context()),
        Error,
        "OpenBao answers 400",
      );
      assert(!error.message.includes("s3cret-"), error.message);
    });

    if (args.confirm !== undefined) {
      const none = fakeBao();
      await withFetch(none.fetcher, () =>
        assertRejects(
          () => method.execute({ ...args, confirm: undefined }, context()),
          Error,
          "cannot be undone",
        ));
      assertEquals(none.calls.length, 0);
    }
  });
}

/** What OpenBao answers without a token, though its OpenAPI document is silent. */
const SILENT = [
  "GET /auth/jwt/oidc/poll",
  "POST /auth/kerberos/login",
  "POST /auth/ldap/login/:username",
  "POST /auth/radius/login",
  "POST /auth/radius/login/:username",
  "ACME /pki/acme/directory",
  "ACME /pki/issuer/:issuer_ref/acme/directory",
  "ACME /pki/roles/:role/acme/directory",
  "ACME /pki/issuer/:issuer_ref/roles/:role/acme/directory",
  "GET /pki/cert/ca",
  "POST /identity/oidc/provider/:name/userinfo",
  "GET /sys/generate-recovery-token/attempt",
  "POST /sys/generate-recovery-token/attempt",
  "DELETE /sys/generate-recovery-token/attempt",
  "POST /sys/generate-recovery-token/update",
  "GET /sys/rekey-recovery-key/init",
  "POST /sys/rekey-recovery-key/init",
  "DELETE /sys/rekey-recovery-key/init",
  "POST /sys/rekey-recovery-key/update",
  "GET /sys/rekey-recovery-key/verify",
  "DELETE /sys/rekey-recovery-key/verify",
  "POST /sys/rekey-recovery-key/verify",
  "POST /sys/storage/raft/join",
  "POST /sys/storage/raft/bootstrap",
  "POST /sys/workflows/unauthed-execute/:path",
];

Deno.test("with a login, every operation that needs a token has one", async () => {
  const wrong: string[] = [];
  for (const doc of catalogue) {
    const id = `${doc.verb} ${doc.path}`;
    const [type, name] = index[id].split(".");
    const method = types[type].methods[name];
    const { calls, fetcher } = fakeBao(({ path }) =>
      path === "auth/approle/login" && !/approle\/login/.test(id)
        ? undefined
        : answer({ ok: true })
    );
    const login = { method: "approle", role: "r", secret: SECRET_ID };
    await withFetch(fetcher, () =>
      method.execute(
        argumentsOf(method, name).args,
        createModelTestContext({ globalArgs: { address: ADDRESS, login } })
          .context as unknown as Context,
      ));
    const free = SILENT.includes(id) ||
      doc.unauthenticated &&
        !/^GET \/sys\/internal\/(ui\/|specs\/openapi$)/.test(id);
    if (calls.at(-1)!.headers.has("X-Vault-Token") === free) wrong.push(id);
  }
  assertEquals(wrong, []);
});

Deno.test("what destroys for good asks for confirm", () => {
  const asks = (id: string) => {
    const [type, name] = index[id].split(".");
    return (argumentsOf(types[type].methods[name], name).properties
      .confirm as { description?: string } | undefined)?.description;
  };
  for (
    const [id, target] of [
      ["DELETE /secret/:path", "path"],
      ["DELETE /:secret-mount-path/metadata/:path", "path"],
      ["DELETE /cubbyhole/:path", "path"],
      ["DELETE /auth/approle/role/:role_name", "role_name"],
      ["DELETE /totp/keys/:name", "name"],
      ["DELETE /identity/oidc/key/:name", "name"],
      ["DELETE /identity/entity/id/:id", "id"],
      ["DELETE /identity/entity/name/:name", "name"],
      [
        "DELETE /sys/external-keys/configs/:config_name/keys/:key_name",
        "key_name",
      ],
      ["DELETE /sys/mounts/:path", "path"],
      ["DELETE /sys/namespaces/:path", "path"],
      ["DELETE /transit/keys/:name", "name"],
      ["DELETE /pki/issuer/:issuer_ref", "issuer_ref"],
      ["POST /transit/restore(/:name)", "name"],
      ["POST /sys/remount", "from"],
      ["DELETE /identity/group/id/:id", "id"],
      ["DELETE /identity/oidc/client/:name", "name"],
      ["POST /identity/mfa/method/totp/admin-destroy", "entity_id"],
      ["DELETE /pki/root", "mount"],
      ["DELETE /ssh/config/ca", "mount"],
      ["POST /ldap/rotate-root", "mount"],
      ["POST /sys/storage/raft/remove-peer", "server_id"],
      ["POST /sys/rotate/(root|recovery)/update", "which"],
    ]
  ) assert(asks(id)?.endsWith(`repeat ${target}.`), `${id}: ${asks(id)}`);
});

Deno.test("what holds a secret under an innocent name is marked", () => {
  for (
    const [id, name] of [
      ["POST /totp/keys/:name", "url"],
      ["POST /sys/audit/:path", "options"],
      ["POST /auth/jwt/oidc/auth_url", "client_nonce"],
      ["POST /auth/token/create", "id"],
    ]
  ) {
    const [type, method] = index[id].split(".");
    const { properties } = argumentsOf(types[type].methods[method], method);
    assert(properties[name].sensitive, `${id}: ${name}`);
  }
});

Deno.test("an argument that OpenBao ignores is not offered", () => {
  for (
    const [id, name, parent] of [
      ["POST /:secret-mount-path/data/:path", "cas", "options"],
      ["PATCH /:secret-mount-path/data/:path", "cas", "options"],
      ["POST /sys/mounts/:path", "version", "options"],
      ["POST /sys/mounts/:path", "max_lease_ttl", "config"],
      ["POST /sys/auth/:path", "listing_visibility", "config"],
      ["POST /sys/auth/:path/tune", "lockout_disable", "user_lockout_config"],
      ["POST /auth/token/create", "role_name"],
      ["POST /auth/token/create-orphan", "role_name"],
      ["POST /auth/token/create", "entity_alias"],
      ["POST /auth/kerberos/config/ldap", "decode_pac"],
      ["POST /ldap/library/:set_name/check-out", "name"],
      ["POST /sys/mounts/:path", "case_sensitive_alias"],
      ["GET /pki/ca", "issuer_ref"],
      ["GET /pki/crl/delta/pem", "issuer_ref"],
      ["POST /pki/intermediate/cross-sign", "type"],
      ["POST /transit/encrypt/:name", "nonce"],
      ["POST /:secret-mount-path/metadata/:path", "limit"],
      ["PATCH /:secret-mount-path/metadata/:path", "after"],
      ["POST /auth/approle/role/:role_name/secret-id", "limit"],
      ["POST /sys/raw/:path", "after"],
      ["POST /sys/workflows/manage/:path", "limit"],
      ["POST /sys/capabilities-self", "token"],
      ["PATCH /sys/namespaces/:path", "seal"],
      ["POST /sys/config/cors", "enable"],
      ["POST /totp/code/:name", "period"],
      ["POST /transit/keys/:name", "context"],
    ]
  ) {
    const [type, method] = index[id].split(".");
    const { properties } = argumentsOf(types[type].methods[method], method);
    assert(!(name in properties), `${id}: ${name}`);
    if (parent) {
      const { description } = properties[parent] as { description: string };
      assert(description.includes(`${name} (`), `${id}: ${description}`);
    }
  }
});

Deno.test("every login method takes the settings of its tokens", () => {
  for (
    const id of [
      "POST /auth/jwt/role/:name",
      "POST /auth/ldap/config",
      "POST /auth/radius/config",
      "POST /auth/kerberos/config/ldap",
      "POST /auth/approle/role/:role_name",
    ]
  ) {
    const [type, method] = index[id].split(".");
    const { properties } = argumentsOf(types[type].methods[method], method);
    assert("token_ttl" in properties && "token_policies" in properties, id);
  }
});

Deno.test("what the documentation names wrongly goes out as OpenBao has it", async () => {
  const sent = async (id: string) => {
    const [type, name] = index[id].split(".");
    const method = types[type].methods[name];
    const { calls, fetcher } = fakeBao(() => answer({ ok: true }));
    const { args } = argumentsOf(method, name);
    await withFetch(fetcher, () => method.execute(args, context()));
    return calls[0];
  };
  assertEquals(
    (await sent("POST /auth/jwt/cel/roles/:name")).path,
    "auth/jwt/cel/role/v-name",
  );
  const listed = await sent("GET /ldap/static-role");
  assertEquals(listed.query.get("list"), "true");
  const kerberos = await sent("POST /auth/kerberos/config");
  const body = kerberos.body as Record<string, unknown>;
  assertEquals(
    [body.remove_instance_name, body.add_group_aliases, body.decode_pac],
    [true, true, true],
  );
  const { properties } = argumentsOf(
    types.system.methods.writeAuthTune,
    "writeAuthTune",
  );
  const { description } = properties.user_lockout_config as {
    description: string;
  };
  assert(description.includes("lockout_counter_reset_duration ("), description);
  const role = argumentsOf(types.auth.methods.writeJwtRole, "writeJwtRole");
  assert("oidc_scopes" in role.properties);
});

Deno.test("a field takes what OpenBao takes", () => {
  for (
    const [id, given] of [
      ["POST /sys/mounts/:path/tune", {
        path: "p",
        default_lease_ttl: 1800,
        max_lease_ttl: "1h",
      }],
      ["POST /sys/auth/:path/tune", { path: "p", max_lease_ttl: 86400 }],
      ["POST /auth/ldap/users/:username", {
        username: "u",
        policies: ["a", "b"],
        groups: "a,b",
      }],
      ["POST /auth/radius/users/:username", { username: "u", policies: ["a"] }],
      ["POST /ldap/library/:set_name", {
        set_name: "s",
        service_account_names: ["a", "b"],
      }],
    ] as const
  ) {
    const [type, method] = index[id].split(".");
    types[type].methods[method].arguments.strict().parse(given);
  }
});

Deno.test("a namespace's unlock key is secret", async () => {
  const { context, getWrittenResources } = createModelTestContext({
    globalArgs: { address: ADDRESS, token: "s3cret-token" },
  });
  const { fetcher } = fakeBao(() => answer({ unlock_key: "made-up" }));
  await withFetch(
    fetcher,
    () =>
      types.system.methods.writeNamespaces.execute(
        { path: "api-lock/lock/team" },
        context as unknown as Context,
      ),
  );
  const open = getWrittenResources().filter((one) => one.specName === "answer");
  assertEquals(open.length, 1);
  assert(!JSON.stringify(open).includes("made-up"));
});

Deno.test("no address to log in at is a failure", async () => {
  const { fetcher } = fakeBao(() => answer({ auth_url: "" }));
  await withFetch(fetcher, () =>
    assertRejects(
      () =>
        types.auth.methods.writeJwtOidcAuthUrl.execute(
          { mount: "jwt", redirect_uri: "http://localhost/x" },
          context(),
        ),
      Error,
      "the answer has no auth_url. OpenBao gives the reason only in its own log",
    ));
});

Deno.test("a certificate can be unwrapped, and nothing unknown is stored", async () => {
  const unwrap = async (body: string, type: string) => {
    const made = createModelTestContext({
      globalArgs: { address: ADDRESS, token: "s3cret-token" },
    });
    const { fetcher } = fakeBao(() =>
      new Response(body, { headers: { "Content-Type": type } })
    );
    await withFetch(
      fetcher,
      () =>
        types.system.methods.wrappingUnwrap.execute(
          { token: "t" },
          made.context as unknown as Context,
        ),
    );
    return made.getWrittenFiles();
  };
  assertEquals((await unwrap("DER", "application/pkix-cert")).length, 1);
  await assertRejects(() => unwrap("odd", "application/x-odd"), Error, "JSON");
});

Deno.test("recovery keys that a rotation gives at once are secret", async () => {
  const { context, getWrittenResources } = createModelTestContext({
    globalArgs: { address: ADDRESS, token: "s3cret-token" },
  });
  const { fetcher } = fakeBao(() =>
    answer({
      data: { complete: true, keys: ["made-up"], keys_base64: ["bWFkZS11cA"] },
    })
  );
  await withFetch(
    fetcher,
    () =>
      types.system.methods.writeRotateInit.execute(
        { which: "recovery", secret_shares: 1, secret_threshold: 1 },
        context as unknown as Context,
      ),
  );
  const written = getWrittenResources();
  const holds = (secret: boolean) =>
    JSON.stringify(
      written.filter((one) => (one.specName === "secret") === secret),
    );
  assert(holds(true).includes("made-up"), holds(true));
  assert(!/made-up|bWFkZS11cA/.test(holds(false)), holds(false));
});
