/**
 * Makes the behavior types from spec/catalogue.json and tools/rules.ts, and
 * the copy of the client for the vault backend.
 *
 * Usage: deno run --allow-read --allow-write tools/generate.ts [version]
 *
 * @module
 */

import type { Operation as Documented, Param } from "./catalogue_types.ts";
import type { Operation } from "../extensions/behaviors/_lib/operation.ts";
import * as rules from "./rules.ts";

const root = new URL("..", import.meta.url).pathname;
const catalogue: Documented[] = JSON.parse(
  await Deno.readTextFile(root + "spec/catalogue.json"),
);
const manifest = await Deno.readTextFile(root + "manifest.yaml");
const version = manifest.match(/^version: "?([\d.]+)"?$/m)![1];

interface Type {
  summary: string;
  /** Its engine's documented mount, which becomes the argument mount. */
  mount?: string;
  /** The paths it holds, when its page does not say that. */
  holds?: RegExp;
  /** How many parts of a path its own name says already; one by default. */
  prefix?: number;
}

const TYPES: Record<string, Type> = {
  "system/cluster": {
    summary:
      "the servers themselves: initialising, sealing, health, the leader and raft storage",
    holds:
      /^\/sys\/(init|seal|seal-status|unseal|health|leader|ha-status|step-down|storage\/.*)$/,
  },
  "system/keys": {
    summary:
      "the server's own keys: rekeying, rotation, and new root and recovery tokens",
    holds: /^\/sys\/(generate-|rekey|rotate|rotation|key-status|decode-token)/,
  },
  "system/external-keys": {
    summary: "keys that another system holds, and who may use them",
    holds: /^\/sys\/external-keys/,
    prefix: 2,
  },
  "system/mounts": {
    summary: "engines, login methods, plugins and audit devices",
    holds: /^\/sys\/(mounts|auth|remount|plugins|audit|audit-hash)(\/|$)/,
  },
  "system/access": {
    summary:
      "who may do what: policies, capabilities, namespaces, locked users and control groups",
    holds:
      /^\/sys\/(polic|capabilities|namespaces|locked-users|mfa|control-group)/,
  },
  "system/leases": {
    summary: "leases and wrapped answers",
    holds: /^\/sys\/(leases|wrapping)/,
  },
  "system/workflows": {
    summary: "workflows, which run several requests as one",
    holds: /^\/sys\/workflows/,
    prefix: 2,
  },
  "system/settings": {
    summary:
      "the server's settings: quotas, loggers, CORS and headers, raw storage, and its tools",
    holds: /^\/sys\/(config|quotas|loggers|raw|tools)(\/|$)/,
  },
  "system/diagnosis": {
    summary:
      "what a server is doing: metrics, logs, profiles, counters and requests",
    holds:
      /^\/sys\/(pprof|metrics|monitor|host-info|in-flight-req|version-history|internal)/,
  },
  "auth/token": {
    summary: "tokens and the roles for them",
    holds: /^\/auth\/token\//,
    prefix: 2,
  },
  ...Object.fromEntries(
    [
      ["approle", "the AppRole login: roles, role ids and secret ids"],
      ["cert", "the login with a TLS certificate"],
      ["jwt", "the JWT and OIDC login"],
      ["kerberos", "the Kerberos login"],
      ["kubernetes", "the login with a Kubernetes service account"],
      ["ldap", "the LDAP login"],
      ["radius", "the RADIUS login"],
      ["userpass", "the login with a user name and password"],
    ].map(([method, summary]) => ["auth/" + method, {
      summary,
      holds: new RegExp(`^/auth/${method}/`),
      prefix: 2,
    }]),
  ),
  "identity/entities": {
    summary: "entities, groups and their aliases",
    holds: /^\/identity\/(entity|group|lookup)/,
  },
  "identity/mfa": {
    summary: "second factors, and which logins ask for them",
    holds: /^\/identity\/mfa\//,
    prefix: 2,
  },
  "identity/oidc": {
    summary: "identity tokens and the OIDC provider",
    holds: /^\/identity\/oidc\//,
    prefix: 2,
  },
  kv: { summary: "key-value stores of version 1 and 2" },
  "pki/roles": {
    summary:
      "a certificate authority's roles and settings, and the tidying of its store",
    mount: "pki",
    holds: /^\/pki\/(roles(\/:name)?|cel\/roles.*|config\/(?!ca$).*|tidy.*)$/,
  },
  "pki/revocation": {
    summary: "revoked certificates: revoking, revocation lists and OCSP",
    mount: "pki",
    holds:
      /\/(revoke-with-key|revoked|revocation-queue|crl|delta-crl|ocsp)(\/|$)|\/pki\/revoke$|crls$|revocation-list$/,
  },
  "pki/certificates": {
    summary:
      "certificates: issuing, signing, reading and listing them, and ACME",
    mount: "pki",
    holds:
      /\/(issue|sign|sign-verbatim|acme|eab|certs|(?<!import\/)cert)(\/|\(|$)|sign-(intermediate|self-issued)$/,
  },
  "pki/issuers": {
    summary: "a certificate authority's issuers and keys",
    mount: "pki",
    holds:
      /^\/pki\/(issuers?|root|intermediate|keys?|ca|ca_chain|config\/ca)(\/|$)/,
  },
  transit: {
    summary:
      "encryption as a service: keys, encryption, signatures, hashes and random bytes",
    mount: "transit",
  },
  ssh: {
    summary:
      "SSH access: signed certificates, one-time passwords, roles and issuers",
    mount: "ssh",
  },
  database: {
    summary:
      "database credentials: connections, roles, and dynamic and static credentials",
    mount: "database",
  },
  ldap: {
    summary:
      "LDAP credentials: dynamic and static roles, and a library of service accounts",
    mount: "ldap",
  },
  kubernetes: {
    summary: "Kubernetes service account tokens and the roles for them",
    mount: "kubernetes",
  },
  rabbitmq: {
    summary: "RabbitMQ credentials and the roles for them",
    mount: "rabbitmq",
  },
  totp: {
    summary: "one-time codes: makes them, and checks them",
    mount: "totp",
  },
  cubbyhole: { summary: "the private store of one token" },
};

/** The type an operation belongs to: the first that holds its path. */
function typeOf(op: Documented): string {
  const [area, second] = op.page.split("/");
  const name = second === "databases" ? "database" : second;
  if (area !== "system" && name in TYPES && area !== "auth") return name;
  const found = Object.entries(TYPES).find(([, { holds }]) =>
    holds?.test(op.path)
  );
  if (!found) throw new Error(`${op.verb} ${op.path} has no type`);
  return found[0];
}

const camel = (words: string[]) =>
  words.flatMap((word) => word.split(/[^A-Za-z0-9]+/)).filter(Boolean)
    .map((word, index) =>
      index === 0
        ? word[0].toLowerCase() + word.slice(1)
        : word[0].toUpperCase() + word.slice(1)
    )
    .join("");

/** Last words of a path that say what to do, so that no verb is needed. */
const ACTIONS = new Set(
  ("login create create-orphan delete lookup renew revoke renew-self revoke-self lookup-self renew-accessor revoke-accessor lookup-accessor revoke-orphan " +
    "tidy tidy-cancel destroy merge batch-delete generate admin-generate admin-destroy rotate rotate-delta introspect authorize userinfo " +
    "issue sign sign-verbatim sign-intermediate sign-self-issued cross-sign set-signed import revoke-with-key resign-crls sign-revocation-list replace " +
    "encrypt decrypt rewrap datakey random hash hmac verify export byok-export restore trim soft-delete soft-delete-restore import_version set-certificate " +
    "check-in check-out decode-token rotate-root rotate-role reset undelete seal unseal step-down remount join remove-peer promote demote bootstrap " +
    "wrap unwrap execute unauthed-execute trace unlock validate request update revoke-force revoke-prefix new-eab")
    .split(" "),
);

const VERB: Record<string, string> = {
  GET: "read",
  LIST: "list",
  SCAN: "scan",
  HEAD: "check",
  POST: "write",
  PUT: "put",
  PATCH: "patch",
  DELETE: "delete",
  ACME: "read",
};

/** The path as the server has it. */
const pathOf = (op: Documented) => rules.PATHS[op.path] ?? op.path;

function nameOf(op: Documented, type: string, long: boolean): string {
  const given = rules.NAMES[op.verb + " " + op.path];
  if (given) return given;
  let parts = pathOf(op).replace(/\((root\|recovery)\)/, ":which").replace(
    /\(\/:([\w-]+)\)/g,
    "/:$1",
  ).split("/").filter(Boolean);
  parts = parts.slice(TYPES[type].prefix ?? 1);
  const words = parts.filter((part) => !part.startsWith(":"));
  const last = words.at(-1) ?? "";
  const by = long
    ? parts.filter((part) => part.startsWith(":")).map((part) => part.slice(1))
    : [];
  const name = [...words, ...(by.length ? ["by", ...by] : [])];
  if (words.length === 0) {
    return camel([
      VERB[op.verb],
      type === "cubbyhole" ? "secret" : type,
      ...(by.length ? ["by", ...by] : []),
    ]);
  }
  if (op.listed) return camel(["list", ...name, "via", "get"]);
  const acts = (op.verb === "POST" || op.verb === "PUT") && ACTIONS.has(last);
  return camel(acts ? name : [VERB[op.verb], ...name]);
}

const find = <T>(list: [RegExp, T][], id: string) =>
  list.find(([pattern]) => pattern.test(id))?.[1];
/** A text as source, in pieces where one line would be too long to read. */
const quote = (text: string) =>
  (text.match(/.{1,400}(?=\s|$)|.+/gs) ?? [""]).map((one) =>
    JSON.stringify(one)
  )
    .join(" +\n");

function zod(param: Param, secret: boolean): string {
  const base: Record<string, string> = {
    list: "z.union([z.string(), z.array(z.string())])",
    string: "z.string()",
    integer: "z.number().int()",
    number: "z.number()",
    boolean: "z.boolean()",
    duration: "z.union([z.string(), z.number()])",
    object: "z.record(z.string(), z.unknown())",
    any: "z.unknown()",
  };
  let schema = param.type === "array"
    ? `z.array(${
      param.items === "object" || param.items === "any"
        ? "z.unknown()"
        : param.items === "integer"
        ? "z.number()"
        : "z.string()"
    })`
    : base[param.type] ?? "z.unknown()";
  if (secret) schema += ".meta({ sensitive: true })";
  if (!param.required) schema += ".optional()";
  return schema +
    `.describe(${
      quote(param.description || `The ${param.name.replace(/[_-]/g, " ")}.`)
    })`;
}

interface Made {
  op: Operation;
  args: string[];
  description: string;
  kind: string;
}

function make(
  written: Documented,
  name: string,
  type: Type,
  typeName: string,
): Made {
  const id = written.verb + " " + written.path;
  const verb = rules.VERBS[id];
  const doc = verb
    ? { ...written, verb, query: [], body: [...written.query, ...written.body] }
    : written;
  const args: string[] = [];
  const taken = new Set(["record", "wrapTtl"]);
  const grouped: string[] = [];
  const add = (key: string, schema: string, to = args) => {
    if (taken.has(key)) throw new Error(`${id} has two arguments ${key}`);
    taken.add(key);
    const no = find(rules.NO_SECRET, key);
    to.push(
      (no
        ? `// swamp-quality-ignore credentials-sensitive-field: ${no}\n`
        : "") +
        `${/^[A-Za-z_]\w*$/.test(key) ? key : quote(key)}: ${schema},`,
    );
  };
  let mounted = "";
  const mountArg = (mount: string, what: string) => {
    mounted = mount;
    add(
      "mount",
      `z.string().default(${quote(mount)}).describe(${
        quote(`Where ${what} is mounted.`)
      })`,
    );
  };

  let path = pathOf(doc);
  const lists = doc.listed || ["LIST", "SCAN"].includes(doc.verb);
  if (rules.OPTIONAL.test(id) && (lists || doc.verb === "POST")) {
    path = path.replace(/\/:(\w+)$/, "(/:$1)");
  }
  if (/^auth\/(?!token$)/.test(typeName)) {
    const method = path.split("/")[2];
    path = path.replace("/auth/" + method, "/auth/{mount}");
    mountArg(method, `the ${method} login method`);
  } else if (type.mount) {
    path = path.replace(new RegExp(`^/${type.mount}(?=/)`), "/{mount}");
    if (!path.startsWith("/{mount}")) {
      throw new Error(id + " is not under its mount");
    }
    mountArg(type.mount, "the engine");
  } else if (typeName === "kv") {
    path = path.replace(/^\/(:secret-mount-path|secret)/, "/{mount}");
    mountArg("secret", "the store");
  }
  if (path.includes("(root|recovery)")) {
    path = path.replace("(root|recovery)", "{which}");
    add(
      "which",
      'z.enum(["root", "recovery"]).describe("Which key: that of the seal, or the recovery key.")',
    );
  }
  const inPath: string[] = [];
  path = path.replace(
    /\(\/:([\w-]+)\)|:([\w-]+)/g,
    (_match, optional, required) => {
      const key: string = optional ?? required;
      if (!inPath.includes(key)) {
        inPath.push(key);
        const known = doc.pathParams.find((one) => one.name === key);
        const param: Param = {
          name: key,
          type: "string",
          required: !optional,
          description: (known?.description ?? "") +
            (optional && lists ? " By default the top." : ""),
        };
        add(
          key,
          zod(
            param,
            rules.SECRET_ARGUMENT.test(key) && key !== "key" &&
              key !== "accessor",
          ),
        );
      }
      const deep = /^(path|prefix|mount-path)$/.test(key) ? "..." : "";
      return optional ? `/{${key}${deep}}?` : `{${key}${deep}}`;
    },
  );

  const hidden: string[] = [];
  const same = (a: string, b: string) =>
    a.replace(/-/g, "_") === b.replace(/-/g, "_");
  // The documentation calls a field required that has a default, or that another
  // one can stand in for. OpenBao knows, so this only passes the word on.
  const nested = find(rules.NESTED, id) ?? {};
  const ignored = find(rules.IGNORED, id) ?? [];
  const inside = Object.values(nested).flat();
  const own = (list: Param[]) =>
    list.filter((one) => {
      if (rules.HEADERS.test(one.name)) return false;
      if (inPath.some((key) => same(key, one.name))) return false;
      if (inside.includes(one.name) || ignored.includes(one.name)) return false;
      if (one.undeclared && !rules.TAKES_MORE.test(id)) {
        throw new Error(
          `${id}: OpenBao does not know ${one.name}: add it to NESTED or IGNORED`,
        );
      }
      if (taken.has(one.name)) {
        console.warn(`${id}: ${one.name} is taken, so it goes through extra`);
        return false;
      }
      return true;
    });
  /** What the documentation says of the fields in an object. */
  const fields = (parent: string) => {
    const told = (nested[parent] ?? []).map((name) => {
      const { description } = doc.body.find((one) => one.name === name)!;
      return `${rules.RENAMED[name] ?? name} (${
        description.replace(/ ?:::.*$/, "").replace(/\.$/, "")
      })`;
    });
    if (told.length === 0) return "";
    return parent === "batch_input"
      ? ` An item may also hold ${told.join(", ")}.`
      : ` Its fields: ${told.join(", ")}.`;
  };
  const take = (list: Param[]) =>
    list.map((one) => {
      const secret = rules.SECRET_ARGUMENT.test(one.name) ||
        rules.SECRET_HERE.some(([op, arg]) =>
          op.test(id) && arg.test(one.name)
        );
      if (secret) hidden.push(one.name);
      const rare = find(rules.RARE, id)?.includes(one.name);
      if (rare && secret) throw new Error(`${id}: ${one.name} is secret`);
      add(
        one.name,
        zod({
          ...one,
          type: find(rules.TYPED, id)?.[one.name] ?? one.type,
          required: false,
          description: (one.required ? "Documented as required. " : "") +
            (one.name in nested
              ? one.description.replace(/ These are the possible values:$/, "")
                .replace(/\.?$/, ".") + fields(one.name)
              : one.description),
        }, secret && one.type !== "boolean"),
        rare ? grouped : args,
      );
      return one.name;
    });

  const op: Operation = { name, verb: doc.verb, path: path.slice(1) };
  if (mounted) op.mount = mounted;
  if (/^GET \/sys\/loggers/.test(id)) op.plain = true;
  // Some pages describe every verb of a path at once, so that what only a write
  // takes shows up for a read. No secret belongs in a URL either.
  const mixed =
    /^(secret\/ldap|auth\/(ldap|kerberos|radius))$/.test(doc.page) ||
    doc.verb === "DELETE" && !/delete-sealed|plugins\/catalog/.test(doc.path);
  const query = take(
    mixed
      ? own(doc.query).filter((one) =>
        lists && /^(after|limit)$/.test(one.name)
      )
      : own(doc.query).filter((one) =>
        !rules.SECRET_ARGUMENT.test(one.name) || /oidc/.test(doc.path)
      ),
  );
  if (query.length) op.query = query;
  const writes = ["POST", "PUT", "PATCH"].includes(doc.verb);
  const whole = find(rules.WHOLE, id);
  const upload = find(rules.UPLOAD, id);
  if (whole) {
    op.whole = "data";
    hidden.push("data");
    add(
      "data",
      `z.record(z.string(), z.unknown()).meta({ sensitive: true }).optional().describe(${
        quote(whole)
      })`,
    );
  } else if (upload) {
    op.upload = "file";
    if (upload.type) op.sends = upload.type;
    add("file", `z.string().describe(${quote(upload.holds)})`);
  } else if (writes && id === "POST /auth/kerberos/login") {
    op.negotiate = "authorization";
    hidden.push("authorization");
    add(
      "authorization",
      'z.string().meta({ sensitive: true }).describe("The SPNEGO token, as it follows Negotiate in the header.")',
    );
  } else if (id === "POST /identity/oidc/provider/:name/userinfo") {
    op.bearer = "access_token";
    hidden.push("access_token");
    add(
      "access_token",
      'z.string().meta({ sensitive: true }).describe("The access token that writeProviderToken gave. It goes in place of the token of the connection.")',
    );
  } else if (writes) {
    op.body = take(own([...doc.body, ...(find(rules.ADDED, id) ?? [])]));
    if (grouped.length) {
      op.grouped = "options";
      add(
        "options",
        `z.object({\n${
          grouped.join("\n")
        }\n}).strict().optional().describe("Less common fields, which go in the body like the others.")`,
      );
    }
    add(
      "extra",
      'z.record(z.string(), z.unknown()).meta({ sensitive: true }).optional().describe("Further fields for the body, such as those of a plugin.")',
    );
  }
  if (doc.listed) op.always = { list: "true" };

  const open = find(rules.OPEN, id);
  const closed = find(rules.CLOSED, id);
  if (open) op.open = open;
  else if (closed) op.closed = closed;
  else if (
    rules.UNSURE.test(id) && doc.answer.length === 0 &&
    !rules.KNOWN_OPEN.test(id)
  ) op.open = [];
  if (id === "GET /:secret-mount-path/data/:path") op.unfold = "data";
  if (hidden.length) op.hidden = hidden;
  if (rules.CONFIRM.some((one) => one.test(id))) {
    op.confirm = find(rules.TARGETS, id) ??
      (path.includes("{which}")
        ? "which"
        : inPath.at(-1) ?? (mounted ? "mount" : ""));
    const when = find(rules.WHEN, id);
    if (when) op.when = when;
    add(
      "confirm",
      `z.string().optional().describe(${
        quote(
          op.confirm === ""
            ? `This cannot be undone: repeat the name of the method, ${name}.`
            : `${
              when ? `With ${when} this` : "This"
            } cannot be undone: repeat ${op.confirm}.`,
        )
      })`,
    );
  }
  const needs = find(rules.NEEDS, id);
  if (needs) op.needs = needs;
  if (rules.ONCE.some((one) => one.test(id))) op.once = true;
  if (
    (doc.unauthenticated || rules.ANONYMOUS.test(id)) &&
    !rules.NOT_ANONYMOUS.test(id)
  ) op.anonymous = true;
  const answers = find(rules.ANSWERS, id);
  if (answers) {
    op.answers = answers;
    op.statuses = query.filter((one) => one.endsWith("code"));
  }
  const page = find(rules.PAGES, id);
  if (page) op.file = page;
  else if (rules.FILES.test(id)) op.file = true;
  if (id === "GET /sys/storage/raft/snapshot") op.snapshot = true;
  if (id === "GET /sys/monitor") {
    op.endless = true;
    add(
      "seconds",
      'z.number().int().min(1).max(3600).default(10).describe("How long to listen.")',
    );
  }
  const reads = ["GET", "HEAD", "ACME"].includes(doc.verb) &&
    !/\/(static-)?creds?\/|\/oidc\/(token|callback)|\/crl\/rotate|\/totp\/code\//
      .test(
        doc.path,
      );
  if (doc.verb === "GET" && !reads && !lists) op.acts = true;
  return {
    op,
    args,
    description:
      (doc.title.startsWith("/") ? "" : `${doc.title.replace(/\.$/, "")}: `) +
      `${doc.verb} ${pathOf(doc)}.` +
      (op.confirm === undefined
        ? ""
        : op.when
        ? ` With ${op.when} it cannot be undone.`
        : " Cannot be undone.") +
      (find(rules.NOTES, id) ?? ""),
    kind: lists ? "list" : reads ? "read" : "action",
  };
}

const fileOf = (type: string) => type.replace(/[/-]/g, "_");

const groups = Map.groupBy(catalogue, typeOf);
const index: Record<string, string> = {};
for (const [typeName, type] of Object.entries(TYPES)) {
  const docs = groups.get(typeName) ?? [];
  const short = docs.map((doc) => nameOf(doc, typeName, false));
  const names = docs.map((doc, at) =>
    short.filter((one) => one === short[at]).length === 1
      ? short[at]
      : nameOf(doc, typeName, true)
  );
  for (const [at, name] of names.entries()) {
    if (names.indexOf(name) !== at) {
      throw new Error(
        `${typeName}: two methods ${name}: ${docs[names.indexOf(name)].path}, ${
          docs[at].path
        }`,
      );
    }
  }
  const methods = docs.map((doc, at) => {
    const { op, args, description, kind } = make(
      doc,
      names[at],
      type,
      typeName,
    );
    index[doc.verb + " " + doc.path] = typeName + "." + names[at];
    return `${names[at]}: {\n description: ${quote(description)},\n kind: ${
      quote(kind)
    } as const,\n arguments: z.object({\n${
      args.join("\n")
    } ...common }),\n execute: run(${JSON.stringify(op)}),\n },`;
  });
  await Deno.writeTextFile(
    root + `extensions/behaviors/${fileOf(typeName)}.ts`,
    `/**
 * \`@mimor/openbao/${typeName}\` works on ${type.summary}.
 *
 * Made by tools/generate.ts from OpenBao's own documentation. Do not edit.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { common, ConnectionArgs, files, resources, run } from "./_lib/operation.ts";

/** Behavior definition of \`@mimor/openbao/${typeName}\`. */
export const behavior = {
 type: "@mimor/openbao/${typeName}",
 version: "${version}",
 globalArguments: ConnectionArgs,
 resources,
 files,
 methods: {
${methods.join("\n")}
 },
};
`,
  );
  await Deno.writeTextFile(
    root + `extensions/behaviors/${fileOf(typeName)}_test.ts`,
    `/**
 * Holds every method of \`@mimor/openbao/${typeName}\` against OpenBao's
 * documentation.
 *
 * Made by tools/generate.ts. Do not edit.
 *
 * @module
 */

import { testMethods } from "./_lib/every_method.ts";
import { behavior } from "./${fileOf(typeName)}.ts";

testMethods("${typeName}", behavior);
`,
  );
}
await Deno.writeTextFile(
  root + "spec/methods.json",
  JSON.stringify(index, null, 1) + "\n",
);
await Deno.mkdir(root + "docs", { recursive: true });
await Deno.writeTextFile(
  root + "docs/methods.md",
  "# Methods\n\nEvery operation in OpenBao's API documentation and the method that runs it. Made\nby tools/generate.ts.\n" +
    Object.keys(TYPES).map((type) =>
      `\n## ${type}\n\n| Method | Operation |\n| --- | --- |\n` +
      Object.entries(index).filter(([, method]) =>
        method.startsWith(type + ".")
      ).map(([id, method]) =>
        `| \`${method.slice(type.length + 1)}\` | \`${
          id.replaceAll("|", "\\|")
        }\` |\n`
      ).join("")
    ).join(""),
);
await Deno.mkdir(root + "extensions/vaults/openbao", { recursive: true });
await Deno.copyFile(
  root + "extensions/behaviors/_lib/client.ts",
  root + "extensions/vaults/openbao/client.ts",
);
console.log(Object.keys(index).length, "methods");
