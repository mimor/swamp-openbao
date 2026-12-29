/**
 * `@mimor/openbao/system/access` works on who may do what: policies, capabilities, namespaces, locked users and control groups.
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

/** Behavior definition of `@mimor/openbao/system/access`. */
export const behavior = {
  type: "@mimor/openbao/system/access",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeCapabilitiesAccessor: {
      description:
        "Query token accessor capabilities: POST /sys/capabilities-accessor.",
      kind: "action" as const,
      arguments: z.object({
        accessor: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Accessor of the token for which capabilities are being queried.",
        ),
        path: z.array(z.string()).optional().describe("Use 'paths' instead."),
        paths: z.array(z.string()).optional().describe(
          "Documented as required. Paths on which capabilities are being queried.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCapabilitiesAccessor",
        "verb": "POST",
        "path": "sys/capabilities-accessor",
        "body": ["accessor", "path", "paths"],
        "hidden": ["accessor"],
      }),
    },
    writeCapabilitiesSelf: {
      description: "Query self capabilities: POST /sys/capabilities-self.",
      kind: "action" as const,
      arguments: z.object({
        path: z.array(z.string()).optional().describe("Use 'paths' instead."),
        paths: z.array(z.string()).optional().describe(
          "Documented as required. Paths on which capabilities are being queried.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCapabilitiesSelf",
        "verb": "POST",
        "path": "sys/capabilities-self",
        "body": ["path", "paths"],
      }),
    },
    writeCapabilities: {
      description: "Query token capabilities: POST /sys/capabilities.",
      kind: "action" as const,
      arguments: z.object({
        path: z.array(z.string()).optional().describe("Use 'paths' instead."),
        paths: z.array(z.string()).optional().describe(
          "Documented as required. Paths on which capabilities are being queried.",
        ),
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Token for which capabilities are being queried.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCapabilities",
        "verb": "POST",
        "path": "sys/capabilities",
        "body": ["path", "paths", "token"],
        "hidden": ["token"],
      }),
    },
    controlGroupAuthorize: {
      description:
        "Authorize control group request: POST /sys/control-group/authorize.",
      kind: "action" as const,
      arguments: z.object({
        accessor: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The accessor for the control group wrapping token.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "controlGroupAuthorize",
        "verb": "POST",
        "path": "sys/control-group/authorize",
        "body": ["accessor"],
        "hidden": ["accessor"],
      }),
    },
    controlGroupRequest: {
      description:
        "Check control group request status: POST /sys/control-group/request.",
      kind: "action" as const,
      arguments: z.object({
        accessor: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The accessor for the control group wrapping token.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "controlGroupRequest",
        "verb": "POST",
        "path": "sys/control-group/request",
        "body": ["accessor"],
        "closed": ["request_data"],
        "hidden": ["accessor"],
      }),
    },
    mfaValidate: {
      description: "Validate login MFA request: POST /sys/mfa/validate.",
      kind: "action" as const,
      arguments: z.object({
        mfa_payload: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Documented as required. A map of login MFA methodIDs to passcode credentials. MFA methodIDs are UUID strings which are used as keys of the map. The values of the map are string slices. In cases where an MFA method is configured not to use passcodes, the passcode remains an empty string.",
          ),
        mfa_request_id: z.string().optional().describe(
          "Documented as required. A unique identification of an MFA restricted login request. This can be found in the MFA requirement included in the auth response of the login request.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "mfaValidate",
        "verb": "POST",
        "path": "sys/mfa/validate",
        "body": ["mfa_payload", "mfa_request_id"],
        "hidden": ["mfa_payload"],
        "anonymous": true,
      }),
    },
    listNamespaces: {
      description: "List namespaces: LIST /sys/namespaces.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listNamespaces",
        "verb": "LIST",
        "path": "sys/namespaces",
      }),
    },
    writeNamespaces: {
      description:
        "Create namespace: POST /sys/namespaces/:path. Replaces the whole of it: what is left out goes back to its default. See patchNamespaces.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path where the namespace will be created.",
        ),
        custom_metadata: z.record(z.string(), z.unknown()).optional().describe(
          "A map of arbitrary string to string valued user-provided metadata meant to describe the namespace.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys.",
        ),
        seal: z.string().optional().describe(
          "An optional seal config document (JSON or HCL) to create a sealable namespace",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeNamespaces",
        "verb": "POST",
        "path": "sys/namespaces/{path...}",
        "body": ["custom_metadata", "pgp_keys", "seal"],
        "closed": ["key_shares", "unlock_key"],
        "once": true,
      }),
    },
    patchNamespaces: {
      description: "Patch namespace: PATCH /sys/namespaces/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the existing namespace.",
        ),
        custom_metadata: z.record(z.string(), z.unknown()).optional().describe(
          "A map of arbitrary string to string valued user-provided metadata meant to describe the namespace.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchNamespaces",
        "verb": "PATCH",
        "path": "sys/namespaces/{path...}",
        "body": ["custom_metadata"],
        "closed": ["key_shares", "unlock_key"],
      }),
    },
    deleteNamespaces: {
      description:
        "Delete namespace: DELETE /sys/namespaces/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe("Path of the namespace."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteNamespaces",
        "verb": "DELETE",
        "path": "sys/namespaces/{path...}",
        "confirm": "path",
      }),
    },
    deleteNamespacesDeleteSealed: {
      description:
        "Delete sealed namespace: DELETE /sys/namespaces/:path/delete-sealed. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe("Path of the namespace."),
        force: z.boolean().optional().describe(
          "if set to true, will also recursively delete any child namespaces.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteNamespacesDeleteSealed",
        "verb": "DELETE",
        "path": "sys/namespaces/{path...}/delete-sealed",
        "query": ["force"],
        "confirm": "path",
      }),
    },
    readNamespaces: {
      description: "Read namespace information: GET /sys/namespaces/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe("Path of the namespace."),
        ...common,
      }),
      execute: run({
        "name": "readNamespaces",
        "verb": "GET",
        "path": "sys/namespaces/{path...}",
        "closed": ["key_shares", "unlock_key"],
      }),
    },
    readNamespacesSealStatus: {
      description:
        "Read namespace seal status (sealable namespaces only): GET /sys/namespaces/:path/seal-status.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe("Path of the namespace."),
        ...common,
      }),
      execute: run({
        "name": "readNamespacesSealStatus",
        "verb": "GET",
        "path": "sys/namespaces/{path...}/seal-status",
      }),
    },
    namespacesUnseal: {
      description:
        "Unseal a namespace (sealable namespaces only): PUT /sys/namespaces/:path/unseal.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe("Path of the namespace."),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies a single namespace unseal key share.",
        ),
        reset: z.boolean().optional().describe(
          "Specifies whether to reset an unseal process progress.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "namespacesUnseal",
        "verb": "PUT",
        "path": "sys/namespaces/{path...}/unseal",
        "body": ["key", "reset"],
        "hidden": ["key"],
      }),
    },
    namespacesSeal: {
      description:
        "Seal a namespace (sealable namespaces only): PUT /sys/namespaces/:path/seal. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe("Path of the namespace."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "namespacesSeal",
        "verb": "PUT",
        "path": "sys/namespaces/{path...}/seal",
        "body": [],
        "open": [],
        "confirm": "path",
      }),
    },
    writePoliciesPassword: {
      description:
        "Create/Update password policy: POST /sys/policies/password/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the password policy to create. This is specified as part of the request URL.",
        ),
        policy: z.string().optional().describe(
          "Documented as required. Specifies the password policy document. This can be base64-encoded to avoid string escaping. See Password Policy Syntax for details on password policy definitions.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writePoliciesPassword",
        "verb": "POST",
        "path": "sys/policies/password/{name}",
        "body": ["policy"],
        "open": [],
      }),
    },
    listPoliciesPassword: {
      description: "List password policies: LIST /sys/policies/password.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listPoliciesPassword",
        "verb": "LIST",
        "path": "sys/policies/password",
      }),
    },
    listPoliciesPasswordViaGet: {
      description: "List password policies: GET /sys/policies/password.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listPoliciesPasswordViaGet",
        "verb": "GET",
        "path": "sys/policies/password",
        "always": { "list": "true" },
      }),
    },
    readPoliciesPassword: {
      description: "Read password policy: GET /sys/policies/password/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the password policy to retrieve. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPoliciesPassword",
        "verb": "GET",
        "path": "sys/policies/password/{name}",
      }),
    },
    deletePoliciesPassword: {
      description:
        "Delete password policy: DELETE /sys/policies/password/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the password policy to delete. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deletePoliciesPassword",
        "verb": "DELETE",
        "path": "sys/policies/password/{name}",
        "open": [],
      }),
    },
    readPoliciesPasswordGenerate: {
      description:
        "Generate password from password policy: GET /sys/policies/password/:name/generate.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the password policy to generate a password from. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPoliciesPasswordGenerate",
        "verb": "GET",
        "path": "sys/policies/password/{name}/generate",
        "closed": ["password"],
      }),
    },
    listPoliciesAcl: {
      description: "List ACL policies: LIST /sys/policies/acl.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listPoliciesAcl",
        "verb": "LIST",
        "path": "sys/policies/acl",
      }),
    },
    listPoliciesAclByPrefix: {
      description: "List ACL policies: LIST /sys/policies/acl/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listPoliciesAclByPrefix",
        "verb": "LIST",
        "path": "sys/policies/acl/{prefix...}?",
      }),
    },
    listPoliciesDetailedAcl: {
      description: "List ACL policies: LIST /sys/policies/detailed/acl.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listPoliciesDetailedAcl",
        "verb": "LIST",
        "path": "sys/policies/detailed/acl",
      }),
    },
    listPoliciesDetailedAclByPrefix: {
      description:
        "List ACL policies: LIST /sys/policies/detailed/acl/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listPoliciesDetailedAclByPrefix",
        "verb": "LIST",
        "path": "sys/policies/detailed/acl/{prefix...}?",
      }),
    },
    readPoliciesAcl: {
      description: "Read ACL policy: GET /sys/policies/acl/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to retrieve. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPoliciesAcl",
        "verb": "GET",
        "path": "sys/policies/acl/{name}",
      }),
    },
    writePoliciesAcl: {
      description:
        "Create/Update/Patch ACL policy {#createupdate-acl-policy}: POST /sys/policies/acl/:name. Replaces the whole of it: what is left out goes back to its default. See patchPoliciesAcl.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to create. This is specified as part of the request URL.",
        ),
        allow_slashes_in_identity_templates: z.boolean().optional().describe(
          "When true, allows slashes (path separators) in the output of evaluated identity templates. This occurs when entity or group metadata contains the literal value /, which can allow path traversal in the specified policy.",
        ),
        allow_wildcards_in_identity_templates: z.boolean().optional().describe(
          "When true, allows wildcards in the output of evaluated identity templates. This occurs when entity or group metadata contains reserved wildcard or glob characters (+ or *) which increase the scope of a specified policy.",
        ),
        cas: z.number().int().optional().describe(
          "Optional version of the policy to compare against before performing any modifications (check-and-set). If the existing version of the policy has cas_required=true or the cas_required=true parameter is provided on the request, the cas parameter is required.",
        ),
        cas_required: z.boolean().optional().describe(
          "Whether or not check-and-set semantics should be required on this and the next request. Note that because this is a create/update operation, this parameter needs to reset to true on every subsequent operation for continued usage. When set to true, cas becomes a required parameter. Defaults to false.",
        ),
        expiration: z.string().optional().describe(
          "Specifies an expiration time after which the policy will no longer be valid and will be removed on next load. Cannot be set in conjunction with ttl and cannot be in the past.",
        ),
        policy: z.string().optional().describe(
          "Documented as required. Specifies the policy document. This can be base64-encoded to avoid string escaping. Optional on patch commands.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies a time for which the policy will be valid and will be removed on next load. Cannot be set in conjunction with expiration.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writePoliciesAcl",
        "verb": "POST",
        "path": "sys/policies/acl/{name}",
        "body": [
          "allow_slashes_in_identity_templates",
          "allow_wildcards_in_identity_templates",
          "cas",
          "cas_required",
          "expiration",
          "policy",
          "ttl",
        ],
        "open": [],
      }),
    },
    patchPoliciesAcl: {
      description:
        "Create/Update/Patch ACL policy {#createupdate-acl-policy}: PATCH /sys/policies/acl/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to create. This is specified as part of the request URL.",
        ),
        allow_slashes_in_identity_templates: z.boolean().optional().describe(
          "When true, allows slashes (path separators) in the output of evaluated identity templates. This occurs when entity or group metadata contains the literal value /, which can allow path traversal in the specified policy.",
        ),
        allow_wildcards_in_identity_templates: z.boolean().optional().describe(
          "When true, allows wildcards in the output of evaluated identity templates. This occurs when entity or group metadata contains reserved wildcard or glob characters (+ or *) which increase the scope of a specified policy.",
        ),
        cas: z.number().int().optional().describe(
          "Optional version of the policy to compare against before performing any modifications (check-and-set). If the existing version of the policy has cas_required=true or the cas_required=true parameter is provided on the request, the cas parameter is required.",
        ),
        cas_required: z.boolean().optional().describe(
          "Whether or not check-and-set semantics should be required on this and the next request. Note that because this is a create/update operation, this parameter needs to reset to true on every subsequent operation for continued usage. When set to true, cas becomes a required parameter. Defaults to false.",
        ),
        expiration: z.string().optional().describe(
          "Specifies an expiration time after which the policy will no longer be valid and will be removed on next load. Cannot be set in conjunction with ttl and cannot be in the past.",
        ),
        policy: z.string().optional().describe(
          "Documented as required. Specifies the policy document. This can be base64-encoded to avoid string escaping. Optional on patch commands.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies a time for which the policy will be valid and will be removed on next load. Cannot be set in conjunction with expiration.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchPoliciesAcl",
        "verb": "PATCH",
        "path": "sys/policies/acl/{name}",
        "body": [
          "allow_slashes_in_identity_templates",
          "allow_wildcards_in_identity_templates",
          "cas",
          "cas_required",
          "expiration",
          "policy",
          "ttl",
        ],
        "open": [],
      }),
    },
    deletePoliciesAcl: {
      description: "Delete ACL policy: DELETE /sys/policies/acl/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to delete. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deletePoliciesAcl",
        "verb": "DELETE",
        "path": "sys/policies/acl/{name}",
        "open": [],
      }),
    },
    readPolicy: {
      description: "List policies: GET /sys/policy.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPolicy",
        "verb": "GET",
        "path": "sys/policy",
      }),
    },
    listPolicy: {
      description: "List policies: LIST /sys/policy/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listPolicy",
        "verb": "LIST",
        "path": "sys/policy/{prefix...}?",
      }),
    },
    readPolicyByName: {
      description: "Read policy: GET /sys/policy/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to retrieve. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPolicyByName",
        "verb": "GET",
        "path": "sys/policy/{name}",
      }),
    },
    writePolicy: {
      description:
        "Create/Update policy: POST /sys/policy/:name. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to create. This is specified as part of the request URL.",
        ),
        allow_slashes_in_identity_templates: z.boolean().optional().describe(
          "If set, the values substituted in for template expression in the policy definition might contain a slash ('/'). This can enable injection attacks. Only use this, if the data used by the templates is trusted. Defaults to false.",
        ),
        allow_wildcards_in_identity_templates: z.boolean().optional().describe(
          "If set, the values substituted in for template expression in the policy definition might contain a wildcard characters ('*' and '+'). This can enable injection attacks. Only use this, if the data used by the templates is trusted. Defaults to false.",
        ),
        cas: z.number().int().optional().describe(
          "Optional version of the policy to compare against before performing any modifications (check-and-set). If the existing version of the policy has cas_required=true or the cas_required=true parameter is provided on the request, the cas parameter is required.",
        ),
        cas_required: z.boolean().optional().describe(
          "Whether or not check-and-set semantics should be required on this and the next request. Note that because this is a create/update operation, this parameter needs to reset to true on every subsequent operation for continued usage. When set to true, cas becomes a required parameter. Defaults to false.",
        ),
        expiration: z.string().optional().describe(
          "Specifies an expiration time after which the policy will no longer be valid and will be removed on next load. Cannot be set in conjunction with ttl and cannot be in the past.",
        ),
        policy: z.string().optional().describe(
          "Documented as required. Specifies the policy document.",
        ),
        rules: z.string().optional().describe("The rules of the policy."),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies a time for which the policy will be valid and will be removed on next load. Cannot be set in conjunction with expiration.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writePolicy",
        "verb": "POST",
        "path": "sys/policy/{name}",
        "body": [
          "allow_slashes_in_identity_templates",
          "allow_wildcards_in_identity_templates",
          "cas",
          "cas_required",
          "expiration",
          "policy",
          "rules",
          "ttl",
        ],
        "open": [],
      }),
    },
    deletePolicy: {
      description: "Delete policy: DELETE /sys/policy/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the policy to delete. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deletePolicy",
        "verb": "DELETE",
        "path": "sys/policy/{name}",
        "open": [],
      }),
    },
    readLockedUsers: {
      description: "List locked users: GET /sys/locked-users.",
      kind: "read" as const,
      arguments: z.object({
        mount_accessor: z.string().optional().describe(
          "Specifies the identifier of the auth mount entry to which the user belongs in the namespace in which the request was made. If no mount accessor is specified, the response includes locked users in all child namespaces of the namespace in which the request was made.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readLockedUsers",
        "verb": "GET",
        "path": "sys/locked-users",
        "query": ["mount_accessor"],
      }),
    },
    lockedUsersUnlock: {
      description:
        "Unlock user: POST /sys/locked-users/:mount_accessor/unlock/:alias-identifier.",
      kind: "action" as const,
      arguments: z.object({
        mount_accessor: z.string().describe(
          "Specifies the identifier of the auth mount entry to which the user belongs",
        ),
        "alias-identifier": z.string().describe("The alias identifier."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "lockedUsersUnlock",
        "verb": "POST",
        "path": "sys/locked-users/{mount_accessor}/unlock/{alias-identifier}",
        "body": [],
        "open": [],
      }),
    },
  },
};
