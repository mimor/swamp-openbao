/**
 * `@mimor/openbao/auth/jwt` works on the JWT and OIDC login.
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

/** Behavior definition of `@mimor/openbao/auth/jwt`. */
export const behavior = {
  type: "@mimor/openbao/auth/jwt",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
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
        "name": "writeConfig",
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
    readConfig: {
      description: "Read config: GET /auth/jwt/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("jwt").describe(
          "Where the jwt login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "jwt",
      }),
    },
    writeRole: {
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
        token_max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum lifetime of the generated token",
        ),
        token_policies: z.array(z.string()).optional().describe(
          "Comma-separated list of policies",
        ),
        token_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The initial ttl of the token to generate",
        ),
        options: z.object({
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
          token_strictly_bind_ip: z.boolean().optional().describe(
            "If true, CIDRs for the token will be strictly bound to the source IP address of the login request",
          ),
          token_type: z.string().optional().describe(
            "The type of token to generate, service or batch",
          ),
        }).strict().optional().describe(
          "Less common fields, which go in the body like the others.",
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
        "grouped": "options",
        "open": [],
      }),
    },
    readRole: {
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
        "name": "readRole",
        "verb": "GET",
        "path": "auth/{mount}/role/{name}",
        "mount": "jwt",
      }),
    },
    listRole: {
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
        "name": "listRole",
        "verb": "LIST",
        "path": "auth/{mount}/role",
        "mount": "jwt",
        "query": ["after", "limit"],
      }),
    },
    deleteRole: {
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
        "name": "deleteRole",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{name}",
        "mount": "jwt",
        "open": [],
      }),
    },
    writeOidcAuthUrl: {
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
        "name": "writeOidcAuthUrl",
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
    readOidcCallback: {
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
        "name": "readOidcCallback",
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
    readOidcPoll: {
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
        "name": "readOidcPoll",
        "verb": "POST",
        "path": "auth/{mount}/oidc/poll",
        "mount": "jwt",
        "body": ["state", "client_nonce"],
        "hidden": ["client_nonce"],
        "anonymous": true,
      }),
    },
    login: {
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
        "name": "login",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "jwt",
        "body": ["jwt", "role"],
        "hidden": ["jwt"],
        "anonymous": true,
      }),
    },
    listCelRole: {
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
        "name": "listCelRole",
        "verb": "LIST",
        "path": "auth/{mount}/cel/role",
        "mount": "jwt",
        "query": ["after", "limit"],
      }),
    },
    readCelRole: {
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
        "name": "readCelRole",
        "verb": "GET",
        "path": "auth/{mount}/cel/role/{name}",
        "mount": "jwt",
      }),
    },
    writeCelRole: {
      description:
        "Create/Update CEL role {#create-update-cel-role}: POST /auth/jwt/cel/role/:name. Replaces the whole of it: what is left out goes back to its default. See patchCelRole.",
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
        "name": "writeCelRole",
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
    patchCelRole: {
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
        "name": "patchCelRole",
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
    deleteCelRole: {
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
        "name": "deleteCelRole",
        "verb": "DELETE",
        "path": "auth/{mount}/cel/role/{name}",
        "mount": "jwt",
        "open": [],
      }),
    },
    celLogin: {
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
        "name": "celLogin",
        "verb": "POST",
        "path": "auth/{mount}/cel/login",
        "mount": "jwt",
        "body": ["jwt", "role"],
        "hidden": ["jwt"],
        "anonymous": true,
      }),
    },
  },
};
