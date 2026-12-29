/**
 * `@mimor/openbao/system/mounts` works on engines, login methods, plugins and audit devices.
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

/** Behavior definition of `@mimor/openbao/system/mounts`. */
export const behavior = {
  type: "@mimor/openbao/system/mounts",
  version: "2026.12.29.1",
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
          'Specifies configuration options for this auth method. Its fields: default_lease_ttl (The default lease duration, specified as a string duration like "5s" or "30m"), max_lease_ttl (The maximum lease duration, specified as a string duration like "5s" or "30m"), audit_non_hmac_request_keys (List of keys that will not be HMAC\'d by audit devices in the request data object), audit_non_hmac_response_keys' +
            ' (List of keys that will not be HMAC\'d by audit devices in the response data object), listing_visibility (Specifies whether to show this mount in the UI-specific listing endpoint. Valid values are "unauth" or "hidden", with the default "" being equivalent to "hidden"), passthrough_request_headers (List of headers to allow and pass from the request to the plugin), allowed_response_headers (List of' +
            ' headers to allow, allowing a plugin to include them in the response), plugin_version (Specifies the semantic version of the plugin to use, e.g. "v1.0.0". If unspecified, the server will select any matching unversioned plugin that may have been registered, the latest versioned plugin registered, or a built-in plugin in that order of precedence), case_sensitive_alias (Whether or not the aliases' +
            " returned by this auth mount should be treated case sensitively).",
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
            'Specifies the user lockout configuration for the mount. Its fields: lockout_threshold (Specifies the number of failed login attempts after which the user is locked out, specified as a string like "15"), lockout_duration (Specifies the duration for which an user will be locked out, specified as a string duration like "5s" or "30m"), lockout_counter_reset_duration (Specifies the duration after which' +
              ' the lockout counter is reset with no failed login attempts, specified as a string duration like "5s" or "30m"), lockout_disable (Disables the user lockout feature for this mount if set to true).',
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
    readMounts: {
      description: "List mounted secrets engines: GET /sys/mounts.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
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
          'Specifies configuration options for this mount; if set on a specific mount, values will override any global defaults (e.g. the system TTL/Max TTL). Its fields: default_lease_ttl (The default lease duration, specified as a string duration like "5s" or "30m"), max_lease_ttl (The maximum lease duration, specified as a string duration like "5s" or "30m"), audit_non_hmac_request_keys (List of keys that' +
            ' will not be HMAC\'d by audit devices in the request data object), audit_non_hmac_response_keys (List of keys that will not be HMAC\'d by audit devices in the response data object), listing_visibility (Specifies whether to show this mount in the UI-specific listing endpoint. Valid values are "unauth" or "hidden". If not set, behaves like "hidden"), passthrough_request_headers (List of headers to' +
            ' allow and pass from the request to the plugin), allowed_response_headers (List of headers to allow, allowing a plugin to include them in the response), plugin_version (Specifies the semantic version of the plugin to use, e.g. "v1.0.0". If unspecified, the server will select any matching unversioned plugin that may have been registered, the latest versioned plugin registered, or a built-in plugin' +
            " in that order of precedence), force_no_cache (Disable caching).",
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
    readPluginsCatalog: {
      description: "LIST plugins: GET /sys/plugins/catalog.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPluginsCatalog",
        "verb": "GET",
        "path": "sys/plugins/catalog",
      }),
    },
    listPluginsCatalogAuth: {
      description: "LIST plugins: LIST /sys/plugins/catalog/auth.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listPluginsCatalogAuth",
        "verb": "LIST",
        "path": "sys/plugins/catalog/auth",
      }),
    },
    listPluginsCatalogDatabase: {
      description: "LIST plugins: LIST /sys/plugins/catalog/database.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listPluginsCatalogDatabase",
        "verb": "LIST",
        "path": "sys/plugins/catalog/database",
      }),
    },
    listPluginsCatalogSecret: {
      description: "LIST plugins: LIST /sys/plugins/catalog/secret.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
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
  },
};
