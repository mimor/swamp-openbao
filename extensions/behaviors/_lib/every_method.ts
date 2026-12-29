/**
 * Holds a method against OpenBao's documentation, as spec/catalogue.json has
 * it. Only the tests use this.
 *
 * @module
 */

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { createModelTestContext } from "jsr:@swamp-club/swamp-testing@0.20261223.97";
import { z } from "npm:zod@4.6.7";
import type { Operation as Documented } from "../../../tools/catalogue_types.ts";
import { PATHS, VERBS } from "../../../tools/rules.ts";
import { ADDRESS, answer, fakeBao, refuse } from "./fake_bao.ts";
import type { Context } from "./operation.ts";

/** What a test uses of a method. */
export interface Method {
  description: string;
  kind: string;
  arguments: z.ZodObject;
  execute(args: Record<string, unknown>, context: Context): Promise<unknown>;
}
const json = async (path: string) =>
  JSON.parse(await Deno.readTextFile(new URL(path, import.meta.url)));
/** Every documented operation. */
export const catalogue: Documented[] = await json(
  "../../../spec/catalogue.json",
);
/** The method of each: its type, a dot, and its name. */
export const index: Record<string, string> = await json(
  "../../../spec/methods.json",
);

interface Schema {
  type?: string;
  enum?: unknown[];
  anyOf?: Schema[];
  items?: Schema;
  properties?: Record<string, Schema>;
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
      if (schema.properties) {
        return Object.fromEntries(
          Object.entries(schema.properties).map((
            [key, one],
          ) => [key, sample(key, one)]),
        );
      }
      return { inner: sample(name, { type: "string" }, secret) };
  }
  return (secret ? "s3cret-" : "v-") + name;
}

const file = await Deno.makeTempFile();
globalThis.addEventListener("unload", () => Deno.removeSync(file));

/** Something for every argument of a method, and what describes them. */
export function argumentsOf(method: Method, name: string) {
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

/** What swamp gives a method. */
export const context = () =>
  createModelTestContext({
    globalArgs: { address: ADDRESS, token: "s3cret-token" },
  }).context as unknown as Context;

/** Runs something with another fetch. */
export async function withFetch(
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
        .replace(/[\\.]/g, "\\$&")
        .replace(/\(\/:[\w-]+\)/g, "(/[^/]+)?")
        .replace(/:[\w-]+/g, "[^/]+") +
      "$",
  );
}

/** Tests every method of a type against the operation it stands for. */
export function testMethods(type: string, behavior: unknown): void {
  const { methods } = behavior as { methods: Record<string, Method> };
  for (const doc of catalogue) {
    const id = `${doc.verb} ${doc.path}`;
    const [its, name] = index[id].split(".");
    if (its === type) testMethod(id, doc, name, methods[name]);
  }
}

function testMethod(id: string, doc: Documented, name: string, method: Method) {
  Deno.test(`${index[id]} sends ${id}`, async () => {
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
    const { options, ...others } = properties;
    const group = options?.properties;
    const all = { ...args, ...(group ? args.options as typeof args : {}) };
    const known = group ? { ...others, ...group } : properties;
    for (const [key, schema] of Object.entries(known)) {
      if (["seconds", "file", "confirm"].includes(key) || !(key in all)) {
        continue;
      }
      const value = JSON.stringify(all[key]);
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
