/**
 * `@mimor/openbao/auth/radius` works on the RADIUS login.
 *
 * Made by tools/generate.ts from OpenBao's own documentation. Do not edit.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  common,
  ConnectionArgs,
  files,
  resources,
  run,
} from "./_lib/operation.ts";

/** Behavior definition of `@mimor/openbao/auth/radius`. */
export const behavior = {
  type: "@mimor/openbao/auth/radius",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
      description: "Configure RADIUS: POST /auth/radius/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        host: z.string().optional().describe(
          "Documented as required. The RADIUS server to connect to. Examples: radius.myorg.com, 127.0.0.1",
        ),
        port: z.number().int().optional().describe(
          "The UDP port where the RADIUS server is listening on. Defaults is 1812.",
        ),
        secret: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The RADIUS shared secret.",
        ),
        unregistered_user_policies: z.string().optional().describe(
          "A comma-separated list of policies to be granted to unregistered users.",
        ),
        dial_timeout: z.union([z.string(), z.number()]).optional().describe(
          "Number of second to wait for a backend connection before timing out. Default is 10.",
        ),
        nas_port: z.number().int().optional().describe(
          "The NAS-Port attribute of the RADIUS request. Defaults is 10. @include 'tokenfields.mdx'",
        ),
        token_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma separated string or JSON list of CIDR blocks. If set, specifies the blocks of IP addresses which are allowed to use the generated token.",
        ),
        token_explicit_max_ttl: z.union([z.string(), z.number()]).optional()
          .describe(
            "If set, tokens created via this role carry an explicit maximum TTL. During renewal, the current maximum TTL values of the role and the mount are not checked for changes, and any updates to these values will have no effect on the token being renewed.",
          ),
        token_max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum lifetime of the generated token",
        ),
        token_no_default_policy: z.boolean().optional().describe(
          "If true, the 'default' policy will not automatically be added to generated tokens",
        ),
        token_num_uses: z.number().int().optional().describe(
          "The maximum number of times a token may be used, a value of zero means unlimited",
        ),
        token_period: z.union([z.string(), z.number()]).optional().describe(
          'If set, tokens created via this role will have no max lifetime; instead, their renewal period will be fixed to this value. This takes an integer number of seconds, or a string duration (e.g. "24h").',
        ),
        token_policies: z.array(z.string()).optional().describe(
          "Comma-separated list of policies",
        ),
        token_strictly_bind_ip: z.boolean().optional().describe(
          "If true, CIDRs for the token will be strictly bound to the source IP address of the login request",
        ),
        token_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The initial ttl of the token to generate",
        ),
        token_type: z.string().optional().describe(
          "The type of token to generate, service or batch",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "radius",
        "body": [
          "host",
          "port",
          "secret",
          "unregistered_user_policies",
          "dial_timeout",
          "nas_port",
          "token_bound_cidrs",
          "token_explicit_max_ttl",
          "token_max_ttl",
          "token_no_default_policy",
          "token_num_uses",
          "token_period",
          "token_policies",
          "token_strictly_bind_ip",
          "token_ttl",
          "token_type",
        ],
        "open": [],
        "hidden": ["secret"],
      }),
    },
    writeUsers: {
      description: "Register user: POST /auth/radius/users/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        username: z.string().describe("Username for this user."),
        policies: z.union([z.string(), z.array(z.string())]).optional()
          .describe(
            "Comma-separated list of policies. If set to empty string, only the default policy will be applicable to the user.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeUsers",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}",
        "mount": "radius",
        "body": ["policies"],
        "open": [],
      }),
    },
    readUsers: {
      description: "Read user: GET /auth/radius/users/:username.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        username: z.string().describe("Username for this user."),
        ...common,
      }),
      execute: run({
        "name": "readUsers",
        "verb": "GET",
        "path": "auth/{mount}/users/{username}",
        "mount": "radius",
      }),
    },
    deleteUsers: {
      description: "Delete user: DELETE /auth/radius/users/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        username: z.string().describe("Username for this user."),
        ...common,
      }),
      execute: run({
        "name": "deleteUsers",
        "verb": "DELETE",
        "path": "auth/{mount}/users/{username}",
        "mount": "radius",
        "open": [],
      }),
    },
    listUsers: {
      description: "List users: LIST /auth/radius/users.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        after: z.string().optional().describe(
          "Optional entry to begin listing after for pagination; not required to exist.",
        ),
        limit: z.number().int().optional().describe(
          "Optional number of entries to return; defaults to all entries.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listUsers",
        "verb": "LIST",
        "path": "auth/{mount}/users",
        "mount": "radius",
        "query": ["after", "limit"],
      }),
    },
    login: {
      description: "Login: POST /auth/radius/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        username: z.string().optional().describe(
          "Documented as required. Username for this user.",
        ),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Password for the authenticating user.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "login",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "radius",
        "body": ["username", "password"],
        "open": [],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
    loginByUsername: {
      description: "Login: POST /auth/radius/login/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("radius").describe(
          "Where the radius login method is mounted.",
        ),
        username: z.string().describe("Username for this user."),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Password for the authenticating user.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "loginByUsername",
        "verb": "POST",
        "path": "auth/{mount}/login/{username}",
        "mount": "radius",
        "body": ["password"],
        "open": [],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
  },
};
