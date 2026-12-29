/**
 * Joins OpenBao's API documentation with the OpenAPI document a server makes
 * of itself into one catalogue: every documented operation, with its
 * parameters. The documentation decides which operations there are, what is
 * required and what a parameter means; the OpenAPI document decides types.
 *
 * Usage: deno run --allow-read --allow-write tools/catalogue.ts \
 *   <docs/api directory> spec/openapi.json spec/catalogue.json
 *
 * @module
 */

import type { Operation, Param } from "./catalogue_types.ts";
import { LISTED, PATHS } from "./rules.ts";

type Json = Record<string, unknown>;

const [docsDir, specFile, outFile] = Deno.args;

const MOUNTED = [
  "pki",
  "transit",
  "ssh",
  "totp",
  "rabbitmq",
  "database",
  "kubernetes",
  "ldap",
];

/** Everything that tells two paths apart; parameter names do not. */
function canonical(path: string): string {
  const parts = path.replace(/\?.*$/, "").split("/").filter(Boolean)
    .map((part) => {
      const mount = part.match(/^\{(\w+)_mount_path\}$/);
      if (mount) return "@" + mount[1];
      return /^[:{(<]/.test(part) ? "*" : part;
    });
  if (
    parts[0] === "auth" && parts[1] !== "token" && !parts[1]?.startsWith("@")
  ) {
    parts[1] = "@" + parts[1];
  } else if (MOUNTED.includes(parts[0])) parts[0] = "@" + parts[0];
  return parts.join("/");
}

const spec = JSON.parse(await Deno.readTextFile(specFile));
interface Known {
  op: Json;
  item: Json;
}
const known = new Map<string, Known>();
for (const [path, item] of Object.entries(spec.paths as Record<string, Json>)) {
  for (
    const verb of [
      "get",
      "post",
      "put",
      "patch",
      "delete",
      "list",
      "scan",
      "head",
    ]
  ) {
    const op = item[verb] as Json | undefined;
    if (op) known.set(verb.toUpperCase() + " " + canonical(path), { op, item });
  }
}

function lookUp(verb: string, path: string, page: string): Known | undefined {
  let key = canonical(path);
  if (page === "secret/kv/kv-v2") key = key.replace(/^\*/, "@secret");
  if (page === "secret/kv/kv-v1") key = key.replace(/^secret/, "@kv1");
  const verbs: Record<string, string[]> = {
    LIST: ["LIST", "GET"],
    SCAN: ["SCAN", "LIST", "GET"],
    HEAD: ["HEAD", "GET"],
    POST: ["POST", "PUT"],
    PUT: ["PUT", "POST"],
  };
  for (const one of verbs[verb] ?? [verb]) {
    const found = known.get(one + " " + key) ??
      known.get(one + " " + key + "/");
    if (found) return found;
  }
  return undefined;
}

function deref(schema: Json | undefined): Json {
  const ref = schema?.["$ref"];
  if (typeof ref !== "string") return schema ?? {};
  return spec.components.schemas[ref.split("/").pop()!] ?? {};
}

function specAnswer(op: Json | undefined): string[] {
  for (
    const one of Object.values((op?.responses ?? {}) as Record<string, Json>)
  ) {
    const content = one.content as Record<string, Json> | undefined;
    const schema = deref(Object.values(content ?? {})[0]?.schema as Json);
    if (schema.properties) return Object.keys(schema.properties as Json);
  }
  return [];
}

const DURATION =
  /ttl|duration|period|interval|expiry|leeway|_age$|timeout|not_before/i;

function specType(name: string, schema: Json): string {
  if (schema.format === "seconds" || schema.format === "duration") {
    return "duration";
  }
  const type = String(schema.type ?? "any");
  return type === "string" && DURATION.test(name) && schema.format
    ? "duration"
    : type;
}

function docType(name: string, written: string): string {
  const type = written.split(":")[0].trim().toLowerCase();
  if (/^bool/.test(type)) return "boolean";
  if (
    /duration|time/.test(type) ||
    (DURATION.test(name) && /string|int/.test(type))
  ) return "duration";
  if (/^int|^uint/.test(type)) return "integer";
  if (/^float|^number/.test(type)) return "number";
  if (/list|array|slice|\[\]/.test(type)) return "array";
  if (/map|object|json|dict/.test(type)) return "object";
  if (/string/.test(type)) return "string";
  return "any";
}

const tidy = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*|`/g, "")
    .replace(/\s+/g, " ").trim();

/** The first sentences of a description, up to about 300 characters. */
function brief(text: string): string {
  const clean = tidy(text);
  if (clean.length <= 300) return clean;
  const cut = clean.slice(0, 300);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  return end > 80
    ? cut.slice(0, end + 1)
    : cut.slice(0, cut.lastIndexOf(" ")) + " ...";
}

/** The top-level parameter list items of one section of a page. */
function documented(section: string): Param[] {
  const params: Param[] = [];
  const text = section.replace(/```[\s\S]*?```/g, "")
    // A type without its closing parenthesis would run on into the next item.
    .replace(/(`\([^()`\n]*)`( - )/g, "$1)`$2");
  const item =
    /^ {0,2}[-*] +`([^`]+)`\s*`?\(([^)]*(?:\([^)]*\))?[^)]*)\)`?([\s\S]*?)(?=^ {0,2}[-*] +`|^#|(?![\s\S]))/gm;
  for (const [, names, type, rest] of text.matchAll(item)) {
    for (const name of names.split(/[\s,/]+/).filter(Boolean)) {
      const clean = name.replace(/[^\w.-]/g, "");
      if (!clean || params.some((one) => one.name === clean)) continue;
      params.push({
        name: clean,
        type: docType(clean, type),
        required: /required/i.test(type) &&
          !/not required|optional/i.test(type),
        description: brief(rest.replace(/^\s*[-–—:]+\s*/, "")),
      });
    }
  }
  return params;
}

