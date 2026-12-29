/**
 * `@mimor/openbao/auth` works on login methods and tokens: token, approle, cert, jwt and OIDC, kerberos, kubernetes, ldap, radius and userpass.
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

/** Behavior definition of `@mimor/openbao/auth`. */
export const behavior = {
  type: "@mimor/openbao/auth",
  version: "2026.12.28.8",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    listApproleRole: {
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
        "name": "listApproleRole",
        "verb": "LIST",
        "path": "auth/{mount}/role",
        "mount": "approle",
        "query": ["after", "limit"],
      }),
    },
    writeApproleRole: {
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
        "name": "writeApproleRole",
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
    readApproleRole: {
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
        "name": "readApproleRole",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}",
        "mount": "approle",
      }),
    },
    deleteApproleRole: {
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
        "name": "deleteApproleRole",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}",
        "mount": "approle",
        "open": [],
        "confirm": "role_name",
      }),
    },
    readApproleRoleRoleId: {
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
        "name": "readApproleRoleRoleId",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/role-id",
        "mount": "approle",
      }),
    },
    writeApproleRoleRoleId: {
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
        "name": "writeApproleRoleRoleId",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/role-id",
        "mount": "approle",
        "body": ["role_id"],
      }),
    },
    writeApproleRoleSecretId: {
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
        "name": "writeApproleRoleSecretId",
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
    listApproleRoleSecretId: {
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
        "name": "listApproleRoleSecretId",
        "verb": "LIST",
        "path": "auth/{mount}/role/{role_name}/secret-id",
        "mount": "approle",
        "query": ["after", "limit"],
        "closed": ["keys"],
      }),
    },
    approleRoleSecretIdLookup: {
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
        "name": "approleRoleSecretIdLookup",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id/lookup",
        "mount": "approle",
        "body": ["secret_id"],
        "hidden": ["secret_id"],
      }),
    },
    approleRoleSecretIdDestroy: {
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
        "name": "approleRoleSecretIdDestroy",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id/destroy",
        "mount": "approle",
        "body": ["secret_id"],
        "open": [],
        "hidden": ["secret_id"],
      }),
    },
    approleRoleSecretIdAccessorLookup: {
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
        "name": "approleRoleSecretIdAccessorLookup",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-accessor/lookup",
        "mount": "approle",
        "body": ["secret_id_accessor"],
        "hidden": ["secret_id_accessor"],
      }),
    },
    approleRoleSecretIdAccessorDestroy: {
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
        "name": "approleRoleSecretIdAccessorDestroy",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-accessor/destroy",
        "mount": "approle",
        "body": ["secret_id_accessor"],
        "open": [],
        "hidden": ["secret_id_accessor"],
      }),
    },
    writeApproleRoleCustomSecretId: {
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
        "name": "writeApproleRoleCustomSecretId",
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
    approleLogin: {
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
        "name": "approleLogin",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "approle",
        "body": ["role_id", "secret_id"],
        "hidden": ["secret_id"],
        "anonymous": true,
      }),
    },
    readApproleRolePolicies: {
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
        "name": "readApproleRolePolicies",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/policies",
        "mount": "approle",
      }),
    },
    writeApproleRolePolicies: {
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
        "name": "writeApproleRolePolicies",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/policies",
        "mount": "approle",
        "body": ["policies", "token_policies"],
        "open": [],
      }),
    },
    deleteApproleRolePolicies: {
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
        "name": "deleteApproleRolePolicies",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/policies",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleSecretIdNumUses: {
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
        "name": "readApproleRoleSecretIdNumUses",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/secret-id-num-uses",
        "mount": "approle",
      }),
    },
    writeApproleRoleSecretIdNumUses: {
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
        "name": "writeApproleRoleSecretIdNumUses",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-num-uses",
        "mount": "approle",
        "body": ["secret_id_num_uses"],
        "open": [],
      }),
    },
    deleteApproleRoleSecretIdNumUses: {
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
        "name": "deleteApproleRoleSecretIdNumUses",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/secret-id-num-uses",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleSecretIdTtl: {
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
        "name": "readApproleRoleSecretIdTtl",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/secret-id-ttl",
        "mount": "approle",
      }),
    },
    writeApproleRoleSecretIdTtl: {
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
        "name": "writeApproleRoleSecretIdTtl",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-ttl",
        "mount": "approle",
        "body": ["secret_id_ttl"],
        "open": [],
      }),
    },
    deleteApproleRoleSecretIdTtl: {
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
        "name": "deleteApproleRoleSecretIdTtl",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/secret-id-ttl",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleTokenTtl: {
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
        "name": "readApproleRoleTokenTtl",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/token-ttl",
        "mount": "approle",
      }),
    },
    writeApproleRoleTokenTtl: {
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
        "name": "writeApproleRoleTokenTtl",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/token-ttl",
        "mount": "approle",
        "body": ["token_ttl"],
        "open": [],
      }),
    },
    deleteApproleRoleTokenTtl: {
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
        "name": "deleteApproleRoleTokenTtl",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/token-ttl",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleTokenMaxTtl: {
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
        "name": "readApproleRoleTokenMaxTtl",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/token-max-ttl",
        "mount": "approle",
      }),
    },
    writeApproleRoleTokenMaxTtl: {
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
        "name": "writeApproleRoleTokenMaxTtl",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/token-max-ttl",
        "mount": "approle",
        "body": ["token_max_ttl"],
        "open": [],
      }),
    },
    deleteApproleRoleTokenMaxTtl: {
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
        "name": "deleteApproleRoleTokenMaxTtl",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/token-max-ttl",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleBindSecretId: {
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
        "name": "readApproleRoleBindSecretId",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/bind-secret-id/",
        "mount": "approle",
      }),
    },
    writeApproleRoleBindSecretId: {
      description:
        "Read, update, or delete AppRole properties: POST /auth/approle/role/:role_name/bind-secret-id/. Documented, but OpenBao 2.7.4 refuses it: use writeApproleRole.",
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
        "name": "writeApproleRoleBindSecretId",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/bind-secret-id/",
        "mount": "approle",
        "body": ["bind_secret_id"],
        "open": [],
      }),
    },
    deleteApproleRoleBindSecretId: {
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
        "name": "deleteApproleRoleBindSecretId",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/bind-secret-id/",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleSecretIdBoundCidrs: {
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
        "name": "readApproleRoleSecretIdBoundCidrs",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/secret-id-bound-cidrs",
        "mount": "approle",
      }),
    },
    writeApproleRoleSecretIdBoundCidrs: {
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
        "name": "writeApproleRoleSecretIdBoundCidrs",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/secret-id-bound-cidrs",
        "mount": "approle",
        "body": ["secret_id_bound_cidrs"],
        "open": [],
      }),
    },
    deleteApproleRoleSecretIdBoundCidrs: {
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
        "name": "deleteApproleRoleSecretIdBoundCidrs",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/secret-id-bound-cidrs",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRoleTokenBoundCidrs: {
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
        "name": "readApproleRoleTokenBoundCidrs",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/token-bound-cidrs",
        "mount": "approle",
      }),
    },
    writeApproleRoleTokenBoundCidrs: {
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
        "name": "writeApproleRoleTokenBoundCidrs",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/token-bound-cidrs",
        "mount": "approle",
        "body": ["token_bound_cidrs"],
        "open": [],
      }),
    },
    deleteApproleRoleTokenBoundCidrs: {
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
        "name": "deleteApproleRoleTokenBoundCidrs",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/token-bound-cidrs",
        "mount": "approle",
        "open": [],
      }),
    },
    readApproleRolePeriod: {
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
        "name": "readApproleRolePeriod",
        "verb": "GET",
        "path": "auth/{mount}/role/{role_name}/period",
        "mount": "approle",
      }),
    },
    writeApproleRolePeriod: {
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
        "name": "writeApproleRolePeriod",
        "verb": "POST",
        "path": "auth/{mount}/role/{role_name}/period",
        "mount": "approle",
        "body": ["period", "token_period"],
        "open": [],
      }),
    },
    deleteApproleRolePeriod: {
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
        "name": "deleteApproleRolePeriod",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role_name}/period",
        "mount": "approle",
        "open": [],
      }),
    },
    writeApproleTidySecretId: {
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
        "name": "writeApproleTidySecretId",
        "verb": "POST",
        "path": "auth/{mount}/tidy/secret-id",
        "mount": "approle",
        "body": [],
      }),
    },
    writeCertCerts: {
      description: "Create CA certificate role: POST /auth/cert/certs/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the certificate role."),
        allowed_common_names: z.array(z.string()).optional().describe(
          "Constrain the Common Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one Name matching at least one pattern. If not set, defaults to allowing all names.",
        ),
        allowed_dns_sans: z.array(z.string()).optional().describe(
          "Constrain the Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one DNS matching at least one pattern. If not set, defaults to allowing all dns.",
        ),
        allowed_email_sans: z.array(z.string()).optional().describe(
          "Constrain the Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one Email matching at least one pattern. If not set, defaults to allowing all emails.",
        ),
        allowed_metadata_extensions: z.array(z.string()).optional().describe(
          "A comma separated string or array of oid extensions. Upon successful authentication, these extensions will be added as metadata if they are present in the certificate.",
        ),
        allowed_names: z.array(z.string()).optional().describe(
          "DEPRECATED: Please use the individual allowed_X_sans parameters instead. Constrain the Common and Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one Name matching at least one pattern.",
        ),
        allowed_organizational_units: z.array(z.string()).optional().describe(
          "Constrain the Organizational Units (OU) in the client certificate with a globbed pattern. Value is a comma-separated list of OU patterns. Authentication requires at least one OU matching at least one pattern. If not set, defaults to allowing all OUs.",
        ),
        allowed_uri_sans: z.array(z.string()).optional().describe(
          "Constrain the Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of URI patterns. Authentication requires at least one URI matching at least one pattern. If not set, defaults to allowing all URIs.",
        ),
        bound_cidrs: z.array(z.string()).optional().describe(
          'Use "token_bound_cidrs" instead. If this and "token_bound_cidrs" are both specified, only "token_bound_cidrs" will be used.',
        ),
        certificate: z.string().optional().describe(
          "Documented as required. The PEM-format CA certificate.",
        ),
        display_name: z.string().optional().describe(
          "The display_name to set on tokens issued when authenticating against this CA certificate. If not set, defaults to the name of the role. @include 'tokenfields.mdx'",
        ),
        lease: z.number().int().optional().describe(
          'Use "token_ttl" instead. If this and "token_ttl" are both specified, only "token_ttl" will be used.',
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_max_ttl" instead. If this and "token_max_ttl" are both specified, only "token_max_ttl" will be used.',
        ),
        ocsp_ca_certificates: z.string().optional().describe(
          "Any additional CA certificates needed to verify OCSP responses. Provided as base64 encoded PEM data.",
        ),
        ocsp_enabled: z.boolean().optional().describe(
          "If enabled, validate certificates' revocation status using OCSP.",
        ),
        ocsp_fail_open: z.boolean().optional().describe(
          "If true and an OCSP response cannot be fetched or is of an unknown status, the login will proceed as if the certificate has not been revoked.",
        ),
        ocsp_query_all_servers: z.boolean().optional().describe(
          "If set to true, rather than accepting the first successful OCSP response, query all servers and consider the certificate valid only if all servers agree.",
        ),
        ocsp_servers_override: z.array(z.string()).optional().describe(
          "A comma-separated list of OCSP server addresses. If unset, the OCSP server is determined from the AuthorityInformationAccess extension on the certificate being inspected.",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_period" instead. If this and "token_period" are both specified, only "token_period" will be used.',
        ),
        policies: z.array(z.string()).optional().describe(
          'Use "token_policies" instead. If this and "token_policies" are both specified, only "token_policies" will be used.',
        ),
        required_extensions: z.array(z.string()).optional().describe(
          "Require specific Custom Extension OIDs to exist and match the pattern. Value is a comma separated string or array of oid:value. Expects the extension value to be some type of ASN1 encoded string. All conditions _must_ be met. Supports globbing on value.",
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
        "name": "writeCertCerts",
        "verb": "POST",
        "path": "auth/{mount}/certs/{name}",
        "mount": "cert",
        "body": [
          "allowed_common_names",
          "allowed_dns_sans",
          "allowed_email_sans",
          "allowed_metadata_extensions",
          "allowed_names",
          "allowed_organizational_units",
          "allowed_uri_sans",
          "bound_cidrs",
          "certificate",
          "display_name",
          "lease",
          "max_ttl",
          "ocsp_ca_certificates",
          "ocsp_enabled",
          "ocsp_fail_open",
          "ocsp_query_all_servers",
          "ocsp_servers_override",
          "period",
          "policies",
          "required_extensions",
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
      }),
    },
    readCertCerts: {
      description: "Read CA certificate role: GET /auth/cert/certs/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the certificate role."),
        ...common,
      }),
      execute: run({
        "name": "readCertCerts",
        "verb": "GET",
        "path": "auth/{mount}/certs/{name}",
        "mount": "cert",
      }),
    },
    listCertCerts: {
      description: "List certificate roles: LIST /auth/cert/certs.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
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
        "name": "listCertCerts",
        "verb": "LIST",
        "path": "auth/{mount}/certs",
        "mount": "cert",
        "query": ["after", "limit"],
      }),
    },
    deleteCertCerts: {
      description: "Delete certificate role: DELETE /auth/cert/certs/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the certificate role."),
        ...common,
      }),
      execute: run({
        "name": "deleteCertCerts",
        "verb": "DELETE",
        "path": "auth/{mount}/certs/{name}",
        "mount": "cert",
        "open": [],
      }),
    },
    listCertCrls: {
      description: "List CRLs: LIST /auth/cert/crls.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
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
        "name": "listCertCrls",
        "verb": "LIST",
        "path": "auth/{mount}/crls",
        "mount": "cert",
        "query": ["after", "limit"],
      }),
    },
    writeCertCrls: {
      description: "Create CRL: POST /auth/cert/crls/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the CRL."),
        crl: z.string().optional().describe("The PEM format CRL."),
        url: z.string().optional().describe(
          "The URL of a CRL distribution point. Note: Either 'crl' or 'url' parameters must be provided, if both are provided, 'crl' is used.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCertCrls",
        "verb": "POST",
        "path": "auth/{mount}/crls/{name}",
        "mount": "cert",
        "body": ["crl", "url"],
        "open": [],
      }),
    },
    readCertCrls: {
      description: "Read CRL: GET /auth/cert/crls/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the CRL."),
        ...common,
      }),
      execute: run({
        "name": "readCertCrls",
        "verb": "GET",
        "path": "auth/{mount}/crls/{name}",
        "mount": "cert",
      }),
    },
    deleteCertCrls: {
      description: "Delete CRL: DELETE /auth/cert/crls/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the CRL."),
        ...common,
      }),
      execute: run({
        "name": "deleteCertCrls",
        "verb": "DELETE",
        "path": "auth/{mount}/crls/{name}",
        "mount": "cert",
        "open": [],
      }),
    },
    writeCertConfig: {
      description: "Configure TLS certificate method: POST /auth/cert/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        disable_binding: z.boolean().optional().describe(
          "If set, during renewal, skips the matching of presented client identity with the client identity used during login.",
        ),
        enable_identity_alias_metadata: z.boolean().optional().describe(
          "If set, metadata of the certificate including the metadata corresponding to allowed_metadata_extensions will be stored in the alias",
        ),
        ocsp_cache_size: z.number().int().optional().describe(
          "The size of the OCSP response LRU cache. Note that this cache is used for all configured certificates.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCertConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "cert",
        "body": [
          "disable_binding",
          "enable_identity_alias_metadata",
          "ocsp_cache_size",
        ],
        "open": [],
      }),
    },
    certLogin: {
      description: "Login with TLS certificate method: POST /auth/cert/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().optional().describe(
          "Authenticate against only the named certificate role, returning its policy list if successful. If not set, defaults to trying all certificate roles and returning any one that matches.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "certLogin",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "cert",
        "body": ["name"],
        "anonymous": true,
      }),
    },
    writeJwtConfig: {
      description:
        "Configure: POST /auth/jwt/config. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        bound_issuer: z.string().optional().describe(
          "The value against which to match the iss claim in a JWT.",
        ),
        default_role: z.string().optional().describe(
          "The default role to use if none is provided during login.",
        ),
        jwks_ca_pem: z.string().optional().describe(
          "The contents of a CA certificate or chain of certificates, in PEM format, to use to validate connections to the JWKS URL. If not set, system certificates are used.",
        ),
        jwks_url: z.string().optional().describe(
          'JWKS URL to use to authenticate signatures. Cannot be used with "oidc_discovery_url" or "jwt_validation_pubkeys".',
        ),
        jwt_supported_algs: z.array(z.string()).optional().describe(
          "A list of supported signing algorithms. Defaults to [RS256] for OIDC roles. Defaults to all available algorithms for JWT roles.",
        ),
        jwt_validation_pubkeys: z.array(z.string()).optional().describe(
          'A list of PEM-encoded public keys to use to authenticate signatures locally. Cannot be used with "jwks_url" or "oidc_discovery_url".',
        ),
        namespace_in_state: z.boolean().optional().describe(
          "Pass namespace in the OIDC state parameter instead of as a separate query parameter. With this setting, the allowed redirect URL(s) in OpenBao and on the provider side should not contain a namespace query parameter.",
        ),
        oidc_client_id: z.string().optional().describe(
          "The OAuth Client ID from the provider for OIDC roles.",
        ),
        oidc_client_secret: z.string().meta({ sensitive: true }).optional()
          .describe(
            "The OAuth Client Secret from the provider for OIDC roles.",
          ),
        oidc_discovery_ca_pem: z.string().optional().describe(
          "The contents of a CA certificate or chain of certificates, in PEM format, to use to validate connections to the OIDC Discovery URL. If not set, system certificates are used.",
        ),
        oidc_discovery_url: z.string().optional().describe(
          'The base URL of the OIDC Discovery URL without ".well-known/openid-configuration" component. Cannot be used with "jwks_url" or "jwt_validation_pubkeys".',
        ),
        oidc_response_mode: z.string().optional().describe(
          '<a name="oidc_response_mode"></a> - The response mode to be used in the OAuth2 request. Allowed values are "query" and "form_post". Defaults to "query".',
        ),
        oidc_response_types: z.array(z.string()).optional().describe(
          'The response types to request. Allowed values are "code" and "id_token". Defaults to "code". Note: "id_token" may only be used if "oidc_response_mode" is set to "form_post".',
        ),
        override_allowed_server_names: z.array(z.string()).optional().describe(
          "A list of hostnames to accept when performing TLS validation, which applies both to OIDC and JWKS. This overrides default checks that expect the TLS subject to match the hostname specified in the connection URL.",
        ),
        provider_config: z.record(z.string(), z.unknown()).meta({
          sensitive: true,
        }).optional().describe(
          "Configuration options for provider-specific handling. Providers with specific handling include: Azure, Google, SecureAuth, IBM ISAM. The options are described in each provider's section in OIDC Provider Setup.",
        ),
        skip_jwks_validation: z.boolean().optional().describe(
          "When true and oidc_discovery_url or jwks_url are specified, if the connection fails to load, a warning will be issued and status can be checked later by reading the config endpoint. When false, configuration save will fail if issuer validation cannot complete successfully.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeJwtConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "jwt",
        "body": [
          "bound_issuer",
          "default_role",
          "jwks_ca_pem",
          "jwks_url",
          "jwt_supported_algs",
          "jwt_validation_pubkeys",
          "namespace_in_state",
          "oidc_client_id",
          "oidc_client_secret",
          "oidc_discovery_ca_pem",
          "oidc_discovery_url",
          "oidc_response_mode",
          "oidc_response_types",
          "override_allowed_server_names",
          "provider_config",
          "skip_jwks_validation",
        ],
        "open": [],
        "hidden": ["oidc_client_secret", "provider_config"],
      }),
    },
    readJwtConfig: {
      description: "Read config: GET /auth/jwt/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readJwtConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "jwt",
      }),
    },
    writeJwtRole: {
      description:
        "Create/Update role: POST /auth/jwt/role/:name. On a role that exists, role_type, bound_claims_type, callback_mode and oidc_disable_confirmation go back to their default when they are left out.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe("Name of the role."),
        bound_audiences: z.array(z.string()).optional().describe(
          'List of aud claims to match against. Any match is sufficient. For "jwt" roles, at least one of bound_audiences, bound_subject, bound_claims or token_bound_cidrs is required. Optional for "oidc" roles.',
        ),
        clock_skew_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to all claims to account for clock skew, in seconds. Defaults to 60 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        expiration_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to expiration (exp) claims to account for clock skew, in seconds. Defaults to 150 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        not_before_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to not before (nbf) claims to account for clock skew, in seconds. Defaults to 150 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        role_type: z.string().optional().describe(
          'Type of role, either "oidc" (default) or "jwt".',
        ),
        user_claim: z.string().optional().describe(
          'Documented as required. <a name="user_claim"></a> - The claim to use to uniquely identify the user; this will be used as the name for the Identity entity alias created due to a successful login. The claim value must be a string.',
        ),
        user_claim_json_pointer: z.boolean().optional().describe(
          "Specifies if the user_claim value uses JSON pointer syntax for referencing claims. By default, the user_claim value will not use JSON pointer.",
        ),
        bound_subject: z.string().optional().describe(
          "If set, requires that the sub claim matches this value.",
        ),
        bound_claims: z.record(z.string(), z.unknown()).optional().describe(
          "If set, a map of claims (keys) to match against respective claim values (values). The expected value may be a single string or a list of strings. The interpretation of the bound claim values is configured with bound_claims_type. Keys support JSON pointer syntax for referencing claims.",
        ),
        bound_claims_type: z.string().optional().describe(
          '<a name="bound_claims_type"></a> - Configures the interpretation of the bound_claims values. If "string" (the default), the values will treated as string literals and must match exactly. If set to "glob", the values will be interpreted as globs, with * matching any number of characters.',
        ),
        groups_claim: z.string().optional().describe(
          '<a name="groups_claim"></a> - The claim to use to uniquely identify the set of groups to which the user belongs; this will be used as the names for the Identity group aliases created due to a successful login. The claim value must be a list of strings.',
        ),
        claim_mappings: z.record(z.string(), z.unknown()).optional().describe(
          '<a name="claim_mappings"></a> - If set, a map of claims (keys) to be copied to specified metadata fields (values). Keys support JSON pointer syntax for referencing claims but may also be direct claim key names. See claim mapping documentation for more information.',
        ),
        oauth2_metadata: z.array(z.string()).optional().describe(
          "If set, a list of token types that come from the OIDC provider to return in metadata. The types can be any of access_token, id_token, or refresh_token, and when present the values are returned in corresponding metadata fields with oauth2_ prefixes as names.",
        ),
        oidc_scopes: z.array(z.string()).optional().describe(
          'If set, a list of OIDC scopes to be used with an OIDC role. The standard scope "openid" is automatically included and need not be specified.',
        ),
        allowed_redirect_uris: z.array(z.string()).optional().describe(
          "Documented as required. The list of allowed values for redirect_uri during OIDC logins.",
        ),
        callback_mode: z.string().optional().describe(
          'The callback mode from the OIDC provider, either "client" (the default) to call back to the client, "direct" to call back to the OpenBao server, or "device" for device flow which has no callback.',
        ),
        poll_interval: z.union([z.string(), z.number()]).optional().describe(
          "Poll interval in seconds for device and direct callback modes, default value from Authorization Server for device flow, or '5'.",
        ),
        oidc_disable_confirmation: z.boolean().optional().describe(
          "If set to true, disables the interactive confirmation page that Openbao displays during direct callback mode before processing the authorization code. This confirmation step is a security measure against token-hijacking attacks (see RFC 8628 5.4) and is enabled by default.",
        ),
        verbose_oidc_logging: z.boolean().optional().describe(
          '<a name="verbose_oidc_logging"></a> - Log received OIDC tokens and claims when debug-level logging is active. Not recommended in production since sensitive information may be present in OIDC responses.',
        ),
        max_age: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the allowable elapsed time in seconds since the last time the user was actively authenticated with the OIDC provider. If set, the max_age request parameter will be included in the authentication request. See AuthRequest for additional details.",
        ),
        token_policies_template_claims: z.boolean().optional().describe(
          "When enabled, allows entries in token_policies to contain templates which are computed with all claims on the underlying JWT or OIDC ID token. This uses sdk/helper/template which is based on text/template for templating.",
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
        "name": "writeJwtRole",
        "verb": "POST",
        "path": "auth/{mount}/role/{name}",
        "mount": "jwt",
        "body": [
          "bound_audiences",
          "clock_skew_leeway",
          "expiration_leeway",
          "not_before_leeway",
          "role_type",
          "user_claim",
          "user_claim_json_pointer",
          "bound_subject",
          "bound_claims",
          "bound_claims_type",
          "groups_claim",
          "claim_mappings",
          "oauth2_metadata",
          "oidc_scopes",
          "allowed_redirect_uris",
          "callback_mode",
          "poll_interval",
          "oidc_disable_confirmation",
          "verbose_oidc_logging",
          "max_age",
          "token_policies_template_claims",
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
    readJwtRole: {
      description: "Read role: GET /auth/jwt/role/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "readJwtRole",
        "verb": "GET",
        "path": "auth/{mount}/role/{name}",
        "mount": "jwt",
      }),
    },
    listJwtRole: {
      description: "List roles: LIST /auth/jwt/role.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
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
        "name": "listJwtRole",
        "verb": "LIST",
        "path": "auth/{mount}/role",
        "mount": "jwt",
        "query": ["after", "limit"],
      }),
    },
    deleteJwtRole: {
      description: "Delete role: DELETE /auth/jwt/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "deleteJwtRole",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{name}",
        "mount": "jwt",
        "open": [],
      }),
    },
    writeJwtOidcAuthUrl: {
      description:
        "OIDC authorization URL request: POST /auth/jwt/oidc/auth_url.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        client_nonce: z.string().meta({ sensitive: true }).optional().describe(
          "Optional client-provided nonce that must match the client_nonce value provided during a subsequent request to the callback API.",
        ),
        redirect_uri: z.string().optional().describe(
          'Documented as required. Path to the callback to complete the login. This will be of the form, "https&#x3A;//.../oidc/callback" where the leading portion is dependent on your OpenBao server location, port, and the mount of the JWT plugin. This must be configured with OpenBao and the provider.',
        ),
        role: z.string().optional().describe(
          "Name of the role against which the login is being attempted. Defaults to configured default_role if not provided.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeJwtOidcAuthUrl",
        "verb": "POST",
        "path": "auth/{mount}/oidc/auth_url",
        "mount": "jwt",
        "body": ["client_nonce", "redirect_uri", "role"],
        "hidden": ["client_nonce"],
        "needs": {
          "field": "auth_url",
          "why":
            "OpenBao gives the reason only in its own log. Mostly the role does not allow this redirect_uri",
        },
        "anonymous": true,
      }),
    },
    readJwtOidcCallback: {
      description: "OIDC callback: GET /auth/jwt/oidc/callback.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        client_nonce: z.string().meta({ sensitive: true }).optional().describe(
          "Optional client-provided nonce that must match the client_nonce value provided during the prior request to the auth_url API.",
        ),
        code: z.string().meta({ sensitive: true }).optional().describe(
          "Provider-generated authorization code that OpenBao will exchange for an ID token. Required if no id_token given.",
        ),
        confirmation: z.string().optional().describe("The confirmation."),
        error: z.string().optional().describe(
          "Error code from the OIDC provider per OpenID Connect Core 1.0 spec. If present, indicates the authorization failed. Known RFC 6749 error codes are returned to the requester; unrecognized codes result in a static failure message. The raw value is always logged server-side.",
        ),
        error_description: z.string().optional().describe(
          "Human-readable error description from OIDC provider. Logged server-side only.",
        ),
        error_uri: z.string().optional().describe(
          "URI of a human-readable error page from the OIDC provider. Logged server-side only.",
        ),
        state: z.string().optional().describe(
          "Documented as required. Opaque state ID that is part of the Authorization URL and will be included in the the redirect following successful authentication on the provider.",
        ),
        id_token: z.string().meta({ sensitive: true }).optional().describe(
          "If present instead of an authorization code, will be used directly instead of exchanging the code to get it. Required if no code given.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readJwtOidcCallback",
        "verb": "GET",
        "path": "auth/{mount}/oidc/callback",
        "mount": "jwt",
        "query": [
          "client_nonce",
          "code",
          "confirmation",
          "error",
          "error_description",
          "error_uri",
          "state",
          "id_token",
        ],
        "hidden": ["client_nonce", "code", "id_token"],
        "anonymous": true,
        "file": "text/html",
        "acts": true,
      }),
    },
    readJwtOidcPoll: {
      description: "OIDC poll: POST /auth/jwt/oidc/poll.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        state: z.string().optional().describe(
          "Documented as required. Opaque state ID that was part of the Authorization URL and must match the state returned from the OIDC provider.",
        ),
        client_nonce: z.string().meta({ sensitive: true }).optional().describe(
          "Optional client-provided nonce that must match the client_nonce value provided during the prior request to the auth_url API.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "readJwtOidcPoll",
        "verb": "POST",
        "path": "auth/{mount}/oidc/poll",
        "mount": "jwt",
        "body": ["state", "client_nonce"],
        "hidden": ["client_nonce"],
        "anonymous": true,
      }),
    },
    jwtLogin: {
      description: "JWT login: POST /auth/jwt/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        jwt: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Signed JSON Web Token (JWT).",
        ),
        role: z.string().optional().describe(
          "Name of the role against which the login is being attempted. Defaults to configured default_role if not provided.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "jwtLogin",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "jwt",
        "body": ["jwt", "role"],
        "hidden": ["jwt"],
        "anonymous": true,
      }),
    },
    listJwtCelRole: {
      description: "List CEL roles: LIST /auth/jwt/cel/role.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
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
        "name": "listJwtCelRole",
        "verb": "LIST",
        "path": "auth/{mount}/cel/role",
        "mount": "jwt",
        "query": ["after", "limit"],
      }),
    },
    readJwtCelRole: {
      description: "Read CEL role: GET /auth/jwt/cel/role/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to read. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readJwtCelRole",
        "verb": "GET",
        "path": "auth/{mount}/cel/role/{name}",
        "mount": "jwt",
      }),
    },
    writeJwtCelRole: {
      description:
        "Create/Update CEL role {#create-update-cel-role}: POST /auth/jwt/cel/role/:name. Replaces the whole of it: what is left out goes back to its default. See patchJwtCelRole.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the CEL role to create. This is part of the request URL.",
        ),
        bound_audiences: z.array(z.string()).optional().describe(
          "Optional list of aud claims to match against. :::warning Unlike in the standard role mechanism, CEL for JWT does not reject tokens which do not provide an audience claim when bound_audiences is specified.",
        ),
        cel_program: z.record(z.string(), z.unknown()).optional().describe(
          "Documented as required. Specifies the CEL Variable list and main CEL expression. Refer to Quick Start - CEL in JWT for more information about how to construct the CEL program correctly.",
        ),
        clock_skew_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            "The amount of leeway to add to all claims to account for clock skew, in seconds. Defaults to 60 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string.",
          ),
        expiration_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to expiration (exp) claims to account for clock skew, in seconds. Defaults to 150 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        message: z.string().optional().describe(
          "Static error message if validation failed.",
        ),
        not_before_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to not before (nbf) claims to account for clock skew, in seconds. Defaults to 150 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeJwtCelRole",
        "verb": "POST",
        "path": "auth/{mount}/cel/role/{name}",
        "mount": "jwt",
        "body": [
          "bound_audiences",
          "cel_program",
          "clock_skew_leeway",
          "expiration_leeway",
          "message",
          "not_before_leeway",
        ],
      }),
    },
    patchJwtCelRole: {
      description:
        "Create/Update CEL role {#create-update-cel-role}: PATCH /auth/jwt/cel/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the CEL role to create. This is part of the request URL.",
        ),
        bound_audiences: z.array(z.string()).optional().describe(
          "Optional list of aud claims to match against. :::warning Unlike in the standard role mechanism, CEL for JWT does not reject tokens which do not provide an audience claim when bound_audiences is specified.",
        ),
        cel_program: z.record(z.string(), z.unknown()).optional().describe(
          "Documented as required. Specifies the CEL Variable list and main CEL expression. Refer to Quick Start - CEL in JWT for more information about how to construct the CEL program correctly.",
        ),
        clock_skew_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            "The amount of leeway to add to all claims to account for clock skew, in seconds. Defaults to 60 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string.",
          ),
        expiration_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to expiration (exp) claims to account for clock skew, in seconds. Defaults to 150 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        message: z.string().optional().describe(
          "Static error message if validation failed.",
        ),
        not_before_leeway: z.union([z.string(), z.number()]).optional()
          .describe(
            'The amount of leeway to add to not before (nbf) claims to account for clock skew, in seconds. Defaults to 150 seconds if set to 0 and can be disabled if set to -1. Accepts an integer number of seconds, or a Go duration format string. Only applicable with "jwt" roles.',
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchJwtCelRole",
        "verb": "PATCH",
        "path": "auth/{mount}/cel/role/{name}",
        "mount": "jwt",
        "body": [
          "bound_audiences",
          "cel_program",
          "clock_skew_leeway",
          "expiration_leeway",
          "message",
          "not_before_leeway",
        ],
      }),
    },
    deleteJwtCelRole: {
      description: "Delete CEL role: DELETE /auth/jwt/cel/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to delete. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteJwtCelRole",
        "verb": "DELETE",
        "path": "auth/{mount}/cel/role/{name}",
        "mount": "jwt",
        "open": [],
      }),
    },
    jwtCelLogin: {
      description: "CEL JWT login: POST /auth/jwt/cel/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        jwt: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Signed JSON Web Token (JWT).",
        ),
        role: z.string().optional().describe(
          "Name of the CEL role against which the login is being attempted.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "jwtCelLogin",
        "verb": "POST",
        "path": "auth/{mount}/cel/login",
        "mount": "jwt",
        "body": ["jwt", "role"],
        "hidden": ["jwt"],
        "anonymous": true,
      }),
    },
    writeKerberosConfig: {
      description:
        "Configure OpenBao Kerberos: POST /auth/kerberos/config. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        keytab: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. A base 64 representation of the contents of the Kerberos keytab that will be used for verifying inbound SPNEGO tokens. It should contain an entry matching the service account given. This can be created through the following command: $ base64 openbao.keytab > openbao.keytab.base64.",
        ),
        service_account: z.string().optional().describe(
          'Documented as required. The service account associated with both the keytab entry and an LDAP service account created for OpenBao. Ex.: "openbao_svc".',
        ),
        remove_instance_name: z.boolean().optional().describe(
          "Removes the instance name from a service principal name in the keytab, so that foo/localhost@example.com becomes foo@example.com. Defaults to false.",
        ),
        add_group_aliases: z.boolean().optional().describe(
          "Adds the LDAP groups found for the user as group aliases. Defaults to false.",
        ),
        decode_pac: z.boolean().optional().describe(
          "Whether to decode the PAC (Privilege Attribute Certificate) from the Kerberos ticket. Defaults to true.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKerberosConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "kerberos",
        "body": [
          "keytab",
          "service_account",
          "remove_instance_name",
          "add_group_aliases",
          "decode_pac",
        ],
        "open": [],
        "hidden": ["keytab"],
      }),
    },
    readKerberosConfig: {
      description: "Read OpenBao Kerberos: GET /auth/kerberos/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readKerberosConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "kerberos",
      }),
    },
    writeKerberosConfigLdap: {
      description: "Configure Kerberos LDAP: POST /auth/kerberos/config/ldap.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        url: z.string().optional().describe(
          "Documented as required. The LDAP server to connect to. Examples: ldap://ldap.myorg.com, ldaps://ldap.myorg.com:636. Multiple URLs can be specified with commas, e.g. ldap://ldap.myorg.com,ldap://ldap2.myorg.com; these will be tried in-order.",
        ),
        case_sensitive_names: z.boolean().optional().describe(
          "If set, user and group names assigned to policies within the backend will be case sensitive. Otherwise, names will be normalized to lower case. Case will still be preserved when sending the username to the LDAP server at login time; this is only for matching local user/group definitions.",
        ),
        starttls: z.boolean().optional().describe(
          "If true, issues a StartTLS command after establishing an unencrypted connection.",
        ),
        tls_min_version: z.string().optional().describe(
          "Minimum TLS version to use. Accepted values are tls10, tls11, tls12 or tls13.",
        ),
        tls_max_version: z.string().optional().describe(
          "Maximum TLS version to use. Accepted values are tls10, tls11, tls12 or tls13.",
        ),
        insecure_tls: z.boolean().optional().describe(
          "If true, skips LDAP server SSL certificate verification - insecure, use with caution!",
        ),
        certificate: z.string().optional().describe(
          "CA certificate to use when verifying LDAP server certificate, must be x509 PEM encoded.",
        ),
        binddn: z.string().optional().describe(
          "Distinguished name of object to bind when performing user search. Example: cn=openbao,ou=Users,dc=example,dc=com",
        ),
        bindpass: z.string().meta({ sensitive: true }).optional().describe(
          "Password to use along with binddn when performing user search.",
        ),
        userdn: z.string().optional().describe(
          "Base DN under which to perform user search. Example: ou=Users,dc=example,dc=com",
        ),
        userattr: z.string().optional().describe(
          "Attribute on user attribute object matching the username passed when authenticating. Examples: sAMAccountName, cn, uid",
        ),
        discoverdn: z.boolean().optional().describe(
          "Use anonymous bind to discover the bind DN of a user.",
        ),
        deny_null_bind: z.boolean().optional().describe(
          "This option prevents users from bypassing authentication when providing an empty password.",
        ),
        upndomain: z.string().optional().describe(
          "The _userPrincipalDomain_ used to construct the UPN string for the authenticating user. The constructed UPN will appear as [username]@UPNDomain. Example: example.com, which will cause openbao to bind as username@example.com.",
        ),
        groupfilter: z.string().optional().describe(
          "Go template used when constructing the group membership query. The template can access the following context variables: \\[UserDN, Username\\]. The default is (|(memberUid={{.Username}})(member={{.UserDN}})(uniqueMember={{.UserDN}})), which is compatible with several common directory schemas.",
        ),
        groupdn: z.string().optional().describe(
          "LDAP search base to use for group membership search. This can be the root containing either groups or users. Example: ou=Groups,dc=example,dc=com",
        ),
        groupattr: z.string().optional().describe(
          "LDAP attribute to follow on objects returned by groupfilter in order to enumerate user group membership. Examples: for groupfilter queries returning _group_ objects, use: cn. For queries returning _user_ objects, use: memberOf. The default is cn.",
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
        "name": "writeKerberosConfigLdap",
        "verb": "POST",
        "path": "auth/{mount}/config/ldap",
        "mount": "kerberos",
        "body": [
          "url",
          "case_sensitive_names",
          "starttls",
          "tls_min_version",
          "tls_max_version",
          "insecure_tls",
          "certificate",
          "binddn",
          "bindpass",
          "userdn",
          "userattr",
          "discoverdn",
          "deny_null_bind",
          "upndomain",
          "groupfilter",
          "groupdn",
          "groupattr",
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
        "hidden": ["bindpass"],
      }),
    },
    readKerberosConfigLdap: {
      description:
        "Read Kerberos LDAP configuration: GET /auth/kerberos/config/ldap.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readKerberosConfigLdap",
        "verb": "GET",
        "path": "auth/{mount}/config/ldap",
        "mount": "kerberos",
      }),
    },
    listKerberosGroups: {
      description: "List Kerberos LDAP groups: LIST /auth/kerberos/groups.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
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
        "name": "listKerberosGroups",
        "verb": "LIST",
        "path": "auth/{mount}/groups",
        "mount": "kerberos",
        "query": ["after", "limit"],
      }),
    },
    readKerberosGroups: {
      description: "Read Kerberos LDAP group: GET /auth/kerberos/groups/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group."),
        ...common,
      }),
      execute: run({
        "name": "readKerberosGroups",
        "verb": "GET",
        "path": "auth/{mount}/groups/{name}",
        "mount": "kerberos",
      }),
    },
    writeKerberosGroups: {
      description:
        "Create/Update Kerberos LDAP group: POST /auth/kerberos/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group."),
        policies: z.union([z.string(), z.array(z.string())]).optional()
          .describe(
            "Comma-separated list of policies associated to the group.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKerberosGroups",
        "verb": "POST",
        "path": "auth/{mount}/groups/{name}",
        "mount": "kerberos",
        "body": ["policies"],
        "open": [],
      }),
    },
    deleteKerberosGroups: {
      description:
        "Delete Kerberos LDAP group: DELETE /auth/kerberos/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group."),
        ...common,
      }),
      execute: run({
        "name": "deleteKerberosGroups",
        "verb": "DELETE",
        "path": "auth/{mount}/groups/{name}",
        "mount": "kerberos",
        "open": [],
      }),
    },
    kerberosLogin: {
      description: "Login with Kerberos: POST /auth/kerberos/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        authorization: z.string().meta({ sensitive: true }).describe(
          "The SPNEGO token, as it follows Negotiate in the header.",
        ),
        ...common,
      }),
      execute: run({
        "name": "kerberosLogin",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "kerberos",
        "negotiate": "authorization",
        "open": [],
        "hidden": ["authorization"],
        "anonymous": true,
      }),
    },
    writeKubernetesConfig: {
      description:
        "Configure method: POST /auth/kubernetes/config. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        disable_iss_validation: z.boolean().optional().describe(
          "Deprecated Disable JWT issuer validation. Allows to skip ISS validation.",
        ),
        disable_local_ca_jwt: z.boolean().optional().describe(
          "Disable defaulting to the local CA cert and service account JWT when running in a Kubernetes pod.",
        ),
        issuer: z.string().optional().describe(
          '<a name="issuer"></a> Deprecated Optional JWT issuer. If no issuer is specified, then this plugin will use kubernetes/serviceaccount as the default issuer. See these instructions for looking up the issuer for a given Kubernetes cluster.',
        ),
        kubernetes_ca_cert: z.string().optional().describe(
          "PEM encoded CA cert for use by the TLS client used to talk with the Kubernetes API. NOTE: Every line must end with a newline: \\n If not set, the local CA cert will be used if running in a Kubernetes pod.",
        ),
        kubernetes_host: z.string().optional().describe(
          "Documented as required. Host must be a host string, a host:port pair, or a URL to the base of the Kubernetes API server.",
        ),
        pem_keys: z.array(z.string()).optional().describe(
          "Optional list of PEM-formatted public keys or certificates used to verify the signatures of Kubernetes service account JWTs. If a certificate is given, its public key will be extracted. Not every installation of Kubernetes exposes these keys.",
        ),
        token_reviewer_jwt: z.string().meta({ sensitive: true }).optional()
          .describe(
            '<a name="token_reviewer_jwt"></a> - A service account JWT used to access the TokenReview API to validate other JWTs during login.',
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKubernetesConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "kubernetes",
        "body": [
          "disable_iss_validation",
          "disable_local_ca_jwt",
          "issuer",
          "kubernetes_ca_cert",
          "kubernetes_host",
          "pem_keys",
          "token_reviewer_jwt",
        ],
        "open": [],
        "hidden": ["token_reviewer_jwt"],
      }),
    },
    readKubernetesConfig: {
      description: "Read config: GET /auth/kubernetes/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readKubernetesConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "kubernetes",
      }),
    },
    writeKubernetesRole: {
      description: "Create/Update role: POST /auth/kubernetes/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        name: z.string().describe("Name of the role."),
        alias_name_source: z.string().optional().describe(
          "Configures how identity aliases are generated. Valid choices are: serviceaccount_uid, serviceaccount_name When serviceaccount_uid is specified, the machine generated UID from the service account will be used as the identity alias name.",
        ),
        audience: z.string().optional().describe(
          '<a name="audience"></a> - Optional Audience claim to verify in the JWT.',
        ),
        bound_cidrs: z.array(z.string()).optional().describe(
          'Use "token_bound_cidrs" instead. If this and "token_bound_cidrs" are both specified, only "token_bound_cidrs" will be used.',
        ),
        bound_service_account_names: z.array(z.string()).optional().describe(
          'Documented as required. List of service account names able to access this role. If set to "\\*" all names are allowed.',
        ),
        bound_service_account_namespace_selector: z.string().optional()
          .describe(
            "A label selector for Kubernetes namespaces which are allowed to access this role. Accepts either a JSON or YAML object. To use label selectors, OpenBao must have read permission for namespaces in the Kubernetes cluster. If set with bound_service_account_namespaces, the conditions are ORed.",
          ),
        bound_service_account_namespaces: z.array(z.string()).optional()
          .describe(
            'Documented as required. List of namespaces allowed to access this role. If set to "\\*" all namespaces are allowed.',
          ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_max_ttl" instead. If this and "token_max_ttl" are both specified, only "token_max_ttl" will be used.',
        ),
        num_uses: z.number().int().optional().describe(
          'Use "token_num_uses" instead. If this and "token_num_uses" are both specified, only "token_num_uses" will be used.',
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_period" instead. If this and "token_period" are both specified, only "token_period" will be used.',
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
        "name": "writeKubernetesRole",
        "verb": "POST",
        "path": "auth/{mount}/role/{name}",
        "mount": "kubernetes",
        "body": [
          "alias_name_source",
          "audience",
          "bound_cidrs",
          "bound_service_account_names",
          "bound_service_account_namespace_selector",
          "bound_service_account_namespaces",
          "max_ttl",
          "num_uses",
          "period",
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
      }),
    },
    readKubernetesRole: {
      description: "Read role: GET /auth/kubernetes/role/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "readKubernetesRole",
        "verb": "GET",
        "path": "auth/{mount}/role/{name}",
        "mount": "kubernetes",
      }),
    },
    listKubernetesRole: {
      description: "List roles: LIST /auth/kubernetes/role.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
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
        "name": "listKubernetesRole",
        "verb": "LIST",
        "path": "auth/{mount}/role",
        "mount": "kubernetes",
        "query": ["after", "limit"],
      }),
    },
    listKubernetesRoleViaGet: {
      description: "List roles: GET /auth/kubernetes/role.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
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
        "name": "listKubernetesRoleViaGet",
        "verb": "GET",
        "path": "auth/{mount}/role",
        "mount": "kubernetes",
        "query": ["after", "limit"],
        "always": { "list": "true" },
      }),
    },
    deleteKubernetesRole: {
      description: "Delete role: DELETE /auth/kubernetes/role/:role.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        role: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "deleteKubernetesRole",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role}",
        "mount": "kubernetes",
        "open": [],
      }),
    },
    kubernetesLogin: {
      description: "Login: POST /auth/kubernetes/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        jwt: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Signed JSON Web Token (JWT) for authenticating a service account.",
        ),
        role: z.string().optional().describe(
          "Documented as required. Name of the role against which the login is being attempted.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "kubernetesLogin",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "kubernetes",
        "body": ["jwt", "role"],
        "hidden": ["jwt"],
        "anonymous": true,
      }),
    },
    writeLdapConfig: {
      description: "Configure LDAP: POST /auth/ldap/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        url: z.string().optional().describe(
          "The LDAP server to connect to. Examples: ldap://ldap.myorg.com, ldaps://ldap.myorg.com:636. Multiple URLs can be specified with commas, e.g. ldap://ldap.myorg.com,ldap://ldap2.myorg.com; these will be tried in-order.",
        ),
        case_sensitive_names: z.boolean().optional().describe(
          "If set, user and group names assigned to policies within the backend will be case sensitive. Otherwise, names will be normalized to lower case. Case will still be preserved when sending the username to the LDAP server at login time; this is only for matching local user/group definitions.",
        ),
        connection_timeout: z.union([z.string(), z.number()]).optional()
          .describe(
            "Timeout, in seconds, when attempting to connect to the LDAP server before trying the next URL in the configuration.",
          ),
        request_timeout: z.union([z.string(), z.number()]).optional().describe(
          "Timeout, in seconds, for the connection when making requests against the server before returning back an error.",
        ),
        starttls: z.boolean().optional().describe(
          "If true, issues a StartTLS command after establishing an unencrypted connection.",
        ),
        tls_min_version: z.string().optional().describe(
          "Minimum TLS version to use. Accepted values are tls10, tls11, tls12 or tls13.",
        ),
        tls_max_version: z.string().optional().describe(
          "Maximum TLS version to use. Accepted values are tls10, tls11, tls12 or tls13.",
        ),
        insecure_tls: z.boolean().optional().describe(
          "If true, skips LDAP server SSL certificate verification - insecure, use with caution!",
        ),
        certificate: z.string().optional().describe(
          "CA certificate to use when verifying LDAP server certificate, must be x509 PEM encoded.",
        ),
        client_tls_cert: z.string().optional().describe(
          "Client certificate to provide to the LDAP server, must be x509 PEM encoded (optional).",
        ),
        client_tls_key: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Client certificate key to provide to the LDAP server, must be x509 PEM encoded (optional).",
          ),
        binddn: z.string().optional().describe(
          "Distinguished name of object to bind when performing user search. Example: cn=openbao,ou=Users,dc=example,dc=com",
        ),
        bindpass: z.string().meta({ sensitive: true }).optional().describe(
          "Password to use along with binddn when performing user search.",
        ),
        userdn: z.string().optional().describe(
          "Base DN under which to perform user search. Example: ou=Users,dc=example,dc=com",
        ),
        userattr: z.string().optional().describe(
          "Attribute on user attribute object matching the username passed when authenticating. Examples: sAMAccountName, cn, uid",
        ),
        discoverdn: z.boolean().optional().describe(
          "Use anonymous bind to discover the bind DN of a user.",
        ),
        deny_null_bind: z.boolean().optional().describe(
          "This option prevents users from bypassing authentication when providing an empty password.",
        ),
        upndomain: z.string().optional().describe(
          "The userPrincipalDomain used to construct the UPN string for the authenticating user. The constructed UPN will appear as [username]@UPNDomain. Example: example.com, which will cause openbao to bind as username@example.com.",
        ),
        userfilter: z.string().optional().describe(
          "An optional LDAP user search filter. The template can access the following context variables: UserAttr, Username. The default is ({{.UserAttr}}={{.Username}}), or ({{.UserAttr}}={{.Username@.upndomain}}) if upndomain is set.",
        ),
        anonymous_group_search: z.boolean().optional().describe(
          "Use anonymous binds when performing LDAP group searches (note: even when true, the initial credentials will still be used for the initial connection test).",
        ),
        groupfilter: z.string().optional().describe(
          "Go template used when constructing the group membership query. The template can access the following context variables: \\[UserDN, Username\\]. The default is (|(memberUid={{.Username}})(member={{.UserDN}})(uniqueMember={{.UserDN}})), which is compatible with several common directory schemas.",
        ),
        groupdn: z.string().optional().describe(
          "LDAP search base to use for group membership search. This can be the root containing either groups or users. Example: ou=Groups,dc=example,dc=com",
        ),
        groupattr: z.string().optional().describe(
          "LDAP attribute to follow on objects returned by groupfilter in order to enumerate user group membership. Examples: for groupfilter queries returning _group_ objects, use: cn. For queries returning _user_ objects, use: memberOf. The default is cn.",
        ),
        username_as_alias: z.boolean().optional().describe(
          "If set to true, forces the auth method to use the username passed by the user as the alias name.",
        ),
        dereference_aliases: z.string().optional().describe(
          "When aliases should be dereferenced on search operations. Accepted values are 'never', 'finding', 'searching', 'always'. Defaults to 'never'.",
        ),
        max_page_size: z.number().int().optional().describe(
          "If set to a value greater than 0, the LDAP backend will use the LDAP server's paged search control to request pages of up to the given size. This can be used to avoid hitting the LDAP server's maximum result size limit. Otherwise, the LDAP backend will not use the paged search control.",
        ),
        use_token_groups: z.boolean().optional().describe(
          "(Optional) Use the Active Directory tokenGroups constructed attribute of the user to find the group memberships.",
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
        "name": "writeLdapConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "ldap",
        "body": [
          "url",
          "case_sensitive_names",
          "connection_timeout",
          "request_timeout",
          "starttls",
          "tls_min_version",
          "tls_max_version",
          "insecure_tls",
          "certificate",
          "client_tls_cert",
          "client_tls_key",
          "binddn",
          "bindpass",
          "userdn",
          "userattr",
          "discoverdn",
          "deny_null_bind",
          "upndomain",
          "userfilter",
          "anonymous_group_search",
          "groupfilter",
          "groupdn",
          "groupattr",
          "username_as_alias",
          "dereference_aliases",
          "max_page_size",
          "use_token_groups",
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
        "hidden": ["client_tls_key", "bindpass"],
      }),
    },
    readLdapConfig: {
      description: "Read LDAP configuration: GET /auth/ldap/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readLdapConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "ldap",
      }),
    },
    listLdapGroups: {
      description: "List LDAP groups: LIST /auth/ldap/groups.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listLdapGroups",
        "verb": "LIST",
        "path": "auth/{mount}/groups",
        "mount": "ldap",
      }),
    },
    readLdapGroups: {
      description: "Read LDAP group: GET /auth/ldap/groups/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group"),
        ...common,
      }),
      execute: run({
        "name": "readLdapGroups",
        "verb": "GET",
        "path": "auth/{mount}/groups/{name}",
        "mount": "ldap",
      }),
    },
    writeLdapGroups: {
      description: "Create/Update LDAP group: POST /auth/ldap/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group"),
        policies: z.union([z.string(), z.array(z.string())]).optional()
          .describe(
            "Comma-separated list of policies associated to the group.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLdapGroups",
        "verb": "POST",
        "path": "auth/{mount}/groups/{name}",
        "mount": "ldap",
        "body": ["policies"],
        "open": [],
      }),
    },
    deleteLdapGroups: {
      description: "Delete LDAP group: DELETE /auth/ldap/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group"),
        ...common,
      }),
      execute: run({
        "name": "deleteLdapGroups",
        "verb": "DELETE",
        "path": "auth/{mount}/groups/{name}",
        "mount": "ldap",
        "open": [],
      }),
    },
    listLdapUsers: {
      description: "List LDAP users: LIST /auth/ldap/users.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listLdapUsers",
        "verb": "LIST",
        "path": "auth/{mount}/users",
        "mount": "ldap",
      }),
    },
    readLdapUsers: {
      description: "Read LDAP user: GET /auth/ldap/users/:username.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        ...common,
      }),
      execute: run({
        "name": "readLdapUsers",
        "verb": "GET",
        "path": "auth/{mount}/users/{username}",
        "mount": "ldap",
      }),
    },
    writeLdapUsers: {
      description:
        "Create/Update LDAP user: POST /auth/ldap/users/:username. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        policies: z.union([z.string(), z.array(z.string())]).optional()
          .describe("Comma-separated list of policies associated to the user."),
        groups: z.union([z.string(), z.array(z.string())]).optional().describe(
          "Comma-separated list of groups associated to the user.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLdapUsers",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}",
        "mount": "ldap",
        "body": ["policies", "groups"],
        "open": [],
      }),
    },
    deleteLdapUsers: {
      description: "Delete LDAP user: DELETE /auth/ldap/users/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        ...common,
      }),
      execute: run({
        "name": "deleteLdapUsers",
        "verb": "DELETE",
        "path": "auth/{mount}/users/{username}",
        "mount": "ldap",
        "open": [],
      }),
    },
    ldapLogin: {
      description: "Login with LDAP user: POST /auth/ldap/login/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The password for the LDAP user",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "ldapLogin",
        "verb": "POST",
        "path": "auth/{mount}/login/{username}",
        "mount": "ldap",
        "body": ["password"],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
    writeRadiusConfig: {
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
        "name": "writeRadiusConfig",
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
    writeRadiusUsers: {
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
        "name": "writeRadiusUsers",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}",
        "mount": "radius",
        "body": ["policies"],
        "open": [],
      }),
    },
    readRadiusUsers: {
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
        "name": "readRadiusUsers",
        "verb": "GET",
        "path": "auth/{mount}/users/{username}",
        "mount": "radius",
      }),
    },
    deleteRadiusUsers: {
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
        "name": "deleteRadiusUsers",
        "verb": "DELETE",
        "path": "auth/{mount}/users/{username}",
        "mount": "radius",
        "open": [],
      }),
    },
    listRadiusUsers: {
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
        "name": "listRadiusUsers",
        "verb": "LIST",
        "path": "auth/{mount}/users",
        "mount": "radius",
        "query": ["after", "limit"],
      }),
    },
    radiusLogin: {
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
        "name": "radiusLogin",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "radius",
        "body": ["username", "password"],
        "open": [],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
    radiusLoginByUsername: {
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
        "name": "radiusLoginByUsername",
        "verb": "POST",
        "path": "auth/{mount}/login/{username}",
        "mount": "radius",
        "body": ["password"],
        "open": [],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
    listTokenAccessors: {
      description: "List accessors: LIST /auth/token/accessors.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listTokenAccessors",
        "verb": "LIST",
        "path": "auth/token/accessors",
        "closed": ["keys"],
      }),
    },
    writeTokenCreate: {
      description: "Create token: POST /auth/token/create.",
      kind: "action" as const,
      arguments: z.object({
        display_name: z.string().optional().describe(
          "The display name of the token.",
        ),
        explicit_max_ttl: z.string().optional().describe(
          "If set, the token will have an explicit max TTL set upon it. This maximum token TTL _cannot_ be changed later, and unlike with normal tokens, updates to the system/mount max TTL value will have no effect at renewal time -- the token will never be able to be renewed or used past the value set at ...",
        ),
        id: z.string().meta({ sensitive: true }).optional().describe(
          "The ID of the client token. Can only be specified by a root token. The ID provided may not contain a . character. Otherwise, the token ID is a randomly generated value. _Note:_ The ID should not start with the s. prefix.",
        ),
        lease: z.string().optional().describe("DEPRECATED; use ttl instead"),
        meta: z.record(z.string(), z.unknown()).optional().describe(
          "A map of string to string valued metadata. This is passed through to the audit devices.",
        ),
        no_default_policy: z.boolean().optional().describe(
          "If true the default policy will not be contained in this token's policy set.",
        ),
        no_parent: z.boolean().optional().describe(
          "This argument only has effect if used by a root or sudo caller. When set to true, the token created will not have a parent.",
        ),
        num_uses: z.number().int().optional().describe(
          "The maximum uses for the given token. This can be used to create a one-time-token or limited use token. The value of 0 has no limit to the number of uses.",
        ),
        period: z.string().optional().describe(
          'If specified, the token will be periodic; it will have no maximum TTL (unless an "explicit-max-ttl" is also set) but every renewal will use the given period. Requires a root token or one with the sudo capability.',
        ),
        policies: z.array(z.string()).optional().describe(
          "A list of policies for the token. This must be a subset of the policies belonging to the token making the request, unless the calling token is root or contains sudo capabilities to auth/token/create. If not specified, defaults to all the policies of the calling token.",
        ),
        renewable: z.boolean().optional().describe(
          "Set to false to disable the ability of the token to be renewed past its initial TTL. Setting the value to true will allow the token to be renewable up to the system/mount maximum TTL.",
        ),
        ttl: z.string().optional().describe(
          "The TTL period of the token, provided as a duration string. If not provided, the token is valid for the default lease TTL, or indefinitely if the root policy is used.",
        ),
        type: z.string().optional().describe(
          'The token type. Can be "batch" or "service". Defaults to the type specified by the role configuration named by role_name.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeTokenCreate",
        "verb": "POST",
        "path": "auth/token/create",
        "body": [
          "display_name",
          "explicit_max_ttl",
          "id",
          "lease",
          "meta",
          "no_default_policy",
          "no_parent",
          "num_uses",
          "period",
          "policies",
          "renewable",
          "ttl",
          "type",
        ],
        "hidden": ["id"],
        "once": true,
      }),
    },
    writeTokenCreateOrphan: {
      description: "Create token: POST /auth/token/create-orphan.",
      kind: "action" as const,
      arguments: z.object({
        display_name: z.string().optional().describe(
          "The display name of the token.",
        ),
        explicit_max_ttl: z.string().optional().describe(
          "If set, the token will have an explicit max TTL set upon it. This maximum token TTL _cannot_ be changed later, and unlike with normal tokens, updates to the system/mount max TTL value will have no effect at renewal time -- the token will never be able to be renewed or used past the value set at ...",
        ),
        id: z.string().meta({ sensitive: true }).optional().describe(
          "The ID of the client token. Can only be specified by a root token. The ID provided may not contain a . character. Otherwise, the token ID is a randomly generated value. _Note:_ The ID should not start with the s. prefix.",
        ),
        lease: z.string().optional().describe("DEPRECATED; use ttl instead"),
        meta: z.record(z.string(), z.unknown()).optional().describe(
          "A map of string to string valued metadata. This is passed through to the audit devices.",
        ),
        no_default_policy: z.boolean().optional().describe(
          "If true the default policy will not be contained in this token's policy set.",
        ),
        no_parent: z.boolean().optional().describe(
          "This argument only has effect if used by a root or sudo caller. When set to true, the token created will not have a parent.",
        ),
        num_uses: z.number().int().optional().describe(
          "The maximum uses for the given token. This can be used to create a one-time-token or limited use token. The value of 0 has no limit to the number of uses.",
        ),
        period: z.string().optional().describe(
          'If specified, the token will be periodic; it will have no maximum TTL (unless an "explicit-max-ttl" is also set) but every renewal will use the given period. Requires a root token or one with the sudo capability.',
        ),
        policies: z.array(z.string()).optional().describe(
          "A list of policies for the token. This must be a subset of the policies belonging to the token making the request, unless the calling token is root or contains sudo capabilities to auth/token/create. If not specified, defaults to all the policies of the calling token.",
        ),
        renewable: z.boolean().optional().describe(
          "Set to false to disable the ability of the token to be renewed past its initial TTL. Setting the value to true will allow the token to be renewable up to the system/mount maximum TTL.",
        ),
        ttl: z.string().optional().describe(
          "The TTL period of the token, provided as a duration string. If not provided, the token is valid for the default lease TTL, or indefinitely if the root policy is used.",
        ),
        type: z.string().optional().describe(
          'The token type. Can be "batch" or "service". Defaults to the type specified by the role configuration named by role_name.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeTokenCreateOrphan",
        "verb": "POST",
        "path": "auth/token/create-orphan",
        "body": [
          "display_name",
          "explicit_max_ttl",
          "id",
          "lease",
          "meta",
          "no_default_policy",
          "no_parent",
          "num_uses",
          "period",
          "policies",
          "renewable",
          "ttl",
          "type",
        ],
        "hidden": ["id"],
        "once": true,
      }),
    },
    writeTokenCreateByRoleName: {
      description: "Create token: POST /auth/token/create/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        role_name: z.string().describe("The name of the token role."),
        display_name: z.string().optional().describe(
          "The display name of the token.",
        ),
        entity_alias: z.string().optional().describe(
          "Name of the entity alias to associate with during token creation. Only works in combination with role_name argument and used entity alias must be listed in allowed_entity_aliases. If this has been specified, the entity will not be inherited from the parent.",
        ),
        explicit_max_ttl: z.string().optional().describe(
          "If set, the token will have an explicit max TTL set upon it. This maximum token TTL _cannot_ be changed later, and unlike with normal tokens, updates to the system/mount max TTL value will have no effect at renewal time -- the token will never be able to be renewed or used past the value set at ...",
        ),
        id: z.string().meta({ sensitive: true }).optional().describe(
          "The ID of the client token. Can only be specified by a root token. The ID provided may not contain a . character. Otherwise, the token ID is a randomly generated value. _Note:_ The ID should not start with the s. prefix.",
        ),
        lease: z.string().optional().describe("DEPRECATED; use ttl instead"),
        meta: z.record(z.string(), z.unknown()).optional().describe(
          "A map of string to string valued metadata. This is passed through to the audit devices.",
        ),
        no_default_policy: z.boolean().optional().describe(
          "If true the default policy will not be contained in this token's policy set.",
        ),
        no_parent: z.boolean().optional().describe(
          "This argument only has effect if used by a root or sudo caller. When set to true, the token created will not have a parent.",
        ),
        num_uses: z.number().int().optional().describe(
          "The maximum uses for the given token. This can be used to create a one-time-token or limited use token. The value of 0 has no limit to the number of uses.",
        ),
        period: z.string().optional().describe(
          'If specified, the token will be periodic; it will have no maximum TTL (unless an "explicit-max-ttl" is also set) but every renewal will use the given period. Requires a root token or one with the sudo capability.',
        ),
        policies: z.array(z.string()).optional().describe(
          "A list of policies for the token. This must be a subset of the policies belonging to the token making the request, unless the calling token is root or contains sudo capabilities to auth/token/create. If not specified, defaults to all the policies of the calling token.",
        ),
        renewable: z.boolean().optional().describe(
          "Set to false to disable the ability of the token to be renewed past its initial TTL. Setting the value to true will allow the token to be renewable up to the system/mount maximum TTL.",
        ),
        ttl: z.string().optional().describe(
          "The TTL period of the token, provided as a duration string. If not provided, the token is valid for the default lease TTL, or indefinitely if the root policy is used.",
        ),
        type: z.string().optional().describe(
          'The token type. Can be "batch" or "service". Defaults to the type specified by the role configuration named by role_name.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeTokenCreateByRoleName",
        "verb": "POST",
        "path": "auth/token/create/{role_name}",
        "body": [
          "display_name",
          "entity_alias",
          "explicit_max_ttl",
          "id",
          "lease",
          "meta",
          "no_default_policy",
          "no_parent",
          "num_uses",
          "period",
          "policies",
          "renewable",
          "ttl",
          "type",
        ],
        "hidden": ["id"],
        "once": true,
      }),
    },
    tokenLookup: {
      description: "Lookup a token: POST /auth/token/lookup.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Token to lookup.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenLookup",
        "verb": "POST",
        "path": "auth/token/lookup",
        "body": ["token"],
        "closed": ["id", "accessor"],
        "hidden": ["token"],
      }),
    },
    readTokenLookupSelf: {
      description: "Lookup a token (Self): GET /auth/token/lookup-self.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readTokenLookupSelf",
        "verb": "GET",
        "path": "auth/token/lookup-self",
        "closed": ["id", "accessor"],
      }),
    },
    tokenLookupAccessor: {
      description:
        "Lookup a token (Accessor): POST /auth/token/lookup-accessor.",
      kind: "action" as const,
      arguments: z.object({
        accessor: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Token accessor to lookup.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenLookupAccessor",
        "verb": "POST",
        "path": "auth/token/lookup-accessor",
        "body": ["accessor"],
        "closed": ["id", "accessor"],
        "hidden": ["accessor"],
      }),
    },
    tokenRenew: {
      description: "Renew a token: POST /auth/token/renew.",
      kind: "action" as const,
      arguments: z.object({
        increment: z.union([z.string(), z.number()]).optional().describe(
          'An optional requested increment duration can be provided. This increment may not be honored, for instance in the case of periodic tokens. If not supplied, OpenBao will use the default TTL. This is specified as a numeric string with suffix like "30s" or "5m".',
        ),
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Token to renew.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenRenew",
        "verb": "POST",
        "path": "auth/token/renew",
        "body": ["increment", "token"],
        "hidden": ["token"],
      }),
    },
    tokenRenewSelf: {
      description: "Renew a token (Self): POST /auth/token/renew-self.",
      kind: "action" as const,
      arguments: z.object({
        increment: z.union([z.string(), z.number()]).optional().describe(
          'An optional requested increment duration can be provided. This increment may not be honored, for instance in the case of periodic tokens. If not supplied, OpenBao will use the default TTL. This is specified as a numeric string with suffix like "30s" or "5m".',
        ),
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Token to renew (unused, does not need to be set)",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenRenewSelf",
        "verb": "POST",
        "path": "auth/token/renew-self",
        "body": ["increment", "token"],
        "hidden": ["token"],
      }),
    },
    tokenRenewAccessor: {
      description: "Renew a token (Accessor): POST /auth/token/renew-accessor.",
      kind: "action" as const,
      arguments: z.object({
        accessor: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Accessor associated with the token to renew.",
        ),
        increment: z.union([z.string(), z.number()]).optional().describe(
          "An optional requested lease increment can be provided. This increment may be ignored.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenRenewAccessor",
        "verb": "POST",
        "path": "auth/token/renew-accessor",
        "body": ["accessor", "increment"],
        "hidden": ["accessor"],
      }),
    },
    tokenRevoke: {
      description: "Revoke a token: POST /auth/token/revoke.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Token to revoke.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenRevoke",
        "verb": "POST",
        "path": "auth/token/revoke",
        "body": ["token"],
        "open": [],
        "hidden": ["token"],
      }),
    },
    tokenRevokeSelf: {
      description: "Revoke a token (Self): POST /auth/token/revoke-self.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenRevokeSelf",
        "verb": "POST",
        "path": "auth/token/revoke-self",
        "body": [],
        "open": [],
      }),
    },
    tokenRevokeAccessor: {
      description: "Revoke a token accessor: POST /auth/token/revoke-accessor.",
      kind: "action" as const,
      arguments: z.object({
        accessor: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Accessor of the token.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenRevokeAccessor",
        "verb": "POST",
        "path": "auth/token/revoke-accessor",
        "body": ["accessor"],
        "open": [],
        "hidden": ["accessor"],
      }),
    },
    tokenRevokeOrphan: {
      description:
        "Revoke token and orphan children: POST /auth/token/revoke-orphan. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Token to revoke.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, tokenRevokeOrphan.",
        ),
        ...common,
      }),
      execute: run({
        "name": "tokenRevokeOrphan",
        "verb": "POST",
        "path": "auth/token/revoke-orphan",
        "body": ["token"],
        "open": [],
        "hidden": ["token"],
        "confirm": "",
      }),
    },
    readTokenRoles: {
      description: "Read token role: GET /auth/token/roles/:role_name.",
      kind: "read" as const,
      arguments: z.object({
        role_name: z.string().describe("The name of the token role."),
        ...common,
      }),
      execute: run({
        "name": "readTokenRoles",
        "verb": "GET",
        "path": "auth/token/roles/{role_name}",
      }),
    },
    listTokenRoles: {
      description: "List token roles: LIST /auth/token/roles.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listTokenRoles",
        "verb": "LIST",
        "path": "auth/token/roles",
      }),
    },
    writeTokenRoles: {
      description:
        "Create/Update token role: POST /auth/token/roles/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        role_name: z.string().describe("The name of the token role."),
        allowed_entity_aliases: z.array(z.string()).optional().describe(
          "String or JSON list of allowed entity aliases. If set, specifies the entity aliases which are allowed to be used during token generation. This field supports globbing. Note that allowed_entity_aliases is not case sensitive. @include 'tokenstorefields.mdx'",
        ),
        allowed_policies: z.array(z.string()).optional().describe(
          "If set, tokens can be created with any subset of the policies in this list, rather than the normal semantics of tokens being a subset of the calling token's policies. The parameter is a comma-delimited string of policy names.",
        ),
        allowed_policies_glob: z.array(z.string()).optional().describe(
          "If set, tokens can be created with any subset of glob matched policies in this list, rather than the normal semantics of tokens being a subset of the calling token's policies. The parameter is a comma-delimited string of policy name globs.",
        ),
        bound_cidrs: z.array(z.string()).optional().describe(
          "Use 'token_bound_cidrs' instead.",
        ),
        disallowed_policies: z.array(z.string()).optional().describe(
          'If set, successful token creation via this role will require that no policies in the given list are requested. The parameter is a comma-delimited string of policy names. Adding "default" to this list will prevent "default" from being added automatically to created tokens.',
        ),
        disallowed_policies_glob: z.array(z.string()).optional().describe(
          "If set, successful token creation via this role will require that no requested policies glob match any of policies in this list. The parameter is a comma-delimited string of policy name globs.",
        ),
        explicit_max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Use 'token_explicit_max_ttl' instead.",
        ),
        orphan: z.boolean().optional().describe(
          "If true, tokens created against this policy will be orphan tokens (they will have no parent). As such, they will not be automatically revoked by the revocation of any other token.",
        ),
        path_suffix: z.string().optional().describe(
          "If set, tokens created against this role will have the given suffix as part of their path in addition to the role name. This can be useful in certain scenarios, such as keeping the same role name in the future but revoking all tokens created against it before some point in time.",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          "Use 'token_period' instead.",
        ),
        renewable: z.boolean().optional().describe(
          "Set to false to disable the ability of the token to be renewed past its initial TTL. Setting the value to true will allow the token to be renewable up to the system/mount maximum TTL.",
        ),
        token_bound_cidrs: z.array(z.string()).optional().describe(
          "Comma separated string or JSON list of CIDR blocks. If set, specifies the blocks of IP addresses which are allowed to use the generated token.",
        ),
        token_explicit_max_ttl: z.union([z.string(), z.number()]).optional()
          .describe(
            "If set, tokens created via this role carry an explicit maximum TTL. During renewal, the current maximum TTL values of the role and the mount are not checked for changes, and any updates to these values will have no effect on the token being renewed.",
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
        "name": "writeTokenRoles",
        "verb": "POST",
        "path": "auth/token/roles/{role_name}",
        "body": [
          "allowed_entity_aliases",
          "allowed_policies",
          "allowed_policies_glob",
          "bound_cidrs",
          "disallowed_policies",
          "disallowed_policies_glob",
          "explicit_max_ttl",
          "orphan",
          "path_suffix",
          "period",
          "renewable",
          "token_bound_cidrs",
          "token_explicit_max_ttl",
          "token_no_default_policy",
          "token_num_uses",
          "token_period",
          "token_type",
        ],
        "open": [],
      }),
    },
    deleteTokenRoles: {
      description: "Delete token role: DELETE /auth/token/roles/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        role_name: z.string().describe("The name of the token role."),
        ...common,
      }),
      execute: run({
        "name": "deleteTokenRoles",
        "verb": "DELETE",
        "path": "auth/token/roles/{role_name}",
        "open": [],
      }),
    },
    tokenTidy: {
      description: "Tidy tokens: POST /auth/token/tidy.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tokenTidy",
        "verb": "POST",
        "path": "auth/token/tidy",
        "body": [],
      }),
    },
    writeUserpassUsers: {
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
        "name": "writeUserpassUsers",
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
    readUserpassUsers: {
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
        "name": "readUserpassUsers",
        "verb": "GET",
        "path": "auth/{mount}/users/{username}",
        "mount": "userpass",
      }),
    },
    deleteUserpassUsers: {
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
        "name": "deleteUserpassUsers",
        "verb": "DELETE",
        "path": "auth/{mount}/users/{username}",
        "mount": "userpass",
        "open": [],
      }),
    },
    writeUserpassUsersPassword: {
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
        "name": "writeUserpassUsersPassword",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}/password",
        "mount": "userpass",
        "body": ["password", "password_hash"],
        "open": [],
        "hidden": ["password", "password_hash"],
      }),
    },
    writeUserpassUsersPolicies: {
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
        "name": "writeUserpassUsersPolicies",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}/policies",
        "mount": "userpass",
        "body": ["policies", "token_policies"],
        "open": [],
      }),
    },
    listUserpassUsers: {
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
        "name": "listUserpassUsers",
        "verb": "LIST",
        "path": "auth/{mount}/users",
        "mount": "userpass",
        "query": ["after", "limit"],
      }),
    },
    userpassLogin: {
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
        "name": "userpassLogin",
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
