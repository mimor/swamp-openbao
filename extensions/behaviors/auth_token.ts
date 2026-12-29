/**
 * `@mimor/openbao/auth/token` works on tokens and the roles for them.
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

/** Behavior definition of `@mimor/openbao/auth/token`. */
export const behavior = {
  type: "@mimor/openbao/auth/token",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    listAccessors: {
      description: "List accessors: LIST /auth/token/accessors.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listAccessors",
        "verb": "LIST",
        "path": "auth/token/accessors",
        "closed": ["keys"],
      }),
    },
    create: {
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
        "name": "create",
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
    createOrphan: {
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
        "name": "createOrphan",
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
    createByRoleName: {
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
        "name": "createByRoleName",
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
    lookup: {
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
        "name": "lookup",
        "verb": "POST",
        "path": "auth/token/lookup",
        "body": ["token"],
        "closed": ["id", "accessor"],
        "hidden": ["token"],
      }),
    },
    readLookupSelf: {
      description: "Lookup a token (Self): GET /auth/token/lookup-self.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readLookupSelf",
        "verb": "GET",
        "path": "auth/token/lookup-self",
        "closed": ["id", "accessor"],
      }),
    },
    lookupAccessor: {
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
        "name": "lookupAccessor",
        "verb": "POST",
        "path": "auth/token/lookup-accessor",
        "body": ["accessor"],
        "closed": ["id", "accessor"],
        "hidden": ["accessor"],
      }),
    },
    renew: {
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
        "name": "renew",
        "verb": "POST",
        "path": "auth/token/renew",
        "body": ["increment", "token"],
        "hidden": ["token"],
      }),
    },
    renewSelf: {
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
        "name": "renewSelf",
        "verb": "POST",
        "path": "auth/token/renew-self",
        "body": ["increment", "token"],
        "hidden": ["token"],
      }),
    },
    renewAccessor: {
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
        "name": "renewAccessor",
        "verb": "POST",
        "path": "auth/token/renew-accessor",
        "body": ["accessor", "increment"],
        "hidden": ["accessor"],
      }),
    },
    revoke: {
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
        "name": "revoke",
        "verb": "POST",
        "path": "auth/token/revoke",
        "body": ["token"],
        "open": [],
        "hidden": ["token"],
      }),
    },
    revokeSelf: {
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
        "name": "revokeSelf",
        "verb": "POST",
        "path": "auth/token/revoke-self",
        "body": [],
        "open": [],
      }),
    },
    revokeAccessor: {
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
        "name": "revokeAccessor",
        "verb": "POST",
        "path": "auth/token/revoke-accessor",
        "body": ["accessor"],
        "open": [],
        "hidden": ["accessor"],
      }),
    },
    revokeOrphan: {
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
          "This cannot be undone: repeat the name of the method, revokeOrphan.",
        ),
        ...common,
      }),
      execute: run({
        "name": "revokeOrphan",
        "verb": "POST",
        "path": "auth/token/revoke-orphan",
        "body": ["token"],
        "open": [],
        "hidden": ["token"],
        "confirm": "",
      }),
    },
    readRoles: {
      description: "Read token role: GET /auth/token/roles/:role_name.",
      kind: "read" as const,
      arguments: z.object({
        role_name: z.string().describe("The name of the token role."),
        ...common,
      }),
      execute: run({
        "name": "readRoles",
        "verb": "GET",
        "path": "auth/token/roles/{role_name}",
      }),
    },
    listRoles: {
      description: "List token roles: LIST /auth/token/roles.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listRoles",
        "verb": "LIST",
        "path": "auth/token/roles",
      }),
    },
    writeRoles: {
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
        "name": "writeRoles",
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
    deleteRoles: {
      description: "Delete token role: DELETE /auth/token/roles/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        role_name: z.string().describe("The name of the token role."),
        ...common,
      }),
      execute: run({
        "name": "deleteRoles",
        "verb": "DELETE",
        "path": "auth/token/roles/{role_name}",
        "open": [],
      }),
    },
    tidy: {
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
        "name": "tidy",
        "verb": "POST",
        "path": "auth/token/tidy",
        "body": [],
      }),
    },
  },
};
