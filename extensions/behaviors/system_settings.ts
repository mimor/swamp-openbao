/**
 * `@mimor/openbao/system/settings` works on the server's settings: quotas, loggers, CORS and headers, raw storage, and its tools.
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

/** Behavior definition of `@mimor/openbao/system/settings`. */
export const behavior = {
  type: "@mimor/openbao/system/settings",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    readConfigAuditingRequestHeaders: {
      description:
        "Read all audited request headers: GET /sys/config/auditing/request-headers.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listConfigUiHeaders",
        "verb": "LIST",
        "path": "sys/config/ui/headers",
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
      arguments: z.object({
        ...common,
      }),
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
  },
};
