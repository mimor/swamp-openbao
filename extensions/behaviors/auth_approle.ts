/**
 * `@mimor/openbao/auth/approle` works on the AppRole login: roles, role ids and secret ids.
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

/** Behavior definition of `@mimor/openbao/auth/approle`. */
export const behavior = {
  type: "@mimor/openbao/auth/approle",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    listRole: {
      description: "List roles: LIST /auth/approle/role.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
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
        "name": "listRole",
        "verb": "LIST",
        "path": "auth/{mount}/role",
        "mount": "approle",
        "query": ["after", "limit"],
      }),
    },
    writeRole: {
      description: "Create/Update AppRole: POST /auth/approle/role/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes, accepted characters include a-Z, 0-9, space, hyphen, underscore and periods.",
        ),
        bind_secret_id: z.boolean().optional().describe(
          "Require secret_id to be presented when logging in using this AppRole.",
        ),
        bound_cidr_list: z.array(z.string()).optional().describe(
          'Use "secret_id_bound_cidrs" instead.',
        ),
        local_secret_ids: z.boolean().optional().describe(
          "If set, the secret IDs generated using this role will be cluster local. This can only be set during role creation and once set, it can't be reset later. @include 'tokenfields.mdx'",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_period" instead. If this and "token_period" are both specified, only "token_period" will be used.',
        ),
        policies: z.array(z.string()).optional().describe(
          'Use "token_policies" instead. If this and "token_policies" are both specified, only "token_policies" will be used.',
        ),
        role_id: z.string().optional().describe(
          "Identifier of the role. Defaults to a UUID.",
        ),
        secret_id_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma-separated string or list of CIDR blocks; if set, specifies blocks of IP addresses which can perform the login operation.",
        ),
        secret_id_num_uses: z.number().int().optional().describe(
          "Number of times any particular SecretID can be used to fetch a token from this AppRole, after which the SecretID by default will expire. A value of zero will allow unlimited uses. However, this option may be overridden by the request's 'num_uses' field when generating a SecretID.",
        ),
        secret_id_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Duration in either an integer number of seconds (3600) or an integer time unit (60m) after which by default any SecretID expires. A value of zero will allow the SecretID to not expire. However, this option may be overridden by the request's 'ttl' field when generating a SecretID.",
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
        "name": "writeRole",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}",
        "mount": "approle",
        "body": [
          "bind_secret_id",
          "bound_cidr_list",
          "local_secret_ids",
          "period",
          "policies",
          "role_id",
          "secret_id_bound_cidrs",
          "secret_id_num_uses",
          "secret_id_ttl",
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
      }),
    },
    readRole: {
      description: "Read AppRole: GET /auth/approle/role/:role_name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRole",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}",
        "mount": "approle",
      }),
    },
    deleteRole: {
      description:
        "Delete AppRole: DELETE /auth/approle/role/:role_name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat role_name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRole",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}",
        "mount": "approle",
        "open": [],
        "confirm": "role_name",
      }),
    },
    readRoleRoleId: {
      description:
        "Read AppRole role ID: GET /auth/approle/role/:role_name/role-id.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleRoleId",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/role-id",
        "mount": "approle",
      }),
    },
    writeRoleRoleId: {
      description:
        "Update AppRole role ID: POST /auth/approle/role/:role_name/role-id.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        role_id: z.string().optional().describe(
          "Documented as required. Value to be set as RoleID.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleRoleId",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/role-id",
        "mount": "approle",
        "body": ["role_id"],
      }),
    },
    writeRoleSecretId: {
      description:
        "Generate new secret ID: POST /auth/approle/role/:role_name/secret-id.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        cidr_list: z.array(z.string()).optional().describe(
          "Comma separated string or list of CIDR blocks enforcing secret IDs to be used from specific set of IP addresses. If secret_id_bound_cidrs is set on the role, then the list of CIDR blocks listed here should be a subset of the CIDR blocks listed on the role.",
        ),
        metadata: z.string().optional().describe(
          "Metadata to be tied to the SecretID. This should be a JSON-formatted string containing the metadata in key-value pairs. This metadata will be set on tokens issued with this SecretID, and is logged in audit logs _in plaintext_.",
        ),
        num_uses: z.number().int().optional().describe(
          "Number of times this SecretID can be used, after which the SecretID expires. A value of zero will allow unlimited uses. Overrides secret_id_num_uses role option when supplied. May not be higher than role's secret_id_num_uses.",
        ),
        token_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma-separated string or list of CIDR blocks; if set, specifies blocks of IP addresses which can use the auth tokens generated by this SecretID. Overrides any role-set value but must be a subset.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Duration in seconds (3600) or an integer time unit (60m) after which this SecretID expires. A value of zero will allow the SecretID to not expire. Overrides secret_id_ttl role option when supplied. May not be longer than role's secret_id_ttl.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleSecretId",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id",
        "mount": "approle",
        "body": [
          "cidr_list",
          "metadata",
          "num_uses",
          "token_bound_cidrs",
          "ttl",
        ],
        "open": ["secret_id_ttl", "secret_id_num_uses"],
        "once": true,
      }),
    },
    listRoleSecretId: {
      description:
        "List secret ID accessors: LIST /auth/approle/role/:role_name/secret-id.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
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
        "name": "listRoleSecretId",
        "verb": "LIST",
        "path": "auth/{mount}/role/{role_name}/secret-id",
        "mount": "approle",
        "query": ["after", "limit"],
        "closed": ["keys"],
      }),
    },
    roleSecretIdLookup: {
      description:
        "Read AppRole secret ID: POST /auth/approle/role/:role_name/secret-id/lookup.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        secret_id: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Secret ID attached to the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "roleSecretIdLookup",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id/lookup",
        "mount": "approle",
        "body": ["secret_id"],
        "hidden": ["secret_id"],
      }),
    },
    roleSecretIdDestroy: {
      description:
        "Destroy AppRole Secret ID: POST /auth/approle/role/:role_name/secret-id/destroy.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        secret_id: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Secret ID attached to the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "roleSecretIdDestroy",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id/destroy",
        "mount": "approle",
        "body": ["secret_id"],
        "open": [],
        "hidden": ["secret_id"],
      }),
    },
    roleSecretIdAccessorLookup: {
      description:
        "Read AppRole secret ID accessor: POST /auth/approle/role/:role_name/secret-id-accessor/lookup.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        secret_id_accessor: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Documented as required. Secret ID accessor attached to the role.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "roleSecretIdAccessorLookup",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-accessor/lookup",
        "mount": "approle",
        "body": ["secret_id_accessor"],
        "hidden": ["secret_id_accessor"],
      }),
    },
    roleSecretIdAccessorDestroy: {
      description:
        "Destroy AppRole Secret ID Accessor: POST /auth/approle/role/:role_name/secret-id-accessor/destroy.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        secret_id_accessor: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Documented as required. Secret ID accessor attached to the role.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "roleSecretIdAccessorDestroy",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-accessor/destroy",
        "mount": "approle",
        "body": ["secret_id_accessor"],
        "open": [],
        "hidden": ["secret_id_accessor"],
      }),
    },
    writeRoleCustomSecretId: {
      description:
        "Create custom AppRole secret ID: POST /auth/approle/role/:role_name/custom-secret-id.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the AppRole. Must be less than 4096 bytes.",
        ),
        cidr_list: z.array(z.string()).optional().describe(
          "Comma separated string or list of CIDR blocks enforcing secret IDs to be used from specific set of IP addresses. If secret_id_bound_cidrs is set on the role, then the list of CIDR blocks listed here should be a subset of the CIDR blocks listed on the role.",
        ),
        metadata: z.string().optional().describe(
          "Metadata to be tied to the SecretID. This should be a JSON-formatted string containing the metadata in key-value pairs. This metadata will be set on tokens issued with this SecretID, and is logged in audit logs _in plaintext_.",
        ),
        num_uses: z.number().int().optional().describe(
          "Number of times this SecretID can be used, after which the SecretID expires. A value of zero will allow unlimited uses. Overrides secret_id_num_uses role option when supplied. May not be higher than role's secret_id_num_uses.",
        ),
        secret_id: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. SecretID to be attached to the Role.",
        ),
        token_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma-separated string or list of CIDR blocks; if set, specifies blocks of IP addresses which can use the auth tokens generated by this SecretID. Overrides any role-set value but must be a subset.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Duration in seconds (3600) or an integer time unit (60m) after which this SecretID expires. A value of zero will allow the SecretID to not expire. Overrides secret_id_ttl role option when supplied. May not be longer than role's secret_id_ttl.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleCustomSecretId",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/custom-secret-id",
        "mount": "approle",
        "body": [
          "cidr_list",
          "metadata",
          "num_uses",
          "secret_id",
          "token_bound_cidrs",
          "ttl",
        ],
        "open": ["secret_id_ttl", "secret_id_num_uses"],
        "hidden": ["secret_id"],
      }),
    },
    login: {
      description: "Login with AppRole: POST /auth/approle/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_id: z.string().optional().describe(
          "Documented as required. RoleID of the AppRole.",
        ),
        secret_id: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. SecretID belonging to AppRole.",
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
        "mount": "approle",
        "body": ["role_id", "secret_id"],
        "hidden": ["secret_id"],
        "anonymous": true,
      }),
    },
    readRolePolicies: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/policies.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRolePolicies",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/policies",
        "mount": "approle",
      }),
    },
    writeRolePolicies: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/policies.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        policies: z.array(z.string()).optional().describe(
          'Use "token_policies" instead. If this and "token_policies" are both specified, only "token_policies" will be used.',
        ),
        token_policies: z.array(z.string()).optional().describe(
          "Comma-separated list of policies",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRolePolicies",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/policies",
        "mount": "approle",
        "body": ["policies", "token_policies"],
        "open": [],
      }),
    },
    deleteRolePolicies: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/policies.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRolePolicies",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/policies",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleSecretIdNumUses: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/secret-id-num-uses.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleSecretIdNumUses",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/secret-id-num-uses",
        "mount": "approle",
      }),
    },
    writeRoleSecretIdNumUses: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/secret-id-num-uses.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        secret_id_num_uses: z.number().int().optional().describe(
          "Number of times a SecretID can access the role, after which the SecretID will expire.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleSecretIdNumUses",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-num-uses",
        "mount": "approle",
        "body": ["secret_id_num_uses"],
        "open": [],
      }),
    },
    deleteRoleSecretIdNumUses: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/secret-id-num-uses.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleSecretIdNumUses",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/secret-id-num-uses",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleSecretIdTtl: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/secret-id-ttl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleSecretIdTtl",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/secret-id-ttl",
        "mount": "approle",
      }),
    },
    writeRoleSecretIdTtl: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/secret-id-ttl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        secret_id_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Duration in seconds after which the issued SecretID should expire. Defaults to 0, meaning no expiration.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleSecretIdTtl",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-ttl",
        "mount": "approle",
        "body": ["secret_id_ttl"],
        "open": [],
      }),
    },
    deleteRoleSecretIdTtl: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/secret-id-ttl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleSecretIdTtl",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/secret-id-ttl",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleTokenTtl: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/token-ttl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleTokenTtl",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/token-ttl",
        "mount": "approle",
      }),
    },
    writeRoleTokenTtl: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/token-ttl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        token_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The initial ttl of the token to generate",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleTokenTtl",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/token-ttl",
        "mount": "approle",
        "body": ["token_ttl"],
        "open": [],
      }),
    },
    deleteRoleTokenTtl: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/token-ttl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleTokenTtl",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/token-ttl",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleTokenMaxTtl: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/token-max-ttl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleTokenMaxTtl",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/token-max-ttl",
        "mount": "approle",
      }),
    },
    writeRoleTokenMaxTtl: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/token-max-ttl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        token_max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum lifetime of the generated token",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleTokenMaxTtl",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/token-max-ttl",
        "mount": "approle",
        "body": ["token_max_ttl"],
        "open": [],
      }),
    },
    deleteRoleTokenMaxTtl: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/token-max-ttl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleTokenMaxTtl",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/token-max-ttl",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleBindSecretId: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/bind-secret-id/.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleBindSecretId",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/bind-secret-id/",
        "mount": "approle",
      }),
    },
    writeRoleBindSecretId: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/bind-secret-id/. Documented, but OpenBao 2.7.4 refuses it: use writeRole.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        bind_secret_id: z.boolean().optional().describe(
          "Impose secret_id to be presented when logging in using this role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleBindSecretId",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/bind-secret-id/",
        "mount": "approle",
        "body": ["bind_secret_id"],
        "open": [],
      }),
    },
    deleteRoleBindSecretId: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/bind-secret-id/.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleBindSecretId",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/bind-secret-id/",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleSecretIdBoundCidrs: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/secret-id-bound-cidrs.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleSecretIdBoundCidrs",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/secret-id-bound-cidrs",
        "mount": "approle",
      }),
    },
    writeRoleSecretIdBoundCidrs: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/secret-id-bound-cidrs.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        secret_id_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma separated string or list of CIDR blocks. If set, specifies the blocks of IP addresses which can perform the login operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleSecretIdBoundCidrs",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-bound-cidrs",
        "mount": "approle",
        "body": ["secret_id_bound_cidrs"],
        "open": [],
      }),
    },
    deleteRoleSecretIdBoundCidrs: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/secret-id-bound-cidrs.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleSecretIdBoundCidrs",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/secret-id-bound-cidrs",
        "mount": "approle",
        "open": [],
      }),
    },
    readRoleTokenBoundCidrs: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/token-bound-cidrs.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoleTokenBoundCidrs",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/token-bound-cidrs",
        "mount": "approle",
      }),
    },
    writeRoleTokenBoundCidrs: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/token-bound-cidrs.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        token_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma separated string or JSON list of CIDR blocks. If set, specifies the blocks of IP addresses which are allowed to use the generated token.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRoleTokenBoundCidrs",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/token-bound-cidrs",
        "mount": "approle",
        "body": ["token_bound_cidrs"],
        "open": [],
      }),
    },
    deleteRoleTokenBoundCidrs: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/token-bound-cidrs.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoleTokenBoundCidrs",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/token-bound-cidrs",
        "mount": "approle",
        "open": [],
      }),
    },
    readRolePeriod: {
      description:
        "Read, update, or delete AppRole properties: GET /auth/approle/role/:role_name/period.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRolePeriod",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/period",
        "mount": "approle",
      }),
    },
    writeRolePeriod: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/period.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_period" instead. If this and "token_period" are both specified, only "token_period" will be used.',
        ),
        token_period: z.union([z.string(), z.number()]).optional().describe(
          'If set, tokens created via this role will have no max lifetime; instead, their renewal period will be fixed to this value. This takes an integer number of seconds, or a string duration (e.g. "24h").',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRolePeriod",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/period",
        "mount": "approle",
        "body": ["period", "token_period"],
        "open": [],
      }),
    },
    deleteRolePeriod: {
      description:
        "Read, update, or delete AppRole properties: DELETE /auth/approle/role/:role_name/period.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        role_name: z.string().describe(
          "Name of the role. Must be less than 4096 bytes.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRolePeriod",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/period",
        "mount": "approle",
        "open": [],
      }),
    },
    writeTidySecretId: {
      description: "Tidy tokens: POST /auth/approle/tidy/secret-id.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("approle").describe(
          "Where the approle login method is mounted.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeTidySecretId",
        "verb": "POST",
        "path": "auth/{mount}/tidy/secret-id",
        "mount": "approle",
        "body": [],
      }),
    },
  },
};
