/**
 * `@mimor/openbao/system` works on the server itself: mounts, policies, namespaces, leases, audit, quotas, plugins, raft, seal, rekey, rotation, wrapping, workflows and diagnosis.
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

/** Behavior definition of `@mimor/openbao/system`. */
export const behavior = {
  type: "@mimor/openbao/system",
  version: "2026.12.28.8",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeAuditHash: {
      description: "Calculate hash: POST /sys/audit-hash/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the audit device to generate hashes for. This is part of the request URL.",
        ),
        input: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the input string to hash.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeAuditHash",
        "verb": "POST",
        "path": "sys/audit-hash/{path...}",
        "body": ["input"],
        "hidden": ["input"],
      }),
    },
    readAudit: {
      description: "List enabled audit devices: GET /sys/audit.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readAudit",
        "verb": "GET",
        "path": "sys/audit",
        "closed": ["options"],
      }),
    },
    writeAudit: {
      description: "Enable audit device: POST /sys/audit/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path in which to enable the audit device. This is part of the request URL.",
        ),
        description: z.string().optional().describe(
          "Specifies a human-friendly description of the audit device.",
        ),
        local: z.boolean().optional().describe(
          "Mark the mount as a local mount, which is not replicated and is unaffected by replication.",
        ),
        options: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Specifies configuration options to pass to the audit device itself. For more details, please see the relevant page for an audit device type, under Audit Devices docs.",
          ),
        type: z.string().optional().describe(
          "Documented as required. Specifies the type of the audit device. Valid types are file, socket and syslog.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeAudit",
        "verb": "POST",
        "path": "sys/audit/{path...}",
        "body": ["description", "local", "options", "type"],
        "open": [],
        "hidden": ["options"],
      }),
    },
    deleteAudit: {
      description:
        "Disable audit device: DELETE /sys/audit/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the audit device to delete. This is part of the request URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteAudit",
        "verb": "DELETE",
        "path": "sys/audit/{path...}",
        "open": [],
        "confirm": "path",
      }),
    },
    readAuth: {
      description: "List auth methods: GET /sys/auth.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({ "name": "readAuth", "verb": "GET", "path": "sys/auth" }),
    },
    writeAuth: {
      description: "Enable auth method: POST /sys/auth/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path in which to enable the auth method. This is part of the request URL. :::danger NOTE: Use ASCII printable characters to specify the desired path. :::",
        ),
        config: z.record(z.string(), z.unknown()).optional().describe(
          'Specifies configuration options for this auth method. Its fields: default_lease_ttl (The default lease duration, specified as a string duration like "5s" or "30m"), max_lease_ttl (The maximum lease duration, specified as a string duration like "5s" or "30m"), audit_non_hmac_request_keys (List of keys that will not be HMAC\'d by audit devices in the request data object), audit_non_hmac_response_keys (List of keys that will not be HMAC\'d by audit devices in the response data object), listing_visibility (Specifies whether to show this mount in the UI-specific listing endpoint. Valid values are "unauth" or "hidden", with the default "" being equivalent to "hidden"), passthrough_request_headers (List of headers to allow and pass from the request to the plugin), allowed_response_headers (List of headers to allow, allowing a plugin to include them in the response), plugin_version (Specifies the semantic version of the plugin to use, e.g. "v1.0.0". If unspecified, the server will select any matching unversioned plugin that may have been registered, the latest versioned plugin registered, or a built-in plugin in that order of precedence), case_sensitive_alias (Whether or not the aliases returned by this auth mount should be treated case sensitively).',
        ),
        description: z.string().optional().describe(
          "Specifies a human-friendly description of the auth method.",
        ),
        external_entropy_access: z.boolean().optional().describe(
          "Whether to give the mount access to OpenBao's external entropy.",
        ),
        local: z.boolean().optional().describe(
          "Mark the mount as a local mount, which is not replicated and is unaffected by replication.",
        ),
        options: z.record(z.string(), z.unknown()).optional().describe(
          "The options to pass into the backend. Should be a json object with string keys and values.",
        ),
        plugin_name: z.string().optional().describe(
          "Name of the auth plugin to use based from the name in the plugin catalog.",
        ),
        seal_wrap: z.boolean().optional().describe(
          "Whether to turn on seal wrapping for the mount.",
        ),
        type: z.string().optional().describe(
          'Documented as required. Specifies the name of the authentication method type, such as "github" or "token".',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeAuth",
        "verb": "POST",
        "path": "sys/auth/{path...}",
        "body": [
          "config",
          "description",
          "external_entropy_access",
          "local",
          "options",
          "plugin_name",
          "seal_wrap",
          "type",
        ],
        "open": [],
      }),
    },
    readAuthByPath: {
      description: "Read auth method configuration: GET /sys/auth/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe(
          'The path to mount to. Cannot be delimited. Example: "user"',
        ),
        ...common,
      }),
      execute: run({
        "name": "readAuthByPath",
        "verb": "GET",
        "path": "sys/auth/{path...}",
      }),
    },
    deleteAuth: {
      description:
        "Disable auth method: DELETE /sys/auth/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path to disable. This is part of the request URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteAuth",
        "verb": "DELETE",
        "path": "sys/auth/{path...}",
        "open": [],
        "confirm": "path",
      }),
    },
    readAuthTune: {
      description: "Read auth method tuning: GET /sys/auth/:path/tune.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe("Specifies the path in which to tune."),
        ...common,
      }),
      execute: run({
        "name": "readAuthTune",
        "verb": "GET",
        "path": "sys/auth/{path...}/tune",
      }),
    },
    writeAuthTune: {
      description: "Tune auth method: POST /sys/auth/:path/tune.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Tune the configuration parameters for an auth path.",
        ),
        allowed_response_headers: z.array(z.string()).optional().describe(
          "List of headers to allow, allowing a plugin to include them in the response.",
        ),
        audit_non_hmac_request_keys: z.array(z.string()).optional().describe(
          "Specifies the list of keys that will not be HMAC'd by audit devices in the request data object.",
        ),
        audit_non_hmac_response_keys: z.array(z.string()).optional().describe(
          "Specifies the list of keys that will not be HMAC'd by audit devices in the response data object.",
        ),
        case_sensitive_alias: z.boolean().optional().describe(
          "Whether or not the aliases returned by this auth mount should be treated case sensitively. Before changing this value, please read this guide. :::warning Case-insensitive matching may lead to unprivileged users being able to impersonate privileged users.",
        ),
        default_lease_ttl: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the default time-to-live. If set on a specific auth path, this overrides the global default.",
          ),
        description: z.string().optional().describe(
          "Specifies the description of the mount. This overrides the current stored value, if any.",
        ),
        listing_visibility: z.string().optional().describe(
          'Specifies whether to show this mount in the UI-specific listing endpoint. Valid values are "unauth" or "hidden", with the default "" being equivalent to "hidden".',
        ),
        max_lease_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum time-to-live. If set on a specific auth path, this overrides the global default.",
        ),
        options: z.record(z.string(), z.unknown()).optional().describe(
          "The options to pass into the backend. Should be a json object with string keys and values.",
        ),
        passthrough_request_headers: z.array(z.string()).optional().describe(
          "List of headers to allow and pass from the request to the plugin.",
        ),
        plugin_version: z.string().optional().describe(
          'Specifies the semantic version of the plugin to use, e.g. "v1.0.0". Changes will not take effect until the mount is reloaded.',
        ),
        token_type: z.string().optional().describe(
          "Specifies the type of tokens that should be returned by the mount. The following values are available:",
        ),
        user_lockout_config: z.record(z.string(), z.unknown()).optional()
          .describe(
            'Specifies the user lockout configuration for the mount. Its fields: lockout_threshold (Specifies the number of failed login attempts after which the user is locked out, specified as a string like "15"), lockout_duration (Specifies the duration for which an user will be locked out, specified as a string duration like "5s" or "30m"), lockout_counter_reset_duration (Specifies the duration after which the lockout counter is reset with no failed login attempts, specified as a string duration like "5s" or "30m"), lockout_disable (Disables the user lockout feature for this mount if set to true).',
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeAuthTune",
        "verb": "POST",
        "path": "sys/auth/{path...}/tune",
        "body": [
          "allowed_response_headers",
          "audit_non_hmac_request_keys",
          "audit_non_hmac_response_keys",
          "case_sensitive_alias",
          "default_lease_ttl",
          "description",
          "listing_visibility",
          "max_lease_ttl",
          "options",
          "passthrough_request_headers",
          "plugin_version",
          "token_type",
          "user_lockout_config",
        ],
        "open": [],
      }),
    },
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
    readConfigAuditingRequestHeaders: {
      description:
        "Read all audited request headers: GET /sys/config/auditing/request-headers.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readConfigAuditingRequestHeaders",
        "verb": "GET",
        "path": "sys/config/auditing/request-headers",
      }),
    },
    readConfigAuditingRequestHeadersByName: {
      description:
        "Read single audit request header: GET /sys/config/auditing/request-headers/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the request header to query. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigAuditingRequestHeadersByName",
        "verb": "GET",
        "path": "sys/config/auditing/request-headers/{name}",
      }),
    },
    writeConfigAuditingRequestHeaders: {
      description:
        "Create/Update audit request header: POST /sys/config/auditing/request-headers/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        hmac: z.boolean().optional().describe(
          "Specifies if this header's value should be HMAC'ed in the audit logs.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigAuditingRequestHeaders",
        "verb": "POST",
        "path": "sys/config/auditing/request-headers/{name}",
        "body": ["hmac"],
        "open": [],
      }),
    },
    deleteConfigAuditingRequestHeaders: {
      description:
        "Delete audit request header: DELETE /sys/config/auditing/request-headers/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigAuditingRequestHeaders",
        "verb": "DELETE",
        "path": "sys/config/auditing/request-headers/{name}",
        "open": [],
      }),
    },
    readConfigCors: {
      description: "Read CORS settings: GET /sys/config/cors.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readConfigCors",
        "verb": "GET",
        "path": "sys/config/cors",
      }),
    },
    writeConfigCors: {
      description:
        "Configure CORS settings: POST /sys/config/cors. Replaces the whole of it: what is left out goes back to its default. It always switches CORS on.",
      kind: "action" as const,
      arguments: z.object({
        allow_credentials: z.boolean().optional().describe(
          'A boolean, specifying whether credentials (e.g. kerberos negotiation) are permitted on cross-origin requests. This adds the "Access-Control-Allow-Credentials: true" header on responses.',
        ),
        allowed_headers: z.array(z.string()).optional().describe(
          "A comma-delimited string or array of strings specifying headers that are permitted to be on cross-origin requests. Headers set via this parameter will be appended to the list of headers that OpenBao allows by default.",
        ),
        allowed_origins: z.array(z.string()).optional().describe(
          "Documented as required. A wildcard (*), comma-delimited string, or array of strings specifying the origins that are permitted to make cross-origin requests.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigCors",
        "verb": "POST",
        "path": "sys/config/cors",
        "body": ["allow_credentials", "allowed_headers", "allowed_origins"],
        "open": [],
      }),
    },
    deleteConfigCors: {
      description: "Delete CORS settings: DELETE /sys/config/cors.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteConfigCors",
        "verb": "DELETE",
        "path": "sys/config/cors",
        "open": [],
      }),
    },
    readConfigStateSanitized: {
      description:
        "Get sanitized configuration state: GET /sys/config/state/sanitized.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readConfigStateSanitized",
        "verb": "GET",
        "path": "sys/config/state/sanitized",
      }),
    },
    readConfigUiHeaders: {
      description: "Read UI settings: GET /sys/config/ui/headers/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the custom header."),
        multivalue: z.boolean().optional().describe(
          "Returns multiple values if true.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigUiHeaders",
        "verb": "GET",
        "path": "sys/config/ui/headers/{name}",
        "query": ["multivalue"],
      }),
    },
    writeConfigUiHeaders: {
      description: "Configure UI headers: POST /sys/config/ui/headers/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          '<a name="name"></a> – The name of the custom header.',
        ),
        multivalue: z.boolean().optional().describe(
          "Returns multiple values if true",
        ),
        values: z.array(z.string()).optional().describe(
          "Documented as required. The values to be returned from the header.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigUiHeaders",
        "verb": "POST",
        "path": "sys/config/ui/headers/{name}",
        "body": ["multivalue", "values"],
        "open": [],
      }),
    },
    deleteConfigUiHeaders: {
      description: "Delete a UI header: DELETE /sys/config/ui/headers/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigUiHeaders",
        "verb": "DELETE",
        "path": "sys/config/ui/headers/{name}",
        "open": [],
      }),
    },
    listConfigUiHeaders: {
      description: "List UI headers: LIST /sys/config/ui/headers.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listConfigUiHeaders",
        "verb": "LIST",
        "path": "sys/config/ui/headers",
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
    decodeToken: {
      description: "POST /sys/decode-token.",
      kind: "action" as const,
      arguments: z.object({
        encoded_token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the encoded token.",
        ),
        otp: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the otp code for decode.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "decodeToken",
        "verb": "POST",
        "path": "sys/decode-token",
        "body": ["encoded_token", "otp"],
        "closed": ["token"],
        "hidden": ["encoded_token", "otp"],
        "anonymous": true,
      }),
    },
    listExternalKeysConfigs: {
      description: "List configs: LIST /sys/external-keys/configs.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listExternalKeysConfigs",
        "verb": "LIST",
        "path": "sys/external-keys/configs",
      }),
    },
    writeExternalKeysConfigs: {
      description:
        "Create/Update/Patch config: POST /sys/external-keys/configs/:name. Replaces the whole of it: what is left out goes back to its default. See patchExternalKeysConfigs.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the config. This is specified as part of the request URL.",
        ),
        plugin: z.string().optional().describe(
          'Documented as required. Specifies the name of the KMS plugin to use, e.g., "transit" or "pkcs11". This corresponds to the name the plugin is declared under within the server configuration, or some constant identifier if the plugin is built-in.',
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeExternalKeysConfigs",
        "verb": "POST",
        "path": "sys/external-keys/configs/{name}",
        "body": ["plugin", "verify"],
        "open": ["plugin"],
      }),
    },
    putExternalKeysConfigs: {
      description:
        "Create/Update/Patch config: PUT /sys/external-keys/configs/:name. Replaces the whole of it: what is left out goes back to its default. See patchExternalKeysConfigs.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the config. This is specified as part of the request URL.",
        ),
        plugin: z.string().optional().describe(
          'Documented as required. Specifies the name of the KMS plugin to use, e.g., "transit" or "pkcs11". This corresponds to the name the plugin is declared under within the server configuration, or some constant identifier if the plugin is built-in.',
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "putExternalKeysConfigs",
        "verb": "PUT",
        "path": "sys/external-keys/configs/{name}",
        "body": ["plugin", "verify"],
        "open": ["plugin"],
      }),
    },
    patchExternalKeysConfigs: {
      description:
        "Create/Update/Patch config: PATCH /sys/external-keys/configs/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the config. This is specified as part of the request URL.",
        ),
        plugin: z.string().optional().describe(
          'Documented as required. Specifies the name of the KMS plugin to use, e.g., "transit" or "pkcs11". This corresponds to the name the plugin is declared under within the server configuration, or some constant identifier if the plugin is built-in.',
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchExternalKeysConfigs",
        "verb": "PATCH",
        "path": "sys/external-keys/configs/{name}",
        "body": ["plugin", "verify"],
        "open": ["plugin"],
      }),
    },
    readExternalKeysConfigs: {
      description: "Read config: GET /sys/external-keys/configs/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        ...common,
      }),
      execute: run({
        "name": "readExternalKeysConfigs",
        "verb": "GET",
        "path": "sys/external-keys/configs/{name}",
        "open": ["plugin"],
      }),
    },
    deleteExternalKeysConfigs: {
      description:
        "Delete config: DELETE /sys/external-keys/configs/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteExternalKeysConfigs",
        "verb": "DELETE",
        "path": "sys/external-keys/configs/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    listExternalKeysConfigsKeys: {
      description:
        "List keys: LIST /sys/external-keys/configs/:config_name/keys.",
      kind: "list" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        ...common,
      }),
      execute: run({
        "name": "listExternalKeysConfigsKeys",
        "verb": "LIST",
        "path": "sys/external-keys/configs/{config_name}/keys",
      }),
    },
    writeExternalKeysConfigsKeys: {
      description:
        "Create/Update/Patch key: POST /sys/external-keys/configs/:config_name/keys/:key_name. Replaces the whole of it: what is left out goes back to its default. See patchExternalKeysConfigsKeys.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe(
          "Specifies the name of the containing config. This is specified as part of the request URL.",
        ),
        key_name: z.string().describe(
          "Specifies the name of the key. This is specified as part of the request URL.",
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeExternalKeysConfigsKeys",
        "verb": "POST",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "body": ["verify"],
        "open": [],
      }),
    },
    putExternalKeysConfigsKeys: {
      description:
        "Create/Update/Patch key: PUT /sys/external-keys/configs/:config_name/keys/:key_name. Replaces the whole of it: what is left out goes back to its default. See patchExternalKeysConfigsKeys.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe(
          "Specifies the name of the containing config. This is specified as part of the request URL.",
        ),
        key_name: z.string().describe(
          "Specifies the name of the key. This is specified as part of the request URL.",
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "putExternalKeysConfigsKeys",
        "verb": "PUT",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "body": ["verify"],
        "open": [],
      }),
    },
    patchExternalKeysConfigsKeys: {
      description:
        "Create/Update/Patch key: PATCH /sys/external-keys/configs/:config_name/keys/:key_name.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe(
          "Specifies the name of the containing config. This is specified as part of the request URL.",
        ),
        key_name: z.string().describe(
          "Specifies the name of the key. This is specified as part of the request URL.",
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchExternalKeysConfigsKeys",
        "verb": "PATCH",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "body": ["verify"],
        "open": [],
      }),
    },
    readExternalKeysConfigsKeys: {
      description:
        "Read key: GET /sys/external-keys/configs/:config_name/keys/:key_name.",
      kind: "read" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        ...common,
      }),
      execute: run({
        "name": "readExternalKeysConfigsKeys",
        "verb": "GET",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
      }),
    },
    deleteExternalKeysConfigsKeys: {
      description:
        "Delete key: DELETE /sys/external-keys/configs/:config_name/keys/:key_name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat key_name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteExternalKeysConfigsKeys",
        "verb": "DELETE",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "open": [],
        "confirm": "key_name",
      }),
    },
    listExternalKeysConfigsKeysGrants: {
      description:
        "List grants: LIST /sys/external-keys/configs/:config_name/keys/:key_name/grants.",
      kind: "list" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        ...common,
      }),
      execute: run({
        "name": "listExternalKeysConfigsKeysGrants",
        "verb": "LIST",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants",
      }),
    },
    writeExternalKeysConfigsKeysGrants: {
      description:
        "Create grant: POST /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        "mount-path": z.string().describe("The mount path."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeExternalKeysConfigsKeysGrants",
        "verb": "POST",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants/{mount-path...}",
        "body": [],
        "open": [],
      }),
    },
    putExternalKeysConfigsKeysGrants: {
      description:
        "Create grant: PUT /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        "mount-path": z.string().describe("The mount path."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "putExternalKeysConfigsKeysGrants",
        "verb": "PUT",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants/{mount-path...}",
        "body": [],
        "open": [],
      }),
    },
    deleteExternalKeysConfigsKeysGrants: {
      description:
        "Delete grant: DELETE /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        "mount-path": z.string().describe("The mount path."),
        ...common,
      }),
      execute: run({
        "name": "deleteExternalKeysConfigsKeysGrants",
        "verb": "DELETE",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants/{mount-path...}",
        "open": [],
      }),
    },
    readGenerateRecoveryTokenAttempt: {
      description:
        "Read recovery token generation progress: GET /sys/generate-recovery-token/attempt.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readGenerateRecoveryTokenAttempt",
        "verb": "GET",
        "path": "sys/generate-recovery-token/attempt",
        "closed": ["encoded_token", "encoded_root_token", "otp"],
        "anonymous": true,
      }),
    },
    writeGenerateRecoveryTokenAttempt: {
      description:
        "Start recovery token generation: POST /sys/generate-recovery-token/attempt.",
      kind: "action" as const,
      arguments: z.object({
        pgp_key: z.string().optional().describe(
          "Specifies a base64-encoded PGP public key. The raw bytes of the token will be encrypted with this value before being returned to the final unseal key provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGenerateRecoveryTokenAttempt",
        "verb": "POST",
        "path": "sys/generate-recovery-token/attempt",
        "body": ["pgp_key"],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
        "anonymous": true,
      }),
    },
    deleteGenerateRecoveryTokenAttempt: {
      description:
        "Cancel recovery token generation: DELETE /sys/generate-recovery-token/attempt.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteGenerateRecoveryTokenAttempt",
        "verb": "DELETE",
        "path": "sys/generate-recovery-token/attempt",
        "open": [],
        "anonymous": true,
      }),
    },
    generateRecoveryTokenUpdate: {
      description:
        "Provide key share to generate recovery token: POST /sys/generate-recovery-token/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root key share.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the attempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, generateRecoveryTokenUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "generateRecoveryTokenUpdate",
        "verb": "POST",
        "path": "sys/generate-recovery-token/update",
        "body": ["key", "nonce"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readGenerateRootTokenAttempt: {
      description:
        "Read root token generation progress: GET /sys/generate-root-token/attempt.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readGenerateRootTokenAttempt",
        "verb": "GET",
        "path": "sys/generate-root-token/attempt",
        "closed": ["encoded_token", "encoded_root_token", "otp"],
      }),
    },
    writeGenerateRootTokenAttempt: {
      description:
        "Start root token generation: POST /sys/generate-root-token/attempt.",
      kind: "action" as const,
      arguments: z.object({
        otp: z.string().meta({ sensitive: true }).optional().describe(
          "One-time password for encoding the root token.",
        ),
        pgp_key: z.string().optional().describe(
          "Specifies a base64-encoded PGP public key. The raw bytes of the token will be encrypted with this value before being returned to the final unseal key provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGenerateRootTokenAttempt",
        "verb": "POST",
        "path": "sys/generate-root-token/attempt",
        "body": ["otp", "pgp_key"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["otp"],
        "once": true,
      }),
    },
    deleteGenerateRootTokenAttempt: {
      description:
        "Cancel root token generation: DELETE /sys/generate-root-token/attempt.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteGenerateRootTokenAttempt",
        "verb": "DELETE",
        "path": "sys/generate-root-token/attempt",
        "open": [],
      }),
    },
    generateRootTokenUpdate: {
      description:
        "Provide key share to generate root token: POST /sys/generate-root-token/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root key share.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the attempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, generateRootTokenUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "generateRootTokenUpdate",
        "verb": "POST",
        "path": "sys/generate-root-token/update",
        "body": ["key", "nonce"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
      }),
    },
    readGenerateRootAttempt: {
      description:
        "Read root generation progress: GET /sys/generate-root/attempt.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readGenerateRootAttempt",
        "verb": "GET",
        "path": "sys/generate-root/attempt",
        "closed": ["encoded_token", "encoded_root_token", "otp"],
        "anonymous": true,
      }),
    },
    writeGenerateRootAttempt: {
      description:
        "Start root token generation: POST /sys/generate-root/attempt.",
      kind: "action" as const,
      arguments: z.object({
        pgp_key: z.string().optional().describe(
          "Specifies a base64-encoded PGP public key. The raw bytes of the token will be encrypted with this value before being returned to the final unseal key provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGenerateRootAttempt",
        "verb": "POST",
        "path": "sys/generate-root/attempt",
        "body": ["pgp_key"],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
        "anonymous": true,
      }),
    },
    deleteGenerateRootAttempt: {
      description: "Cancel root generation: DELETE /sys/generate-root/attempt.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteGenerateRootAttempt",
        "verb": "DELETE",
        "path": "sys/generate-root/attempt",
        "open": [],
        "anonymous": true,
      }),
    },
    generateRootUpdate: {
      description:
        "Provide key share to generate root: POST /sys/generate-root/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root key share.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the attempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, generateRootUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "generateRootUpdate",
        "verb": "POST",
        "path": "sys/generate-root/update",
        "body": ["key", "nonce"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readHaStatus: {
      description: "HA status: GET /sys/ha-status.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readHaStatus",
        "verb": "GET",
        "path": "sys/ha-status",
      }),
    },
    checkHealth: {
      description: "Read health information: HEAD /sys/health.",
      kind: "read" as const,
      arguments: z.object({
        standbyok: z.boolean().optional().describe(
          "Specifies if being a standby should still return the active status code instead of the standby status code. This is useful when OpenBao is behind a non-configurable load balancer that just wants a 200-level response.",
        ),
        activecode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for an active node.",
        ),
        standbycode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a standby node.",
        ),
        sealedcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a sealed node.",
        ),
        uninitcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a uninitialized node.",
        ),
        ...common,
      }),
      execute: run({
        "name": "checkHealth",
        "verb": "HEAD",
        "path": "sys/health",
        "query": [
          "standbyok",
          "activecode",
          "standbycode",
          "sealedcode",
          "uninitcode",
        ],
        "anonymous": true,
        "answers": [429, 472, 473, 501, 503],
        "statuses": ["activecode", "standbycode", "sealedcode", "uninitcode"],
      }),
    },
    readHealth: {
      description: "Read health information: GET /sys/health.",
      kind: "read" as const,
      arguments: z.object({
        standbyok: z.boolean().optional().describe(
          "Specifies if being a standby should still return the active status code instead of the standby status code. This is useful when OpenBao is behind a non-configurable load balancer that just wants a 200-level response.",
        ),
        activecode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for an active node.",
        ),
        standbycode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a standby node.",
        ),
        sealedcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a sealed node.",
        ),
        uninitcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a uninitialized node.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readHealth",
        "verb": "GET",
        "path": "sys/health",
        "query": [
          "standbyok",
          "activecode",
          "standbycode",
          "sealedcode",
          "uninitcode",
        ],
        "anonymous": true,
        "answers": [429, 472, 473, 501, 503],
        "statuses": ["activecode", "standbycode", "sealedcode", "uninitcode"],
      }),
    },
    readHostInfo: {
      description: "Collect host information: GET /sys/host-info.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readHostInfo",
        "verb": "GET",
        "path": "sys/host-info",
      }),
    },
    readInFlightReq: {
      description:
        "Collect In-Flight request information: GET /sys/in-flight-req.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInFlightReq",
        "verb": "GET",
        "path": "sys/in-flight-req",
      }),
    },
    readInit: {
      description: "Read initialization status: GET /sys/init.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInit",
        "verb": "GET",
        "path": "sys/init",
        "anonymous": true,
      }),
    },
    writeInit: {
      description: "Start initialization: POST /sys/init. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        recovery_pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output recovery keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as recovery_shares. This is only available when using Auto Unseal.",
        ),
        recovery_shares: z.number().int().optional().describe(
          "Specifies the number of shares to split the recovery key into. This is only available when using Auto Unseal.",
        ),
        recovery_threshold: z.number().int().optional().describe(
          "Specifies the number of shares required to reconstruct the recovery key. This must be less than or equal to recovery_shares. This is only available when using Auto Unseal.",
        ),
        root_token_pgp_key: z.string().optional().describe(
          "Specifies a PGP public key used to encrypt the initial root token. The key must be base64-encoded from its original binary representation.",
        ),
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the root key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the root key. This must be less than or equal to secret_shares. Additionally, the following options are only supported using Auto Unseal:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeInit.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeInit",
        "verb": "POST",
        "path": "sys/init",
        "body": [
          "pgp_keys",
          "recovery_pgp_keys",
          "recovery_shares",
          "recovery_threshold",
          "root_token_pgp_key",
          "secret_shares",
          "secret_threshold",
        ],
        "open": [],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readInternalInspectRequest: {
      description: "GET /sys/internal/inspect/request.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalInspectRequest",
        "verb": "GET",
        "path": "sys/internal/inspect/request",
        "open": [],
      }),
    },
    readInternalInspectRouterRoot: {
      description: "Root: GET /sys/internal/inspect/router/root.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalInspectRouterRoot",
        "verb": "GET",
        "path": "sys/internal/inspect/router/root",
      }),
    },
    readInternalInspectRouterUuid: {
      description: "Mount UUID cache: GET /sys/internal/inspect/router/uuid.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalInspectRouterUuid",
        "verb": "GET",
        "path": "sys/internal/inspect/router/uuid",
      }),
    },
    readInternalInspectRouterAccessor: {
      description:
        "Mount accessor cache: GET /sys/internal/inspect/router/accessor.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalInspectRouterAccessor",
        "verb": "GET",
        "path": "sys/internal/inspect/router/accessor",
      }),
    },
    readInternalInspectRouterStorage: {
      description:
        "Storage prefix tree: GET /sys/internal/inspect/router/storage.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalInspectRouterStorage",
        "verb": "GET",
        "path": "sys/internal/inspect/router/storage",
      }),
    },
    readInternalCountersEntities: {
      description: "Entities: GET /sys/internal/counters/entities.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalCountersEntities",
        "verb": "GET",
        "path": "sys/internal/counters/entities",
      }),
    },
    readInternalCountersTokens: {
      description: "Tokens: GET /sys/internal/counters/tokens.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalCountersTokens",
        "verb": "GET",
        "path": "sys/internal/counters/tokens",
      }),
    },
    readInternalSpecsOpenapi: {
      description: "Get OpenAPI document: GET /sys/internal/specs/openapi.",
      kind: "read" as const,
      arguments: z.object({
        generic_mount_paths: z.boolean().optional().describe(
          "Used to specify whether to use generic mount paths. If set, the mount paths will be replaced with a dynamic parameter: {mountPath}",
        ),
        ...common,
      }),
      execute: run({
        "name": "readInternalSpecsOpenapi",
        "verb": "GET",
        "path": "sys/internal/specs/openapi",
        "query": ["generic_mount_paths"],
      }),
    },
    readInternalUiMounts: {
      description: "Get available visible mounts: GET /sys/internal/ui/mounts.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalUiMounts",
        "verb": "GET",
        "path": "sys/internal/ui/mounts",
      }),
    },
    readInternalUiMountsByPath: {
      description:
        "Get single mount details: GET /sys/internal/ui/mounts/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe("The path of the mount."),
        ...common,
      }),
      execute: run({
        "name": "readInternalUiMountsByPath",
        "verb": "GET",
        "path": "sys/internal/ui/mounts/{path...}",
      }),
    },
    readInternalUiNamespaces: {
      description: "Get namespaces: GET /sys/internal/ui/namespaces.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalUiNamespaces",
        "verb": "GET",
        "path": "sys/internal/ui/namespaces",
      }),
    },
    readInternalUiResultantAcl: {
      description: "Get resultant-acl: GET /sys/internal/ui/resultant-acl.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readInternalUiResultantAcl",
        "verb": "GET",
        "path": "sys/internal/ui/resultant-acl",
      }),
    },
    readKeyStatus: {
      description: "Get encryption key status: GET /sys/key-status.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readKeyStatus",
        "verb": "GET",
        "path": "sys/key-status",
      }),
    },
    readLeader: {
      description: "Read leader status: GET /sys/leader.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readLeader",
        "verb": "GET",
        "path": "sys/leader",
        "anonymous": true,
      }),
    },
    leasesLookup: {
      description: "Read lease: POST /sys/leases/lookup.",
      kind: "action" as const,
      arguments: z.object({
        lease_id: z.string().optional().describe(
          "Documented as required. Specifies the ID of the lease to lookup.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesLookup",
        "verb": "POST",
        "path": "sys/leases/lookup",
        "body": ["lease_id"],
      }),
    },
    listLeasesLookup: {
      description: "List leases: LIST /sys/leases/lookup/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(
          'The path to list leases under. Example: "aws/creds/deploy" By default the top.',
        ),
        ...common,
      }),
      execute: run({
        "name": "listLeasesLookup",
        "verb": "LIST",
        "path": "sys/leases/lookup/{prefix...}?",
      }),
    },
    leasesRenew: {
      description: "Renew lease: POST /sys/leases/renew.",
      kind: "action" as const,
      arguments: z.object({
        increment: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested amount of time (in seconds) to extend the lease.",
        ),
        lease_id: z.string().optional().describe(
          "Documented as required. Specifies the ID of the lease to extend. This parameter can either be specified in a json request, as shown below, or provided as a path parameter to the endpoint, like /sys/leases/revoke/:lease_id. If both are provided, the leaseID in the request json takes precedence.",
        ),
        url_lease_id: z.string().optional().describe(
          "The lease identifier to renew. This is included with a lease.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesRenew",
        "verb": "POST",
        "path": "sys/leases/renew",
        "body": ["increment", "lease_id", "url_lease_id"],
      }),
    },
    leasesRevoke: {
      description: "Revoke lease: POST /sys/leases/revoke.",
      kind: "action" as const,
      arguments: z.object({
        lease_id: z.string().optional().describe(
          "Documented as required. Specifies the ID of the lease to revoke. This parameter can either be specified in a json request, as shown below, or provided as a path parameter to the endpoint, like /sys/leases/revoke/:lease_id. If both are provided, the leaseID in the request json takes precedence.",
        ),
        sync: z.boolean().optional().describe(
          "Instead of the default behaviour of queueing the lease revocation, sync=true will revoke the lease immediately and only return once complete.",
        ),
        url_lease_id: z.string().optional().describe(
          "The lease identifier to renew. This is included with a lease.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesRevoke",
        "verb": "POST",
        "path": "sys/leases/revoke",
        "body": ["lease_id", "sync", "url_lease_id"],
        "open": [],
      }),
    },
    leasesRevokeForce: {
      description:
        "Revoke force: POST /sys/leases/revoke-force/:prefix. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        prefix: z.string().describe(
          "Specifies the prefix to revoke. This is specified as part of the URL.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat prefix.",
        ),
        ...common,
      }),
      execute: run({
        "name": "leasesRevokeForce",
        "verb": "POST",
        "path": "sys/leases/revoke-force/{prefix...}",
        "body": [],
        "open": [],
        "confirm": "prefix",
      }),
    },
    leasesRevokePrefix: {
      description:
        "Revoke prefix: POST /sys/leases/revoke-prefix/:prefix. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        prefix: z.string().describe(
          "Specifies the prefix to revoke. This is specified as part of the URL.",
        ),
        sync: z.boolean().optional().describe(
          "Instead of the default behaviour of queueing the lease revocations, sync=true will revoke the leases immediately and only return once complete.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat prefix.",
        ),
        ...common,
      }),
      execute: run({
        "name": "leasesRevokePrefix",
        "verb": "POST",
        "path": "sys/leases/revoke-prefix/{prefix...}",
        "body": ["sync"],
        "open": [],
        "confirm": "prefix",
      }),
    },
    leasesTidy: {
      description: "Tidy leases: POST /sys/leases/tidy.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesTidy",
        "verb": "POST",
        "path": "sys/leases/tidy",
        "body": [],
        "open": [],
      }),
    },
    readLeasesCount: {
      description: "Parameters: GET /sys/leases/count.",
      kind: "read" as const,
      arguments: z.object({
        type: z.string().optional().describe(
          "Documented as required. Specifies the type of lease.",
        ),
        include_child_namespaces: z.boolean().optional().describe(
          "Specifies if leases in child namespaces should be included in the result. | Method | Path | | :----- | :------------------ | | GET | /sys/leases/count |",
        ),
        ...common,
      }),
      execute: run({
        "name": "readLeasesCount",
        "verb": "GET",
        "path": "sys/leases/count",
        "query": ["type", "include_child_namespaces"],
      }),
    },
    readLeases: {
      description: "Parameters: GET /sys/leases.",
      kind: "read" as const,
      arguments: z.object({
        type: z.string().optional().describe(
          "Documented as required. Specifies the type of lease.",
        ),
        include_child_namespaces: z.boolean().optional().describe(
          "Specifies if leases in child namespaces should be included in the result",
        ),
        limit: z.string().optional().describe(
          "Specifies the maximum number of leases to return in a request. To return all results, set to none. If not set, this API will return a maximum of 10,000 leases. If not set to none and there exist more leases than limit, the response will include a warning.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readLeases",
        "verb": "GET",
        "path": "sys/leases",
        "query": ["type", "include_child_namespaces", "limit"],
      }),
    },
    writeLoggers: {
      description: "Modify verbosity level of all loggers: POST /sys/loggers.",
      kind: "action" as const,
      arguments: z.object({
        level: z.string().optional().describe(
          'Documented as required. Specifies the log verbosity level to be set for all loggers. Supported values (in order of detail) are "trace", "debug", "info", "warn", and "error".',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLoggers",
        "verb": "POST",
        "path": "sys/loggers",
        "body": ["level"],
        "open": [],
      }),
    },
    writeLoggersByName: {
      description:
        "Modify verbosity level of a single logger: POST /sys/loggers/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the logger to be modified (e.g. audit, core, expiration).",
        ),
        level: z.string().optional().describe(
          'Documented as required. Specifies the log verbosity level to be set for the provided logger. Supported values (in order of detail) are "trace", "debug", "info", "warn", and "error".',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLoggersByName",
        "verb": "POST",
        "path": "sys/loggers/{name}",
        "body": ["level"],
        "open": [],
      }),
    },
    readLoggers: {
      description: "Read verbosity level of all loggers: GET /sys/loggers.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readLoggers",
        "verb": "GET",
        "path": "sys/loggers",
        "plain": true,
      }),
    },
    readLoggersByName: {
      description:
        "Read verbosity level of a single logger: GET /sys/loggers/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the logger to be modified."),
        ...common,
      }),
      execute: run({
        "name": "readLoggersByName",
        "verb": "GET",
        "path": "sys/loggers/{name}",
        "plain": true,
      }),
    },
    deleteLoggers: {
      description:
        "Revert verbosity of all loggers to configured level: DELETE /sys/loggers.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteLoggers",
        "verb": "DELETE",
        "path": "sys/loggers",
        "open": [],
      }),
    },
    deleteLoggersByName: {
      description:
        "Revert verbosity of a single logger to configured level: DELETE /sys/loggers/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the logger to be modified (e.g. audit, core, expiration).",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteLoggersByName",
        "verb": "DELETE",
        "path": "sys/loggers/{name}",
        "open": [],
      }),
    },
    readMetrics: {
      description: "Read telemetry metrics: GET /sys/metrics.",
      kind: "read" as const,
      arguments: z.object({
        format: z.string().optional().describe(
          "Specifies the format used for the returned metrics. The default metrics format is JSON. Setting format to prometheus will return the metrics in Prometheus format.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readMetrics",
        "verb": "GET",
        "path": "sys/metrics",
        "query": ["format"],
        "file": true,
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
    readMonitor: {
      description: "Monitor system logs: GET /sys/monitor.",
      kind: "read" as const,
      arguments: z.object({
        log_format: z.string().optional().describe(
          'Specifies the log format to emit when streaming logs. Supported values are "standard" and "json". The default is standard, if not specified.',
        ),
        log_level: z.string().optional().describe(
          "Specifies the log level to use when streaming logs. This defaults to info if not specified.",
        ),
        seconds: z.number().int().min(1).max(3600).default(10).describe(
          "How long to listen.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readMonitor",
        "verb": "GET",
        "path": "sys/monitor",
        "query": ["log_format", "log_level"],
        "file": true,
        "endless": true,
      }),
    },
    readMounts: {
      description: "List mounted secrets engines: GET /sys/mounts.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readMounts",
        "verb": "GET",
        "path": "sys/mounts",
      }),
    },
    writeMounts: {
      description: "Enable secrets engine: POST /sys/mounts/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path where the secrets engine will be mounted. This is specified as part of the URL. :::danger NOTE: Use ASCII printable characters to specify the desired path. :::",
        ),
        config: z.record(z.string(), z.unknown()).optional().describe(
          'Specifies configuration options for this mount; if set on a specific mount, values will override any global defaults (e.g. the system TTL/Max TTL). Its fields: default_lease_ttl (The default lease duration, specified as a string duration like "5s" or "30m"), max_lease_ttl (The maximum lease duration, specified as a string duration like "5s" or "30m"), audit_non_hmac_request_keys (List of keys that will not be HMAC\'d by audit devices in the request data object), audit_non_hmac_response_keys (List of keys that will not be HMAC\'d by audit devices in the response data object), listing_visibility (Specifies whether to show this mount in the UI-specific listing endpoint. Valid values are "unauth" or "hidden". If not set, behaves like "hidden"), passthrough_request_headers (List of headers to allow and pass from the request to the plugin), allowed_response_headers (List of headers to allow, allowing a plugin to include them in the response), plugin_version (Specifies the semantic version of the plugin to use, e.g. "v1.0.0". If unspecified, the server will select any matching unversioned plugin that may have been registered, the latest versioned plugin registered, or a built-in plugin in that order of precedence), force_no_cache (Disable caching).',
        ),
        description: z.string().optional().describe(
          "Specifies the human-friendly description of the mount.",
        ),
        external_entropy_access: z.boolean().optional().describe(
          "Whether to give the mount access to OpenBao's external entropy.",
        ),
        local: z.boolean().optional().describe(
          "Mark the mount as a local mount, which is not replicated and is unaffected by replication.",
        ),
        options: z.record(z.string(), z.unknown()).optional().describe(
          'Specifies mount type specific options that are passed to the backend. _Key/Value (KV)_. Its fields: version (The version of the KV to mount. Set to "2" for mount KV v2).',
        ),
        plugin_name: z.string().optional().describe(
          "Name of the plugin to mount based from the name registered in the plugin catalog.",
        ),
        seal_wrap: z.boolean().optional().describe(
          "Whether to turn on seal wrapping for the mount.",
        ),
        type: z.string().optional().describe(
          'Documented as required. Specifies the type of the backend, such as "kv".',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMounts",
        "verb": "POST",
        "path": "sys/mounts/{path...}",
        "body": [
          "config",
          "description",
          "external_entropy_access",
          "local",
          "options",
          "plugin_name",
          "seal_wrap",
          "type",
        ],
        "open": [],
      }),
    },
    deleteMounts: {
      description:
        "Disable secrets engine: DELETE /sys/mounts/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe('The path to mount to. Example: "aws/east"'),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteMounts",
        "verb": "DELETE",
        "path": "sys/mounts/{path...}",
        "open": [],
        "confirm": "path",
      }),
    },
    readMountsByPath: {
      description:
        "Get the configuration of a secret engine: GET /sys/mounts/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe('The path to mount to. Example: "aws/east"'),
        ...common,
      }),
      execute: run({
        "name": "readMountsByPath",
        "verb": "GET",
        "path": "sys/mounts/{path...}",
      }),
    },
    readMountsTune: {
      description: "Read mount configuration: GET /sys/mounts/:path/tune.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe('The path to mount to. Example: "aws/east"'),
        ...common,
      }),
      execute: run({
        "name": "readMountsTune",
        "verb": "GET",
        "path": "sys/mounts/{path...}/tune",
      }),
    },
    writeMountsTune: {
      description: "Tune mount configuration: POST /sys/mounts/:path/tune.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe('The path to mount to. Example: "aws/east"'),
        allowed_response_headers: z.array(z.string()).optional().describe(
          "List of headers to allow, allowing a plugin to include them in the response.",
        ),
        audit_non_hmac_request_keys: z.array(z.string()).optional().describe(
          "Specifies the list of keys that will not be HMAC'd by audit devices in the request data object.",
        ),
        audit_non_hmac_response_keys: z.array(z.string()).optional().describe(
          "Specifies the list of keys that will not be HMAC'd by audit devices in the response data object.",
        ),
        case_sensitive_alias: z.boolean().optional().describe(
          "Whether or not the aliases returned by this auth mount should be treated case sensitively. Before changing this value, please read this guide. :::warning Case-insensitive matching may lead to unprivileged users being able to impersonate privileged users.",
        ),
        default_lease_ttl: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the default time-to-live. This overrides the global default. A value of 0 is equivalent to the system default TTL.",
          ),
        description: z.string().optional().describe(
          "Specifies the description of the mount. This overrides the current stored value, if any.",
        ),
        listing_visibility: z.string().optional().describe(
          'Specifies whether to show this mount in the UI-specific listing endpoint. Valid values are "unauth" or "hidden". If not set, behaves like "hidden".',
        ),
        max_lease_ttl: z.union([z.string(), z.number()]).optional().describe(
          '<a name="max_lease_ttl-1"></a> – Specifies the maximum time-to-live. This overrides the global default. A value of 0 are equivalent and set to the system max TTL.',
        ),
        options: z.record(z.string(), z.unknown()).optional().describe(
          "The options to pass into the backend. Should be a json object with string keys and values.",
        ),
        passthrough_request_headers: z.array(z.string()).optional().describe(
          "List of headers to allow and pass from the request to the plugin.",
        ),
        plugin_version: z.string().optional().describe(
          'Specifies the semantic version of the plugin to use, e.g. "v1.0.0". Changes will not take effect until the mount is reloaded.',
        ),
        token_type: z.string().optional().describe(
          "The type of token to issue (service or batch).",
        ),
        user_lockout_config: z.record(z.string(), z.unknown()).optional()
          .describe(
            "The user lockout configuration to pass into the backend. Should be a json object with string keys and values.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMountsTune",
        "verb": "POST",
        "path": "sys/mounts/{path...}/tune",
        "body": [
          "allowed_response_headers",
          "audit_non_hmac_request_keys",
          "audit_non_hmac_response_keys",
          "case_sensitive_alias",
          "default_lease_ttl",
          "description",
          "listing_visibility",
          "max_lease_ttl",
          "options",
          "passthrough_request_headers",
          "plugin_version",
          "token_type",
          "user_lockout_config",
        ],
        "open": [],
      }),
    },
    listNamespaces: {
      description: "List namespaces: LIST /sys/namespaces.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
    readPluginsCatalog: {
      description: "LIST plugins: GET /sys/plugins/catalog.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPluginsCatalog",
        "verb": "GET",
        "path": "sys/plugins/catalog",
      }),
    },
    listPluginsCatalogAuth: {
      description: "LIST plugins: LIST /sys/plugins/catalog/auth.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listPluginsCatalogAuth",
        "verb": "LIST",
        "path": "sys/plugins/catalog/auth",
      }),
    },
    listPluginsCatalogDatabase: {
      description: "LIST plugins: LIST /sys/plugins/catalog/database.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listPluginsCatalogDatabase",
        "verb": "LIST",
        "path": "sys/plugins/catalog/database",
      }),
    },
    listPluginsCatalogSecret: {
      description: "LIST plugins: LIST /sys/plugins/catalog/secret.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listPluginsCatalogSecret",
        "verb": "LIST",
        "path": "sys/plugins/catalog/secret",
      }),
    },
    writePluginsCatalog: {
      description: "Register plugin: POST /sys/plugins/catalog/:type/:name.",
      kind: "action" as const,
      arguments: z.object({
        type: z.string().describe(
          'Specifies the type of this plugin. May be "auth", "database", or "secret".',
        ),
        name: z.string().describe(
          "Specifies the name for this plugin. The name is what is used to look up plugins in the catalog. This is part of the request URL.",
        ),
        args: z.array(z.string()).optional().describe(
          'Specifies the arguments used to execute the plugin. If the arguments are provided here, the command parameter should only contain the named program. e.g. "--my_flag=1".',
        ),
        command: z.string().optional().describe(
          'Documented as required. Specifies the command used to execute the plugin. This is relative to the plugin directory. e.g. "myplugin".',
        ),
        env: z.array(z.string()).meta({ sensitive: true }).optional().describe(
          'Specifies the environment variables used during the execution of the plugin. Each entry is of the form "key=value". e.g "FOO=BAR".',
        ),
        oci: z.boolean().optional().describe(
          "Whether the plugin is a declaratively downloaded OCI plugin. Note that manually registering such plugins means that plugin_auto_register=true cannot be used.",
        ),
        sha256: z.string().optional().describe(
          "Documented as required. This is the SHA256 sum of the plugin's binary. Before a plugin is run it's SHA will be checked against this value, if they do not match the plugin can not be run.",
        ),
        version: z.string().optional().describe(
          "Specifies the semantic version of this plugin.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writePluginsCatalog",
        "verb": "POST",
        "path": "sys/plugins/catalog/{type}/{name}",
        "body": ["args", "command", "env", "oci", "sha256", "version"],
        "open": [],
        "hidden": ["env"],
      }),
    },
    readPluginsCatalogByTypeName: {
      description: "Read plugin: GET /sys/plugins/catalog/:type/:name.",
      kind: "read" as const,
      arguments: z.object({
        type: z.string().describe(
          'Specifies the type of this plugin. May be "auth", "database", or "secret".',
        ),
        name: z.string().describe(
          "Specifies the name of the plugin to retrieve. This is part of the request URL.",
        ),
        version: z.string().optional().describe(
          "The semantic version of the plugin to read. Required if the plugin was registered with a version.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPluginsCatalogByTypeName",
        "verb": "GET",
        "path": "sys/plugins/catalog/{type}/{name}",
        "query": ["version"],
      }),
    },
    deletePluginsCatalog: {
      description:
        "Remove plugin from catalog: DELETE /sys/plugins/catalog/:type/:name.",
      kind: "action" as const,
      arguments: z.object({
        type: z.string().describe(
          'Specifies the type of this plugin. May be "auth", "database", or "secret".',
        ),
        name: z.string().describe(
          "Specifies the name of the plugin to delete. This is part of the request URL.",
        ),
        version: z.string().optional().describe(
          "Specifies the semantic version of the plugin to delete.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deletePluginsCatalog",
        "verb": "DELETE",
        "path": "sys/plugins/catalog/{type}/{name}",
        "query": ["version"],
        "open": [],
      }),
    },
    writePluginsReloadBackend: {
      description: "Reload plugins: POST /sys/plugins/reload/backend.",
      kind: "action" as const,
      arguments: z.object({
        mounts: z.array(z.string()).optional().describe(
          "Array or comma-separated string mount paths of the plugin backends to reload.",
        ),
        plugin: z.string().optional().describe(
          "The name of the plugin to reload, as registered in the plugin catalog.",
        ),
        scope: z.string().optional().describe(
          "The scope of the reload. If omitted, reloads the plugin or mounts on this OpenBao instance. If 'global', will begin reloading the plugin on all instances of a cluster.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writePluginsReloadBackend",
        "verb": "POST",
        "path": "sys/plugins/reload/backend",
        "body": ["mounts", "plugin", "scope"],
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listPoliciesPassword",
        "verb": "LIST",
        "path": "sys/policies/password",
      }),
    },
    listPoliciesPasswordViaGet: {
      description: "List password policies: GET /sys/policies/password.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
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
    readPprofIndex: {
      description: "Index: GET /sys/pprof/.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofIndex",
        "verb": "GET",
        "path": "sys/pprof/",
        "file": true,
      }),
    },
    readPprofAllocs: {
      description: "Allocs: GET /sys/pprof/allocs.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofAllocs",
        "verb": "GET",
        "path": "sys/pprof/allocs",
        "file": true,
      }),
    },
    readPprofBlock: {
      description: "Block: GET /sys/pprof/block.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofBlock",
        "verb": "GET",
        "path": "sys/pprof/block",
        "file": true,
      }),
    },
    readPprofCmdline: {
      description: "Cmdline: GET /sys/pprof/cmdline.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofCmdline",
        "verb": "GET",
        "path": "sys/pprof/cmdline",
        "file": true,
      }),
    },
    readPprofGoroutine: {
      description: "Goroutine: GET /sys/pprof/goroutine.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofGoroutine",
        "verb": "GET",
        "path": "sys/pprof/goroutine",
        "file": true,
      }),
    },
    readPprofHeap: {
      description: "Heap: GET /sys/pprof/heap.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofHeap",
        "verb": "GET",
        "path": "sys/pprof/heap",
        "file": true,
      }),
    },
    readPprofMutex: {
      description: "Mutex: GET /sys/pprof/mutex.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofMutex",
        "verb": "GET",
        "path": "sys/pprof/mutex",
        "file": true,
      }),
    },
    readPprofProfile: {
      description: "Profile: GET /sys/pprof/profile.",
      kind: "read" as const,
      arguments: z.object({
        seconds: z.number().int().optional().describe(
          "Specifies the duration to run the profiling command. This value is specified as a query parameter.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPprofProfile",
        "verb": "GET",
        "path": "sys/pprof/profile",
        "query": ["seconds"],
        "file": true,
      }),
    },
    readPprofSymbol: {
      description: "Symbol: GET /sys/pprof/symbol.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofSymbol",
        "verb": "GET",
        "path": "sys/pprof/symbol",
        "file": true,
      }),
    },
    readPprofThreadcreate: {
      description: "Threadcreate: GET /sys/pprof/threadcreate.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readPprofThreadcreate",
        "verb": "GET",
        "path": "sys/pprof/threadcreate",
        "file": true,
      }),
    },
    readPprofTrace: {
      description: "Trace: GET /sys/pprof/trace.",
      kind: "read" as const,
      arguments: z.object({
        seconds: z.number().int().optional().describe(
          "Specifies the duration to run the tracing command. This value is specified as a query parameter.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPprofTrace",
        "verb": "GET",
        "path": "sys/pprof/trace",
        "query": ["seconds"],
        "file": true,
      }),
    },
    writeQuotasConfig: {
      description:
        "Create or update the rate limit configuration: POST /sys/quotas/config. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        enable_rate_limit_audit_logging: z.boolean().optional().describe(
          "If set, starts audit logging of requests that get rejected due to rate limit quota rule violations.",
        ),
        enable_rate_limit_response_headers: z.boolean().optional().describe(
          "If set, additional rate limit quota HTTP headers will be added to responses.",
        ),
        rate_limit_exempt_paths: z.array(z.string()).optional().describe(
          "Specifies the list of exempt paths from all rate limit quotas. If empty no paths will be exempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeQuotasConfig",
        "verb": "POST",
        "path": "sys/quotas/config",
        "body": [
          "enable_rate_limit_audit_logging",
          "enable_rate_limit_response_headers",
          "rate_limit_exempt_paths",
        ],
        "open": [],
      }),
    },
    readQuotasConfig: {
      description: "Get the rate limit configuration: GET /sys/quotas/config.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readQuotasConfig",
        "verb": "GET",
        "path": "sys/quotas/config",
      }),
    },
    writeQuotasRateLimit: {
      description:
        "Create or update a rate limit quota: POST /sys/quotas/rate-limit/:name. Replaces the whole of it: what is left out goes back to its default. Without path the quota holds for the whole server or namespace.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the quota."),
        block_interval: z.union([z.string(), z.number()]).optional().describe(
          "If set, when a client reaches a rate limit threshold, the client will be prohibited from any further requests until after the 'block_interval' has elapsed.",
        ),
        inheritable: z.boolean().optional().describe(
          "If set to true, child namespaces will use this quota unless another more specific quota exists. This can only be set on namespace quotas. A quota on the root namespace is inheritable by default.",
        ),
        interval: z.union([z.string(), z.number()]).optional().describe(
          'The duration to enforce rate limiting for (default "1s").',
        ),
        path: z.string().optional().describe(
          "Path of the mount to apply the quota.",
        ),
        rate: z.number().optional().describe(
          "The maximum number of requests in a given interval to be allowed by the quota rule. The rate must be positive.",
        ),
        role: z.string().optional().describe(
          "If set on a quota where path is set to an auth mount with a concept of roles (such as /auth/approle/), this will make the quota restrict login requests to that mount that are made with the specified role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeQuotasRateLimit",
        "verb": "POST",
        "path": "sys/quotas/rate-limit/{name}",
        "body": [
          "block_interval",
          "inheritable",
          "interval",
          "path",
          "rate",
          "role",
        ],
        "open": [],
      }),
    },
    deleteQuotasRateLimit: {
      description:
        "Delete a rate limit quota: DELETE /sys/quotas/rate-limit/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the quota rule."),
        ...common,
      }),
      execute: run({
        "name": "deleteQuotasRateLimit",
        "verb": "DELETE",
        "path": "sys/quotas/rate-limit/{name}",
        "open": [],
      }),
    },
    readQuotasRateLimit: {
      description: "Get a rate limit quota: GET /sys/quotas/rate-limit/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the quota rule."),
        ...common,
      }),
      execute: run({
        "name": "readQuotasRateLimit",
        "verb": "GET",
        "path": "sys/quotas/rate-limit/{name}",
      }),
    },
    listQuotasRateLimit: {
      description: "List rate limit quotas: LIST /sys/quotas/rate-limit.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listQuotasRateLimit",
        "verb": "LIST",
        "path": "sys/quotas/rate-limit",
      }),
    },
    readRaw: {
      description: "Read raw: GET /sys/raw/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the raw path in the storage backend. This is specified as part of the URL.",
        ),
        compressed: z.boolean().optional().describe(
          "Attempt to decompress the value.",
        ),
        encoding: z.string().optional().describe(
          'Specifies the encoding of the returned data. Defaults to no encoding. "base64" returns the value encoded in base64.',
        ),
        ...common,
      }),
      execute: run({
        "name": "readRaw",
        "verb": "GET",
        "path": "sys/raw/{path...}",
        "query": ["compressed", "encoding"],
        "open": [],
      }),
    },
    writeRaw: {
      description: "Create/Update raw: POST /sys/raw/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the raw path in the storage backend. This is specified as part of the URL.",
        ),
        compressed: z.boolean().optional().describe("The compressed."),
        compression_type: z.string().optional().describe(
          'Create/update using the compressed form of value. Supported compression_type values are gzip, snappy, "", or none. "" means no compression is used but the existing entry is checked to ensure types align.',
        ),
        encoding: z.string().optional().describe(
          'Specifies the encoding of value. Defaults to no encoding. Use "base64" if value is encoded in base64.',
        ),
        value: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the value of the key.",
        ),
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
        "name": "writeRaw",
        "verb": "POST",
        "path": "sys/raw/{path...}",
        "body": ["compressed", "compression_type", "encoding", "value"],
        "open": [],
        "hidden": ["value"],
        "confirm": "path",
      }),
    },
    listRaw: {
      description: "List raw: LIST /sys/raw/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listRaw",
        "verb": "LIST",
        "path": "sys/raw/{prefix...}?",
      }),
    },
    listRawViaGet: {
      description: "List raw: GET /sys/raw/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listRawViaGet",
        "verb": "GET",
        "path": "sys/raw/{prefix...}?",
        "always": { "list": "true" },
      }),
    },
    deleteRaw: {
      description: "Delete raw: DELETE /sys/raw/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the raw path in the storage backend. This is specified as part of the URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRaw",
        "verb": "DELETE",
        "path": "sys/raw/{path...}",
        "open": [],
        "confirm": "path",
      }),
    },
    readRekeyRecoveryKeyInit: {
      description: "Read rekey progress: GET /sys/rekey-recovery-key/init.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRekeyRecoveryKeyInit",
        "verb": "GET",
        "path": "sys/rekey-recovery-key/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    writeRekeyRecoveryKeyInit: {
      description: "Start rekey: POST /sys/rekey-recovery-key/init.",
      kind: "action" as const,
      arguments: z.object({
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the recovery key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the recovery key. This must be less than or equal to secret_shares.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output recovery key shares. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        backup: z.boolean().optional().describe(
          "Specifies if using PGP-encrypted keys, whether OpenBao should also store a plaintext backup of the PGP-encrypted keys at core/recovery-keys-backup in the physical storage backend. These can then be retrieved and removed via the sys/rekey-recovery-key/backup endpoint.",
        ),
        require_verification: z.boolean().optional().describe(
          "This turns on verification functionality. When verification is turned on, after successful authorization with the current unseal keys, the new unseal keys are returned but the recovery key is not actually rotated. The new keys must be provided to authorize the actual rotation of the key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRekeyRecoveryKeyInit",
        "verb": "POST",
        "path": "sys/rekey-recovery-key/init",
        "body": [
          "secret_shares",
          "secret_threshold",
          "pgp_keys",
          "backup",
          "require_verification",
        ],
        "closed": ["keys", "keys_base64"],
        "hidden": ["backup"],
        "anonymous": true,
      }),
    },
    deleteRekeyRecoveryKeyInit: {
      description: "Cancel rekey: DELETE /sys/rekey-recovery-key/init.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteRekeyRecoveryKeyInit",
        "verb": "DELETE",
        "path": "sys/rekey-recovery-key/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    readRekeyRecoveryKeyBackup: {
      description: "Read backup key: GET /sys/rekey/recovery-key-backup.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRekeyRecoveryKeyBackup",
        "verb": "GET",
        "path": "sys/rekey/recovery-key-backup",
        "closed": ["keys", "keys_base64"],
      }),
    },
    deleteRekeyRecoveryKeyBackup: {
      description:
        "Delete backup key: DELETE /sys/rekey/recovery-key-backup. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, deleteRekeyRecoveryKeyBackup.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyRecoveryKeyBackup",
        "verb": "DELETE",
        "path": "sys/rekey/recovery-key-backup",
        "closed": ["keys", "keys_base64"],
        "confirm": "",
      }),
    },
    rekeyRecoveryKeyUpdate: {
      description:
        "Submit key: POST /sys/rekey-recovery-key/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single recovery share key.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyRecoveryKeyUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyRecoveryKeyUpdate",
        "verb": "POST",
        "path": "sys/rekey-recovery-key/update",
        "body": ["key", "nonce"],
        "closed": ["keys", "keys_base64"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readRekeyRecoveryKeyVerify: {
      description:
        "Read rekey recovery key verification progress: GET /sys/rekey-recovery-key/verify.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRekeyRecoveryKeyVerify",
        "verb": "GET",
        "path": "sys/rekey-recovery-key/verify",
        "anonymous": true,
      }),
    },
    deleteRekeyRecoveryKeyVerify: {
      description:
        "Cancel rekey verification: DELETE /sys/rekey-recovery-key/verify.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteRekeyRecoveryKeyVerify",
        "verb": "DELETE",
        "path": "sys/rekey-recovery-key/verify",
        "anonymous": true,
      }),
    },
    rekeyRecoveryKeyVerify: {
      description:
        "Submit verification key: POST /sys/rekey-recovery-key/verify. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single recovery share key from the new set of shares.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey verification operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyRecoveryKeyVerify.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyRecoveryKeyVerify",
        "verb": "POST",
        "path": "sys/rekey-recovery-key/verify",
        "body": ["key", "nonce"],
        "hidden": ["key"],
        "confirm": "",
        "anonymous": true,
      }),
    },
    readRekeyInit: {
      description: "Read rekey progress: GET /sys/rekey/init.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRekeyInit",
        "verb": "GET",
        "path": "sys/rekey/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    writeRekeyInit: {
      description: "Start rekey: POST /sys/rekey/init.",
      kind: "action" as const,
      arguments: z.object({
        backup: z.boolean().optional().describe(
          "Specifies if using PGP-encrypted keys, whether OpenBao should also store a plaintext backup of the PGP-encrypted keys at core/unseal-keys-backup in the physical storage backend. These can then be retrieved and removed via the sys/rekey/backup endpoint.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        require_verification: z.boolean().optional().describe(
          "This turns on verification functionality. When verification is turned on, after successful authorization with the current unseal keys, the new unseal keys are returned but the root key is not actually rotated. The new keys must be provided to authorize the actual rotation of the root key.",
        ),
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the root key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the root key. This must be less than or equal to secret_shares.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRekeyInit",
        "verb": "POST",
        "path": "sys/rekey/init",
        "body": [
          "backup",
          "pgp_keys",
          "require_verification",
          "secret_shares",
          "secret_threshold",
        ],
        "closed": ["keys", "keys_base64"],
        "hidden": ["backup"],
        "anonymous": true,
      }),
    },
    deleteRekeyInit: {
      description: "Cancel rekey: DELETE /sys/rekey/init.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteRekeyInit",
        "verb": "DELETE",
        "path": "sys/rekey/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    readRekeyBackup: {
      description: "Read backup key: GET /sys/rekey/backup.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRekeyBackup",
        "verb": "GET",
        "path": "sys/rekey/backup",
        "closed": ["keys", "keys_base64"],
      }),
    },
    deleteRekeyBackup: {
      description:
        "Delete backup key: DELETE /sys/rekey/backup. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, deleteRekeyBackup.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyBackup",
        "verb": "DELETE",
        "path": "sys/rekey/backup",
        "closed": ["keys", "keys_base64"],
        "confirm": "",
      }),
    },
    rekeyUpdate: {
      description: "Submit key: POST /sys/rekey/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyUpdate",
        "verb": "POST",
        "path": "sys/rekey/update",
        "body": ["key", "nonce"],
        "closed": ["keys", "keys_base64"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readRekeyVerify: {
      description: "Read rekey verification progress: GET /sys/rekey/verify.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRekeyVerify",
        "verb": "GET",
        "path": "sys/rekey/verify",
        "anonymous": true,
      }),
    },
    deleteRekeyVerify: {
      description: "Cancel rekey verification: DELETE /sys/rekey/verify.",
      kind: "action" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "deleteRekeyVerify",
        "verb": "DELETE",
        "path": "sys/rekey/verify",
        "anonymous": true,
      }),
    },
    rekeyVerify: {
      description:
        "Submit verification key: POST /sys/rekey/verify. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key from the new set of shares.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey verification operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyVerify.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyVerify",
        "verb": "POST",
        "path": "sys/rekey/verify",
        "body": ["key", "nonce"],
        "hidden": ["key"],
        "confirm": "",
        "anonymous": true,
      }),
    },
    remount: {
      description: "Move backend: POST /sys/remount. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        from: z.string().optional().describe(
          "Documented as required. Specifies the previous mount point.",
        ),
        to: z.string().optional().describe(
          "Documented as required. Specifies the new destination mount point.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat from.",
        ),
        ...common,
      }),
      execute: run({
        "name": "remount",
        "verb": "POST",
        "path": "sys/remount",
        "body": ["from", "to"],
        "confirm": "from",
      }),
    },
    readRemountStatus: {
      description:
        "Monitor migration status: GET /sys/remount/status/:migration_id.",
      kind: "read" as const,
      arguments: z.object({
        migration_id: z.string().describe(
          "Specifies the id of the mount migration",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRemountStatus",
        "verb": "GET",
        "path": "sys/remount/status/{migration_id}",
      }),
    },
    readRotateBackup: {
      description: "GET /sys/rotate/(root|recovery)/backup.",
      kind: "read" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRotateBackup",
        "verb": "GET",
        "path": "sys/rotate/{which}/backup",
        "closed": ["keys", "keys_base64"],
      }),
    },
    deleteRotateBackup: {
      description:
        "Delete backup key: DELETE /sys/rotate/(root|recovery)/backup. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat which.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRotateBackup",
        "verb": "DELETE",
        "path": "sys/rotate/{which}/backup",
        "closed": ["keys", "keys_base64"],
        "confirm": "which",
      }),
    },
    readRotateInit: {
      description:
        "Read rotation progress: GET /sys/rotate/(root|recovery)/init.",
      kind: "read" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRotateInit",
        "verb": "GET",
        "path": "sys/rotate/{which}/init",
        "closed": ["keys", "keys_base64"],
      }),
    },
    writeRotateInit: {
      description: "Start rotation: POST /sys/rotate/(root|recovery)/init.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the root key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the root key. This must be less than or equal to secret_shares.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        backup: z.boolean().optional().describe(
          "Specifies if using PGP-encrypted keys, whether OpenBao should also store a plaintext backup of the PGP-encrypted keys at core/unseal-keys-backup (or core/recovery-keys-backup) in the physical storage backend.",
        ),
        require_verification: z.boolean().optional().describe(
          "Specifies usage of verification functionality. When verification is turned on, after successful authorization with the current unseal keys, the new unseal keys are returned but the root key is not actually rotated. The new keys must be provided to authorize the actual rotation of the root key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateInit",
        "verb": "POST",
        "path": "sys/rotate/{which}/init",
        "body": [
          "secret_shares",
          "secret_threshold",
          "pgp_keys",
          "backup",
          "require_verification",
        ],
        "closed": ["keys", "keys_base64"],
        "hidden": ["backup"],
        "once": true,
      }),
    },
    deleteRotateInit: {
      description: "Cancel rotation: DELETE /sys/rotate/(root|recovery)/init.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRotateInit",
        "verb": "DELETE",
        "path": "sys/rotate/{which}/init",
        "closed": ["keys", "keys_base64"],
      }),
    },
    writeRotateKeyringConfig: {
      description:
        "Create or update the auto rotation configuration: POST /sys/rotate/keyring/config.",
      kind: "action" as const,
      arguments: z.object({
        enabled: z.boolean().optional().describe(
          "If set to false, automatic rotations will not be performed. Tracking of encryption counts will continue.",
        ),
        interval: z.union([z.string(), z.number()]).optional().describe(
          "If set, the age of the active key at which an automatic rotation is triggered. Specified as a Go duration string (e.g. 4320h), the value must be at least 24 hours.",
        ),
        max_operations: z.number().int().optional().describe(
          "Specify the limit of encryptions after which the key will be automatically rotated. The number must be between 1,000,000 and the default.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateKeyringConfig",
        "verb": "POST",
        "path": "sys/rotate/keyring/config",
        "body": ["enabled", "interval", "max_operations"],
        "open": [],
      }),
    },
    writeRotateConfig: {
      description:
        "Create or update the auto rotation configuration: POST /sys/rotate/config.",
      kind: "action" as const,
      arguments: z.object({
        enabled: z.boolean().optional().describe(
          "If set to false, automatic rotations will not be performed. Tracking of encryption counts will continue.",
        ),
        interval: z.union([z.string(), z.number()]).optional().describe(
          "If set, the age of the active key at which an automatic rotation is triggered. Specified as a Go duration string (e.g. 4320h), the value must be at least 24 hours.",
        ),
        max_operations: z.number().int().optional().describe(
          "Specify the limit of encryptions after which the key will be automatically rotated. The number must be between 1,000,000 and the default.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateConfig",
        "verb": "POST",
        "path": "sys/rotate/config",
        "body": ["enabled", "interval", "max_operations"],
        "open": [],
      }),
    },
    readRotateKeyringConfig: {
      description:
        "Get the auto rotation configuration: GET /sys/rotate/keyring/config.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRotateKeyringConfig",
        "verb": "GET",
        "path": "sys/rotate/keyring/config",
      }),
    },
    readRotateConfig: {
      description:
        "Get the auto rotation configuration: GET /sys/rotate/config.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readRotateConfig",
        "verb": "GET",
        "path": "sys/rotate/config",
      }),
    },
    writeRotateKeyring: {
      description:
        "Rotate encryption key: POST /sys/rotate/keyring. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeRotateKeyring.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateKeyring",
        "verb": "POST",
        "path": "sys/rotate/keyring",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    rotate: {
      description: "Rotate encryption key: POST /sys/rotate. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rotate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotate",
        "verb": "POST",
        "path": "sys/rotate",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    writeRotateRoot: {
      description: "POST /sys/rotate/root. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeRotateRoot.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateRoot",
        "verb": "POST",
        "path": "sys/rotate/root",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    rotateUpdate: {
      description: "POST /sys/rotate/(root|recovery)/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rotation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat which.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateUpdate",
        "verb": "POST",
        "path": "sys/rotate/{which}/update",
        "body": ["key", "nonce"],
        "closed": ["keys", "keys_base64"],
        "hidden": ["key"],
        "confirm": "which",
        "once": true,
      }),
    },
    readRotateVerify: {
      description:
        "Read rotation verification progress: GET /sys/rotate/(root|recovery)/verify.",
      kind: "read" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRotateVerify",
        "verb": "GET",
        "path": "sys/rotate/{which}/verify",
      }),
    },
    deleteRotateVerify: {
      description:
        "Cancel rotation verification: DELETE /sys/rotate/(root|recovery)/verify.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRotateVerify",
        "verb": "DELETE",
        "path": "sys/rotate/{which}/verify",
      }),
    },
    rotateVerify: {
      description:
        "Submit verification key: POST /sys/rotate/(root|recovery)/verify. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key from the new set of shares.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rotation verification operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat which.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateVerify",
        "verb": "POST",
        "path": "sys/rotate/{which}/verify",
        "body": ["key", "nonce"],
        "hidden": ["key"],
        "confirm": "which",
      }),
    },
    readSealStatus: {
      description: "Seal status: GET /sys/seal-status.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readSealStatus",
        "verb": "GET",
        "path": "sys/seal-status",
        "anonymous": true,
      }),
    },
    seal: {
      description: "Seal: POST /sys/seal. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, seal.",
        ),
        ...common,
      }),
      execute: run({
        "name": "seal",
        "verb": "POST",
        "path": "sys/seal",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    stepDown: {
      description: "Step down leader: POST /sys/step-down. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, stepDown.",
        ),
        ...common,
      }),
      execute: run({
        "name": "stepDown",
        "verb": "POST",
        "path": "sys/step-down",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    storageRaftJoin: {
      description: "Join a raft cluster: POST /sys/storage/raft/join.",
      kind: "action" as const,
      arguments: z.object({
        leader_api_addr: z.string().optional().describe(
          "Documented as required. Address of the leader node in the Raft cluster to which this node is trying to join.",
        ),
        retry: z.boolean().optional().describe(
          "Retry joining the Raft cluster in case of failures.",
        ),
        leader_ca_cert: z.string().optional().describe(
          "CA certificate used to communicate with Raft's leader node.",
        ),
        leader_client_cert: z.string().optional().describe(
          "Client certificate used to communicate with Raft's leader node.",
        ),
        leader_client_key: z.string().meta({ sensitive: true }).optional()
          .describe("Client key used to communicate with Raft's leader node."),
        leader_tls_servername: z.string().optional().describe(
          "TLS servername to use when connecting with HTTPS. Should match one of the names in the DNS SANs of the remote server certificate.",
        ),
        auto_join: z.string().meta({ sensitive: true }).optional().describe(
          "Defines any cloud auto-join metadata. If supplied, OpenBao will attempt to automatically discover peers in addition to what can be provided via 'leader_api_addr'.",
        ),
        auto_join_scheme: z.string().optional().describe(
          "URI scheme to be used for auto_join.",
        ),
        auto_join_port: z.number().int().optional().describe(
          "Port to be used for auto_join.",
        ),
        non_voter: z.boolean().optional().describe(
          "If set, will make the server not participate in the Raft quorum, and have it only receive the data replication stream. This can be used to add read scalability to a cluster in cases where a high volume of reads to servers are needed. The default is false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftJoin",
        "verb": "POST",
        "path": "sys/storage/raft/join",
        "body": [
          "leader_api_addr",
          "retry",
          "leader_ca_cert",
          "leader_client_cert",
          "leader_client_key",
          "leader_tls_servername",
          "auto_join",
          "auto_join_scheme",
          "auto_join_port",
          "non_voter",
        ],
        "open": [],
        "hidden": ["leader_client_key", "auto_join"],
        "anonymous": true,
      }),
    },
    readStorageRaftConfiguration: {
      description:
        "Read raft configuration: GET /sys/storage/raft/configuration.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readStorageRaftConfiguration",
        "verb": "GET",
        "path": "sys/storage/raft/configuration",
      }),
    },
    storageRaftRemovePeer: {
      description:
        "Remove a node from raft cluster: POST /sys/storage/raft/remove-peer. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        server_id: z.string().optional().describe("The server id."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat server_id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftRemovePeer",
        "verb": "POST",
        "path": "sys/storage/raft/remove-peer",
        "body": ["server_id"],
        "open": [],
        "confirm": "server_id",
      }),
    },
    storageRaftPromote: {
      description:
        "Promote a node in the raft cluster: POST /sys/storage/raft/promote.",
      kind: "action" as const,
      arguments: z.object({
        server_id: z.string().optional().describe("The server id."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftPromote",
        "verb": "POST",
        "path": "sys/storage/raft/promote",
        "body": ["server_id"],
        "open": [],
      }),
    },
    storageRaftDemote: {
      description:
        "Demote a node in the raft cluster: POST /sys/storage/raft/demote.",
      kind: "action" as const,
      arguments: z.object({
        server_id: z.string().optional().describe("The server id."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftDemote",
        "verb": "POST",
        "path": "sys/storage/raft/demote",
        "body": ["server_id"],
        "open": [],
      }),
    },
    readStorageRaftSnapshot: {
      description:
        "Take a snapshot of the raft cluster: GET /sys/storage/raft/snapshot.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readStorageRaftSnapshot",
        "verb": "GET",
        "path": "sys/storage/raft/snapshot",
        "file": true,
        "snapshot": true,
      }),
    },
    writeStorageRaftSnapshot: {
      description:
        "Restore raft using a snapshot: POST /sys/storage/raft/snapshot. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        file: z.string().describe("The file with the snapshot."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeStorageRaftSnapshot.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeStorageRaftSnapshot",
        "verb": "POST",
        "path": "sys/storage/raft/snapshot",
        "upload": "file",
        "open": [],
        "confirm": "",
      }),
    },
    writeStorageRaftSnapshotForce: {
      description:
        "Force restore raft using a snapshot: POST /sys/storage/raft/snapshot-force. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        file: z.string().describe("The file with the snapshot."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeStorageRaftSnapshotForce.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeStorageRaftSnapshotForce",
        "verb": "POST",
        "path": "sys/storage/raft/snapshot-force",
        "upload": "file",
        "open": [],
        "confirm": "",
      }),
    },
    storageRaftBootstrap: {
      description:
        "Bootstrap an HA node: POST /sys/storage/raft/bootstrap. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, storageRaftBootstrap.",
        ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftBootstrap",
        "verb": "POST",
        "path": "sys/storage/raft/bootstrap",
        "body": [],
        "open": [],
        "confirm": "",
        "anonymous": true,
      }),
    },
    readStorageRaftAutopilotState: {
      description: "Get cluster state: GET /sys/storage/raft/autopilot/state.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readStorageRaftAutopilotState",
        "verb": "GET",
        "path": "sys/storage/raft/autopilot/state",
      }),
    },
    readStorageRaftAutopilotConfiguration: {
      description:
        "Get configuration: GET /sys/storage/raft/autopilot/configuration.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readStorageRaftAutopilotConfiguration",
        "verb": "GET",
        "path": "sys/storage/raft/autopilot/configuration",
      }),
    },
    writeStorageRaftAutopilotConfiguration: {
      description:
        "Set configuration: POST /sys/storage/raft/autopilot/configuration.",
      kind: "action" as const,
      arguments: z.object({
        cleanup_dead_servers: z.boolean().optional().describe(
          "Controls whether to remove dead servers from the Raft peer list periodically or when a new server joins. This requires that min_quorum is also set.",
        ),
        dead_server_last_contact_threshold: z.union([z.string(), z.number()])
          .optional().describe(
            "Limit on the amount of time a server can go without leader contact before being considered failed. This takes effect only when cleanup_dead_servers is true. This can not be set to a value smaller than 1m.",
          ),
        last_contact_threshold: z.union([z.string(), z.number()]).optional()
          .describe(
            "Limit on the amount of time a server can go without leader contact before being considered unhealthy.",
          ),
        max_trailing_logs: z.number().int().optional().describe(
          "Amount of entries in the Raft Log that a server can be behind before being considered unhealthy.",
        ),
        min_quorum: z.number().int().optional().describe(
          "Minimum number of servers allowed in a cluster before autopilot can prune dead servers. This should at least be 3. Applicable only for voting nodes.",
        ),
        server_stabilization_time: z.union([z.string(), z.number()]).optional()
          .describe(
            "Minimum amount of time a server must be in a stable, healthy state before it can be added to the cluster.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeStorageRaftAutopilotConfiguration",
        "verb": "POST",
        "path": "sys/storage/raft/autopilot/configuration",
        "body": [
          "cleanup_dead_servers",
          "dead_server_last_contact_threshold",
          "last_contact_threshold",
          "max_trailing_logs",
          "min_quorum",
          "server_stabilization_time",
        ],
        "open": [],
      }),
    },
    toolsRandom: {
      description:
        "Generate random bytes: POST /sys/tools/random(/:source)(/:bytes).",
      kind: "action" as const,
      arguments: z.object({
        source: z.string().optional().describe(
          "Specifies the source of the requested bytes. platform, the default, sources bytes from the platform's entropy source. all mixes bytes from all available sources.",
        ),
        bytes: z.string().optional().describe(
          "Specifies the number of bytes to return. This value can be specified either in the request body, or as a part of the URL.",
        ),
        format: z.string().optional().describe(
          "Specifies the output encoding. Valid options are hex or base64.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "toolsRandom",
        "verb": "POST",
        "path": "sys/tools/random/{source}?/{bytes}?",
        "body": ["format"],
        "closed": ["random_bytes"],
      }),
    },
    toolsHash: {
      description: "Hash data: POST /sys/tools/hash(/:algorithm).",
      kind: "action" as const,
      arguments: z.object({
        algorithm: z.string().optional().describe(
          "Specifies the hash algorithm to use. This can also be specified as part of the URL. Currently-supported algorithms are:",
        ),
        input: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the base64 encoded input data.",
        ),
        format: z.string().optional().describe(
          "Specifies the output encoding. This can be either hex or base64.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "toolsHash",
        "verb": "POST",
        "path": "sys/tools/hash/{algorithm}?",
        "body": ["input", "format"],
        "hidden": ["input"],
      }),
    },
    unseal: {
      description: "Submit unseal key: POST /sys/unseal.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies a single root key share. This is required unless reset is true.",
        ),
        reset: z.boolean().optional().describe(
          "Specifies if previously-provided unseal keys are discarded and the unseal process is reset.",
        ),
        migrate: z.boolean().optional().describe(
          "Available in 1.0 - Used to migrate the seal from shamir to autoseal or autoseal to shamir. Must be provided on all unseal key calls.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "unseal",
        "verb": "POST",
        "path": "sys/unseal",
        "body": ["key", "reset", "migrate"],
        "hidden": ["key"],
        "anonymous": true,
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
    listVersionHistory: {
      description: "Read version history: LIST /sys/version-history.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listVersionHistory",
        "verb": "LIST",
        "path": "sys/version-history",
      }),
    },
    listWorkflowsManage: {
      description: "List workflows: LIST /sys/workflows/manage.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listWorkflowsManage",
        "verb": "LIST",
        "path": "sys/workflows/manage",
      }),
    },
    listWorkflowsManageByPrefix: {
      description: "List workflows: LIST /sys/workflows/manage/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listWorkflowsManageByPrefix",
        "verb": "LIST",
        "path": "sys/workflows/manage/{prefix...}?",
      }),
    },
    readWorkflowsManage: {
      description: "Read workflow: GET /sys/workflows/manage/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to retrieve. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readWorkflowsManage",
        "verb": "GET",
        "path": "sys/workflows/manage/{path...}",
      }),
    },
    writeWorkflowsManage: {
      description:
        "Create/Update workflow: POST /sys/workflows/manage/:path. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL.",
        ),
        allow_unauthenticated: z.boolean().optional().describe(
          "Specifies if this workflow is allowed to be executed by unauthenticated users. Requires setting the allow_unauthenticated_workflows configuration option.",
        ),
        cas: z.number().int().optional().describe(
          "Last version number for modifications. Set to -1 for creation of a new workflow. cas is required if cas_required=true is set.",
        ),
        cas_required: z.boolean().optional().describe(
          "Whether check-and-set semantics are required to update this workflow.",
        ),
        description: z.string().optional().describe(
          "Textual description of this workflow for operators.",
        ),
        workflow: z.string().optional().describe(
          "Documented as required. Specifies the workflow document. Like all HCL documents, this can be alternatively JSON encoded.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeWorkflowsManage",
        "verb": "POST",
        "path": "sys/workflows/manage/{path...}",
        "body": [
          "allow_unauthenticated",
          "cas",
          "cas_required",
          "description",
          "workflow",
        ],
      }),
    },
    deleteWorkflowsManage: {
      description: "Delete workflow: DELETE /sys/workflows/manage/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to delete. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteWorkflowsManage",
        "verb": "DELETE",
        "path": "sys/workflows/manage/{path...}",
        "open": [],
      }),
    },
    workflowsExecute: {
      description: "Execute workflows: POST /sys/workflows/execute/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL. Other workflows parameters are defined by the author.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The input of the workflow."),
        ...common,
      }),
      execute: run({
        "name": "workflowsExecute",
        "verb": "POST",
        "path": "sys/workflows/execute/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
      }),
    },
    workflowsUnauthedExecute: {
      description:
        "Execute workflows: POST /sys/workflows/unauthed-execute/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL. Other workflows parameters are defined by the author.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The input of the workflow."),
        ...common,
      }),
      execute: run({
        "name": "workflowsUnauthedExecute",
        "verb": "POST",
        "path": "sys/workflows/unauthed-execute/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
        "anonymous": true,
      }),
    },
    workflowsTrace: {
      description: "Execute workflows: POST /sys/workflows/trace/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL. Other workflows parameters are defined by the author.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The input of the workflow."),
        ...common,
      }),
      execute: run({
        "name": "workflowsTrace",
        "verb": "POST",
        "path": "sys/workflows/trace/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
      }),
    },
    wrappingLookup: {
      description: "Wrapping lookup: POST /sys/wrapping/lookup.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the wrapping token ID.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "wrappingLookup",
        "verb": "POST",
        "path": "sys/wrapping/lookup",
        "body": ["token"],
        "hidden": ["token"],
        "anonymous": true,
      }),
    },
    wrappingRewrap: {
      description: "Wrapping rewrap: POST /sys/wrapping/rewrap.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the wrapping token ID.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "wrappingRewrap",
        "verb": "POST",
        "path": "sys/wrapping/rewrap",
        "body": ["token"],
        "hidden": ["token"],
        "once": true,
      }),
    },
    wrappingUnwrap: {
      description: "Wrapping unwrap: POST /sys/wrapping/unwrap.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the wrapping token ID. This is required if the client token is not the wrapping token. Do not use the wrapping token in both locations.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "wrappingUnwrap",
        "verb": "POST",
        "path": "sys/wrapping/unwrap",
        "body": ["token"],
        "open": [],
        "hidden": ["token"],
        "once": true,
        "file": [
          "application/pkix-",
          "application/pem-certificate-chain",
          "application/x-pem-file",
          "application/ocsp-response",
          "text/plain",
        ],
      }),
    },
    wrappingWrap: {
      description: "Wrapping wrap: POST /sys/wrapping/wrap.",
      kind: "action" as const,
      arguments: z.object({
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("What to wrap: its fields and their values."),
        ...common,
      }),
      execute: run({
        "name": "wrappingWrap",
        "verb": "POST",
        "path": "sys/wrapping/wrap",
        "whole": "data",
        "hidden": ["data"],
      }),
    },
  },
};