async function* pages(
  dir: string,
  prefix = "",
): AsyncGenerator<[string, string]> {
  const entries = [];
  for await (const entry of Deno.readDir(dir)) entries.push(entry);
  entries.sort((a, b) => a.name < b.name ? -1 : 1);
  for (const entry of entries) {
    if (entry.isDirectory) {
      yield* pages(dir + "/" + entry.name, prefix + entry.name + "/");
    } else if (entry.name.endsWith(".mdx")) {
      yield [
        prefix + entry.name.replace(/\.mdx$/, ""),
        await Deno.readTextFile(dir + "/" + entry.name),
      ];
    }
  }
}

const TABLE = /^\|\s*Method/m;

/** Pages that describe an operation without the table all others have. */
const TABLELESS: Record<string, string> = {
  "system/decode-token": "| Method | Path |\n| `POST` | `/sys/decode-token` |",
};

/**
 * The parts of a page that describe one endpoint: from the heading above its
 * table to the next heading above a table, or of a higher level.
 */
function sections(text: string): string[] {
  const found: { level: number; text: string }[] = [];
  let open = false;
  for (const part of text.split(/^(?=#{1,5} )/m)) {
    const level = part.match(/^#+/)?.[0].length ?? 0;
    if (TABLE.test(part)) {
      found.push({ level, text: part });
      open = true;
    } else if (open && level > found.at(-1)!.level) found.at(-1)!.text += part;
    else open = false;
  }
  return found.map((one) => one.text);
}

/** The names of the fields in the sample answer of a section. */
function answered(section: string): string[] {
  const sample = section.split(/^#+ Sample response/mi)[1]?.match(
    /```json\n([\s\S]*?)```/,
  )?.[1];
  if (!sample) return [];
  try {
    const answer = JSON.parse(sample);
    const names = (one: unknown, prefix = "") =>
      one !== null && typeof one === "object" && !Array.isArray(one)
        ? Object.keys(one).map((name) => prefix + name)
        : [];
    const inner = names(answer.data);
    return [
      ...(inner.length ? inner : names(answer)),
      ...names(answer.auth, "auth."),
    ];
  } catch {
    return [
      ...new Set([...sample.matchAll(/"([\w-]+)"\s*:/g)].map((one) => one[1])),
    ];
  }
}

const VERBS = /GET|POST|PUT|PATCH|DELETE|LIST|SCAN|HEAD|ACME/g;
const operations = new Map<string, Operation>();
/** Operations whose page takes in the list of token fields from elsewhere. */
const givesTokens: Operation[] = [];
for await (const [page, text] of pages(docsDir)) {
  const table = TABLELESS[page];
  const parts = table
    ? [
      text.replace(/^---[\s\S]*?^---\n/m, "").replace(
        /^(# .*)$/m,
        `$1\n\n${table}`,
      ),
    ]
    : sections(text);
  // So that no page drops out unseen.
  if (parts.length === 0) console.warn(`${page}: no operation`);
  for (const section of parts) {
    const title = tidy(section.match(/^#+ (.+)$/m)?.[1] ?? page);
    const docs = documented(section);
    for (
      const row of section.matchAll(
        /^\|\s*`([A-Z][A-Z/ ,`]*)`\s*\|\s*`([^`]+)`/gm,
      )
    ) {
      const written = row[2].replaceAll("\\|", "|").replace(/\?.*$/, "").trim();
      const path = written.startsWith("/") ? written : "/" + written;
      for (const verb of row[1].match(VERBS) ?? []) {
        const id = verb + " " + path;
        const listed = verb === "GET" &&
          (row[2].includes("?list=true") || LISTED.test(id));
        if (operations.has(id)) continue;
        const found = lookUp(verb, PATHS[path] ?? path, page);
        const op = found?.op;
        const inPath = [...path.matchAll(/[:{]([\w-]+)/g)].map((one) => one[1]);
        const specParams = [
          ...((found?.item.parameters ?? []) as Json[]),
          ...((op?.parameters ?? []) as Json[]),
        ];
        const describe = (name: string) =>
          docs.find((one) => one.name === name);
        const pathParams = inPath.map((name): Param => ({
          name,
          type: "string",
          required: true,
          description: describe(name)?.description ??
            tidy(
              String(
                specParams.find((one) => one.name === name)?.description ?? "",
              ),
            ),
        }));
        const query = specParams.filter((one) =>
          one.in === "query" && !["list", "scan"].includes(String(one.name))
        )
          .map((one): Param => ({
            name: String(one.name),
            type: specType(String(one.name), deref(one.schema as Json)),
            required: describe(String(one.name))?.required ?? false,
            description: describe(String(one.name))?.description ??
              brief(String(one.description ?? "")),
          }));
        const content = (op?.requestBody as Json | undefined)?.content as
          | Record<string, Json>
          | undefined;
        const properties = deref(
          Object.values(content ?? {})[0]?.schema as Json,
        ).properties as
          | Record<string, Json>
          | undefined;
        const body = Object.entries(properties ?? {}).map((
          [name, schema],
        ): Param => ({
          name,
          type: specType(name, schema),
          ...(schema.items
            ? { items: String((schema.items as Json).type ?? "any") }
            : {}),
          required: describe(name)?.required ?? false,
          description: describe(name)?.description ||
            brief(String(schema.description ?? "")),
        }));
        const reads = ["GET", "LIST", "SCAN", "HEAD", "DELETE"].includes(verb);
        for (const one of docs) {
          if (inPath.includes(one.name) || /mount[-_]path/.test(one.name)) {
            continue;
          }
          if ([...query, ...body].some((other) => other.name === one.name)) {
            continue;
          }
          if (
            section.match(new RegExp("/:?" + one.name + "\\b")) &&
            inPath.some((p) =>
              p.replace(/-/g, "_") === one.name.replace(/-/g, "_")
            )
          ) continue;
          // OpenBao ignores what it does not know, and says so at most in a
          // warning. For a read its description leaves the fields out.
          if (reads) query.push(one);
          else body.push(properties ? { ...one, undeclared: true } : one);
        }
        const operation: Operation = {
          page,
          title,
          verb,
          path,
          pathParams,
          query,
          body,
          ...(listed ? { listed } : {}),
          inSpec: found !== undefined,
          operationId: op?.operationId as string | undefined,
          answer: answered(section).length ? answered(section) : specAnswer(op),
          unauthenticated: found?.item["x-vault-unauthenticated"] === true,
        };
        operations.set(id, operation);
        if (!reads && section.includes("@include 'tokenfields.mdx'")) {
          givesTokens.push(operation);
        }
      }
    }
  }
}

// All login methods share these fields. Where the OpenAPI document has them, it
// has all of them.
const tokenFields = operations.get("POST /auth/cert/certs/:name")!.body
  .filter((one) => one.name.startsWith("token_"));
for (const { body } of givesTokens) {
  const missing = tokenFields.filter(({ name }) =>
    !body.some((one) => one.name === name)
  );
  body.push(...missing);
}

// Each database plugin has a page of its own with what it adds.
const database = operations.get("POST /database/config/:name")!;
for await (const [, text] of pages(docsDir + "/secret/databases")) {
  for (
    const one of documented(
      text.split(/^## (?=Statements|Create|Read|List)/m)[0],
    )
  ) {
    if (
      one.name === "name" ||
      database.body.some((other) => other.name === one.name)
    ) continue;
    database.body.push({ ...one, required: false });
  }
}
for (const one of database.body) {
  if (one.name !== "plugin_name") one.required = false;
}

const list = [...operations.values()];
await Deno.writeTextFile(outFile, JSON.stringify(list, null, 1) + "\n");
console.log(
  list.length,
  "operations,",
  list.filter((one) => one.inSpec).length,
  "in the OpenAPI document",
);
