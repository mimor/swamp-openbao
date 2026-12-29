/**
 * `@mimor/openbao/auth/kubernetes` works on the login with a Kubernetes service account.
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

/** Behavior definition of `@mimor/openbao/auth/kubernetes`. */
export const behavior = {
  type: "@mimor/openbao/auth/kubernetes",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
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
        "name": "writeConfig",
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
    readConfig: {
      description: "Read config: GET /auth/kubernetes/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the kubernetes login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "kubernetes",
      }),
    },
    writeRole: {
      description:
        "Create/Update role: POST /auth/kubernetes/role/:name. On a role that exists, bound_service_account_namespace_selector is emptied when it is left out.",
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
        "name": "writeRole",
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
    readRole: {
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
        "name": "readRole",
        "verb": "GET",
        "path": "auth/{mount}/role/{name}",
        "mount": "kubernetes",
      }),
    },
    listRole: {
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
        "name": "listRole",
        "verb": "LIST",
        "path": "auth/{mount}/role",
        "mount": "kubernetes",
        "query": ["after", "limit"],
      }),
    },
    listRoleViaGet: {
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
        "name": "listRoleViaGet",
        "verb": "GET",
        "path": "auth/{mount}/role",
        "mount": "kubernetes",
        "query": ["after", "limit"],
        "always": { "list": "true" },
      }),
    },
    deleteRole: {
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
        "name": "deleteRole",
        "verb": "DELETE",
        "path": "auth/{mount}/role/{role}",
        "mount": "kubernetes",
        "open": [],
      }),
    },
    login: {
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
        "name": "login",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "kubernetes",
        "body": ["jwt", "role"],
        "hidden": ["jwt"],
        "anonymous": true,
      }),
    },
  },
};
