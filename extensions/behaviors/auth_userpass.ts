/**
 * `@mimor/openbao/auth/userpass` works on the login with a user name and password.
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

/** Behavior definition of `@mimor/openbao/auth/userpass`. */
export const behavior = {
  type: "@mimor/openbao/auth/userpass",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeUsers: {
      description: "Create/Update user: POST /auth/userpass/users/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
        ),
        username: z.string().describe(
          'The username for the user. Accepted characters: alphanumeric plus "_", "-", "." (underscore, hyphen and period); username cannot begin with a hyphen, nor can it begin or end with a period.',
        ),
        bound_cidrs: z.array(z.string()).optional().describe(
          'Use "token_bound_cidrs" instead. If this and "token_bound_cidrs" are both specified, only "token_bound_cidrs" will be used.',
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_max_ttl" instead. If this and "token_max_ttl" are both specified, only "token_max_ttl" will be used.',
        ),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The password for the user. Only required when creating the user.",
        ),
        password_hash: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Pre-hashed bcrypt password for this user. Mutually exclusive with password. @include 'tokenfields.mdx'",
        ),
        policies: z.array(z.string()).optional().describe(
          'Use "token_policies" instead. If this and "token_policies" are both specified, only "token_policies" will be used.',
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
        ttl: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_ttl" instead. If this and "token_ttl" are both specified, only "token_ttl" will be used.',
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
        "mount": "userpass",
        "body": [
          "bound_cidrs",
          "max_ttl",
          "password",
          "password_hash",
          "policies",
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
          "ttl",
        ],
        "open": [],
        "hidden": ["password", "password_hash"],
      }),
    },
    readUsers: {
      description: "Read user: GET /auth/userpass/users/:username.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
        ),
        username: z.string().describe("Username for this user."),
        ...common,
      }),
      execute: run({
        "name": "readUsers",
        "verb": "GET",
        "path": "auth/{mount}/users/{username}",
        "mount": "userpass",
      }),
    },
    deleteUsers: {
      description: "Delete user: DELETE /auth/userpass/users/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
        ),
        username: z.string().describe("The username for the user."),
        ...common,
      }),
      execute: run({
        "name": "deleteUsers",
        "verb": "DELETE",
        "path": "auth/{mount}/users/{username}",
        "mount": "userpass",
        "open": [],
      }),
    },
    writeUsersPassword: {
      description:
        "Update password on user: POST /auth/userpass/users/:username/password.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
        ),
        username: z.string().describe("The username for the user."),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The password for the user.",
        ),
        password_hash: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Pre-hashed bcrypt password for this user. Mutually exclusive with password.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeUsersPassword",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}/password",
        "mount": "userpass",
        "body": ["password", "password_hash"],
        "open": [],
        "hidden": ["password", "password_hash"],
      }),
    },
    writeUsersPolicies: {
      description:
        "Update policies on user: POST /auth/userpass/users/:username/policies.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
        ),
        username: z.string().describe("The username for the user."),
        policies: z.array(z.string()).optional().describe(
          'Use "token_policies" instead. If this and "token_policies" are both specified, only "token_policies" will be used.',
        ),
        token_policies: z.array(z.string()).optional().describe(
          "List of policies to encode onto generated tokens. Depending on the auth method, this list may be supplemented by user/group/other values.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeUsersPolicies",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}/policies",
        "mount": "userpass",
        "body": ["policies", "token_policies"],
        "open": [],
      }),
    },
    listUsers: {
      description: "List users: LIST /auth/userpass/users.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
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
        "mount": "userpass",
        "query": ["after", "limit"],
      }),
    },
    login: {
      description: "Login: POST /auth/userpass/login/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("userpass").describe(
          "Where the userpass login method is mounted.",
        ),
        username: z.string().describe("The username for the user."),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The password for the user.",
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
        "path": "auth/{mount}/login/{username}",
        "mount": "userpass",
        "body": ["password"],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
  },
};
