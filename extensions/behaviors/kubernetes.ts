/**
 * `@mimor/openbao/kubernetes` works on Kubernetes service account tokens and the roles for them.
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

/** Behavior definition of `@mimor/openbao/kubernetes`. */
export const behavior = {
  type: "@mimor/openbao/kubernetes",
  version: "2026.12.28.8",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
      description: "Write configuration: POST /kubernetes/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        disable_local_ca_jwt: z.boolean().optional().describe(
          "Disable defaulting to the local CA certificate and service account JWT when running in a Kubernetes pod.",
        ),
        kubernetes_ca_cert: z.string().optional().describe(
          "PEM encoded CA certificate to verify the Kubernetes API server certificate. Defaults to the local pod's CA certificate at /var/run/secrets/kubernetes.io/serviceaccount/ca.crt if found, or otherwise the host's root CA set.",
        ),
        kubernetes_host: z.string().optional().describe(
          "Kubernetes API URL to connect to. Must be specified if the standard pod environment variables KUBERNETES_SERVICE_HOST or KUBERNETES_SERVICE_PORT_HTTPS are not set.",
        ),
        service_account_jwt: z.string().meta({ sensitive: true }).optional()
          .describe(
            "The JSON web token of the service account used by the secrets engine to manage Kubernetes credentials. Defaults to the local pod's JWT at /var/run/secrets/kubernetes.io/serviceaccount/token if found.",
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
        "path": "{mount}/config",
        "mount": "kubernetes",
        "body": [
          "disable_local_ca_jwt",
          "kubernetes_ca_cert",
          "kubernetes_host",
          "service_account_jwt",
        ],
        "open": [],
        "hidden": ["service_account_jwt"],
      }),
    },
    readConfig: {
      description: "Read configuration: GET /kubernetes/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "{mount}/config",
        "mount": "kubernetes",
      }),
    },
    deleteConfig: {
      description: "Delete configuration: DELETE /kubernetes/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfig",
        "verb": "DELETE",
        "path": "{mount}/config",
        "mount": "kubernetes",
        "open": [],
      }),
    },
    writeRoles: {
      description: "Create role: POST /kubernetes/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "The name of the role. Included in the path.",
        ),
        allowed_kubernetes_namespace_selector: z.string().optional().describe(
          "A label selector for Kubernetes namespaces in which credentials can be generated. Accepts either a JSON or YAML object. The value should be of type LabelSelector as illustrated in Sample Payload 4 and Sample Payload 5 below. If set with allowed_kubernetes_namespaces, the conditions are ORed.",
        ),
        allowed_kubernetes_namespaces: z.array(z.string()).optional().describe(
          'The list of Kubernetes namespaces this role can generate credentials for. If set to "*" all namespaces are allowed. If set with allowed_kubernetes_namespace_selector, the conditions are ORed.',
        ),
        extra_annotations: z.record(z.string(), z.unknown()).optional()
          .describe(
            "Additional annotations to apply to all generated Kubernetes objects. See the Kubernetes annotations documentation for more details on annotations.",
          ),
        extra_labels: z.record(z.string(), z.unknown()).optional().describe(
          "Additional labels to apply to all generated Kubernetes objects. See the Kubernetes labels documentation for more details on labels.",
        ),
        generated_role_rules: z.string().optional().describe(
          "The Role or ClusterRole rules to use when generating a role. Accepts either JSON or YAML formatted rules. If set, the entire chain of Kubernetes objects will be generated when credentials are requested.",
        ),
        kubernetes_role_name: z.string().optional().describe(
          "The pre-existing Role or ClusterRole to bind a generated service account to. If set, Kubernetes token, service account, and role binding objects will be created when credentials are requested. See the Kubernetes roles documentation for more details on Kubernetes roles.",
        ),
        kubernetes_role_type: z.string().optional().describe(
          "Specifies whether the Kubernetes role is a Role or ClusterRole.",
        ),
        name_template: z.string().optional().describe(
          "The name template to use when generating service accounts, roles and role bindings. If unset, a default template is used. See username templating for details on how to write a custom template.",
        ),
        service_account_name: z.string().optional().describe(
          "The pre-existing service account to generate tokens for. Mutually exclusive with all role parameters. If set, only a Kubernetes token will be created when credentials are requested. See the Kubernetes service account documentation for more details on service accounts.",
        ),
        token_default_audiences: z.array(z.string()).optional().describe(
          '<a name="token_default_audiences"></a> - The default intended audiences for generated Kubernetes tokens, specified by a comma separated string. e.g "custom-audience-0,custom-audience-1". If not set or set to "", the Kubernetes cluster default for audiences of service account tokens will be used.',
        ),
        token_default_ttl: z.union([z.string(), z.number()]).optional()
          .describe(
            'The default TTL for generated Kubernetes tokens, specified in seconds or as a Go duration format string, e.g. "1h". If not set or set to 0, the system default will be used.',
          ),
        token_max_ttl: z.union([z.string(), z.number()]).optional().describe(
          'The maximum TTL for generated Kubernetes tokens, specified in seconds or as a Go duration format string, e.g. "1h". If not set or set to 0, the system default will be used.',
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
        "path": "{mount}/roles/{name}",
        "mount": "kubernetes",
        "body": [
          "allowed_kubernetes_namespace_selector",
          "allowed_kubernetes_namespaces",
          "extra_annotations",
          "extra_labels",
          "generated_role_rules",
          "kubernetes_role_name",
          "kubernetes_role_type",
          "name_template",
          "service_account_name",
          "token_default_audiences",
          "token_default_ttl",
          "token_max_ttl",
        ],
        "open": [],
      }),
    },
    readRoles: {
      description: "Read role: GET /kubernetes/roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "readRoles",
        "verb": "GET",
        "path": "{mount}/roles/{name}",
        "mount": "kubernetes",
      }),
    },
    listRoles: {
      description: "List roles: LIST /kubernetes/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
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
        "name": "listRoles",
        "verb": "LIST",
        "path": "{mount}/roles",
        "mount": "kubernetes",
        "query": ["after", "limit"],
      }),
    },
    listRolesViaGet: {
      description: "List roles: GET /kubernetes/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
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
        "name": "listRolesViaGet",
        "verb": "GET",
        "path": "{mount}/roles",
        "mount": "kubernetes",
        "query": ["after", "limit"],
        "always": { "list": "true" },
      }),
    },
    deleteRoles: {
      description: "Delete role: DELETE /kubernetes/roles/:role.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        role: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "deleteRoles",
        "verb": "DELETE",
        "path": "{mount}/roles/{role}",
        "mount": "kubernetes",
        "open": [],
      }),
    },
    writeCreds: {
      description: "Generate credentials: POST /kubernetes/creds/:role.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kubernetes").describe(
          "Where the engine is mounted.",
        ),
        role: z.string().describe(
          "Name of the role to generate credentials for.",
        ),
        audiences: z.array(z.string()).optional().describe(
          'A comma separated string containing the intended audiences of the generated Kubernetes service account the token, e.g. "custom-audience-0,custom-audience-1". If not set or set to "", the token_default_audiences will be used.',
        ),
        cluster_role_binding: z.boolean().optional().describe(
          "If true, generate a ClusterRoleBinding to grant permissions across the whole cluster instead of within a namespace. Requires the OpenBao role to have kubernetes_role_type set to ClusterRole.",
        ),
        kubernetes_namespace: z.string().optional().describe(
          'The name of the Kubernetes namespace in which to generate the credentials. Optional if the OpenBao role is configured with a single namespace that is not "*"; required otherwise.',
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          'The TTL of the generated Kubernetes service account token, specified in seconds or as a Go duration format string, e.g. "1h". The TTL returned may be different from the TTL specified due to limits specified in Kubernetes, OpenBao system-wide controls, or role-specific controls.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCreds",
        "verb": "POST",
        "path": "{mount}/creds/{role}",
        "mount": "kubernetes",
        "body": [
          "audiences",
          "cluster_role_binding",
          "kubernetes_namespace",
          "ttl",
        ],
        "open": ["service_account_name", "service_account_namespace"],
      }),
    },
  },
};
