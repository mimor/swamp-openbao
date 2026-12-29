/**
 * `@mimor/openbao/identity/mfa` works on second factors, and which logins ask for them.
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

/** Behavior definition of `@mimor/openbao/identity/mfa`. */
export const behavior = {
  type: "@mimor/openbao/identity/mfa",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeMethodDuo: {
      description:
        "Configure Duo MFA method: POST /identity/mfa/method/duo/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        api_hostname: z.string().optional().describe(
          "Documented as required. API hostname for Duo.",
        ),
        integration_key: z.string().meta({ sensitive: true }).optional()
          .describe("Documented as required. Integration key for Duo."),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        push_info: z.string().optional().describe("Push information for Duo."),
        secret_key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Secret key for Duo.",
        ),
        use_passcode: z.boolean().optional().describe(
          "If true, the user is reminded to use the passcode upon MFA validation.",
        ),
        username_format: z.string().optional().describe(
          'A template string for mapping Identity names to MFA methods. Values to substitute should be placed in {{}}. For example, "{{identity.entity.name}}". If blank, the Entity\'s Name field is used as-is.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMethodDuo",
        "verb": "POST",
        "path": "identity/mfa/method/duo/{method_id}?",
        "body": [
          "api_hostname",
          "integration_key",
          "method_name",
          "push_info",
          "secret_key",
          "use_passcode",
          "username_format",
        ],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "hidden": ["integration_key", "secret_key"],
      }),
    },
    readMethodDuo: {
      description: "Read Duo MFA method: GET /identity/mfa/method/duo/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMethodDuo",
        "verb": "GET",
        "path": "identity/mfa/method/duo/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMethodDuo: {
      description:
        "Delete Duo MFA method: DELETE /identity/mfa/method/duo/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "deleteMethodDuo",
        "verb": "DELETE",
        "path": "identity/mfa/method/duo/{id}",
        "open": [],
      }),
    },
    listMethodDuo: {
      description: "List Duo MFA methods: LIST /identity/mfa/method/duo.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listMethodDuo",
        "verb": "LIST",
        "path": "identity/mfa/method/duo",
      }),
    },
    writeLoginEnforcement: {
      description:
        "Create a login enforcement: POST /identity/mfa/login-enforcement/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Name for this login enforcement configuration.",
        ),
        auth_method_accessors: z.array(z.string()).optional().describe(
          "Array of auth mount accessor IDs. If present, only auth methods corresponding to the given accessors are checked during login.",
        ),
        auth_method_types: z.array(z.string()).optional().describe(
          "Array of auth method types. If present, only auth methods corresponding to the given types are checked during login.",
        ),
        identity_entity_ids: z.array(z.string()).optional().describe(
          "Array of identity entity IDs. If present, only entities with the given IDs are checked during login.",
        ),
        identity_group_ids: z.array(z.string()).optional().describe(
          "Array of identity group IDs. If present, only entities belonging to one of the given groups are checked during login.",
        ),
        mfa_method_ids: z.array(z.string()).optional().describe(
          "Documented as required. Array of MFA method UUIDs to use. These will be ORed together, meaning if several IDs are specified, any one of them is sufficient to login.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLoginEnforcement",
        "verb": "POST",
        "path": "identity/mfa/login-enforcement/{name}",
        "body": [
          "auth_method_accessors",
          "auth_method_types",
          "identity_entity_ids",
          "identity_group_ids",
          "mfa_method_ids",
        ],
        "open": [],
      }),
    },
    readLoginEnforcement: {
      description:
        "Read login enforcement: GET /identity/mfa/login-enforcement/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the login enforcement."),
        ...common,
      }),
      execute: run({
        "name": "readLoginEnforcement",
        "verb": "GET",
        "path": "identity/mfa/login-enforcement/{name}",
      }),
    },
    deleteLoginEnforcement: {
      description:
        "Delete login enforcement: DELETE /identity/mfa/login-enforcement/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the login enforcement."),
        ...common,
      }),
      execute: run({
        "name": "deleteLoginEnforcement",
        "verb": "DELETE",
        "path": "identity/mfa/login-enforcement/{name}",
        "open": [],
      }),
    },
    listLoginEnforcement: {
      description:
        "List login enforcements: LIST /identity/mfa/login-enforcement.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listLoginEnforcement",
        "verb": "LIST",
        "path": "identity/mfa/login-enforcement",
      }),
    },
    writeMethodOkta: {
      description:
        "Configure okta MFA method: POST /identity/mfa/method/okta/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        api_token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Okta API key.",
        ),
        base_url: z.string().optional().describe(
          "If set, will be used as the base domain for API requests. Examples are okta.com, oktapreview.com, and okta-emea.com.",
        ),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        org_name: z.string().optional().describe(
          "Documented as required. Name of the organization to be used in the Okta API.",
        ),
        primary_email: z.boolean().optional().describe(
          "If set, the username will only match the primary email for the account.",
        ),
        production: z.boolean().optional().describe(
          "(DEPRECATED) Use base_url instead.",
        ),
        username_format: z.string().optional().describe(
          'A format string for mapping Identity names to MFA method names. Values to substitute should be placed in {{}}. For example, "{{identity.entity.name}}@example.com". If blank, the Entity\'s Name field is used as-is.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMethodOkta",
        "verb": "POST",
        "path": "identity/mfa/method/okta/{method_id}?",
        "body": [
          "api_token",
          "base_url",
          "method_name",
          "org_name",
          "primary_email",
          "production",
          "username_format",
        ],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "hidden": ["api_token"],
      }),
    },
    readMethodOkta: {
      description: "Read okta MFA method: GET /identity/mfa/method/okta/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMethodOkta",
        "verb": "GET",
        "path": "identity/mfa/method/okta/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMethodOkta: {
      description:
        "Delete okta MFA method: DELETE /identity/mfa/method/okta/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "deleteMethodOkta",
        "verb": "DELETE",
        "path": "identity/mfa/method/okta/{id}",
        "open": [],
      }),
    },
    listMethodOkta: {
      description: "List okta MFA methods: LIST /identity/mfa/method/okta.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listMethodOkta",
        "verb": "LIST",
        "path": "identity/mfa/method/okta",
      }),
    },
    writeMethodPingid: {
      description:
        "Configure PingID MFA method: POST /identity/mfa/method/pingid/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        settings_file_base64: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Documented as required. A base64-encoded third-party settings file retrieved from PingID's configuration page.",
          ),
        username_format: z.string().optional().describe(
          'A template string for mapping Identity names to MFA method names. Values to substitute should be placed in {{}}. For example, "{{identity.entity.name}}@example.com". If blank, the Entity\'s Name field is used as-is.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMethodPingid",
        "verb": "POST",
        "path": "identity/mfa/method/pingid/{method_id}?",
        "body": ["method_name", "settings_file_base64", "username_format"],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "hidden": ["settings_file_base64"],
      }),
    },
    readMethodPingid: {
      description:
        "Read PingID MFA method: GET /identity/mfa/method/pingid/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMethodPingid",
        "verb": "GET",
        "path": "identity/mfa/method/pingid/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMethodPingid: {
      description:
        "Delete PingID MFA method: DELETE /identity/mfa/method/pingid/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "deleteMethodPingid",
        "verb": "DELETE",
        "path": "identity/mfa/method/pingid/{id}",
        "open": [],
      }),
    },
    listMethodPingid: {
      description: "List PingID MFA methods: LIST /identity/mfa/method/pingid.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listMethodPingid",
        "verb": "LIST",
        "path": "identity/mfa/method/pingid",
      }),
    },
    writeMethodTotp: {
      description:
        "Configure TOTP MFA method: POST /identity/mfa/method/totp/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        algorithm: z.string().optional().describe(
          'Specifies the hashing algorithm used to generate the TOTP code. Options include "SHA1", "SHA256" and "SHA512".',
        ),
        digits: z.number().int().optional().describe(
          "The number of digits in the generated TOTP token. This value can either be 6 or 8.",
        ),
        issuer: z.string().optional().describe(
          "Documented as required. The name of the key's issuing organization.",
        ),
        key_size: z.number().int().optional().describe(
          "Specifies the size in bytes of the generated key.",
        ),
        max_validation_attempts: z.number().int().optional().describe(
          "The maximum number of consecutive failed validation attempts.",
        ),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          "The length of time used to generate a counter for the TOTP token calculation.",
        ),
        qr_size: z.number().int().optional().describe(
          "The pixel size of the generated square QR code.",
        ),
        skew: z.number().int().optional().describe(
          "The number of delay periods that are allowed when validating a TOTP token. This value can either be 0 or 1.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMethodTotp",
        "verb": "POST",
        "path": "identity/mfa/method/totp/{method_id}?",
        "body": [
          "algorithm",
          "digits",
          "issuer",
          "key_size",
          "max_validation_attempts",
          "method_name",
          "period",
          "qr_size",
          "skew",
        ],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    readMethodTotp: {
      description: "Read TOTP MFA method: GET /identity/mfa/method/totp/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMethodTotp",
        "verb": "GET",
        "path": "identity/mfa/method/totp/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMethodTotp: {
      description:
        "Delete TOTP MFA method: DELETE /identity/mfa/method/totp/:id. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteMethodTotp",
        "verb": "DELETE",
        "path": "identity/mfa/method/totp/{id}",
        "open": [],
        "confirm": "id",
      }),
    },
    listMethodTotp: {
      description: "List TOTP MFA methods: LIST /identity/mfa/method/totp.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listMethodTotp",
        "verb": "LIST",
        "path": "identity/mfa/method/totp",
      }),
    },
    methodTotpGenerate: {
      description:
        "Generate a TOTP MFA secret: POST /identity/mfa/method/totp/generate.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Documented as required. UUID of the MFA method.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "methodTotpGenerate",
        "verb": "POST",
        "path": "identity/mfa/method/totp/generate",
        "body": ["method_id"],
        "closed": ["barcode", "url"],
        "once": true,
      }),
    },
    methodTotpAdminGenerate: {
      description:
        "Administratively generate a TOTP MFA secret: POST /identity/mfa/method/totp/admin-generate.",
      kind: "action" as const,
      arguments: z.object({
        entity_id: z.string().optional().describe(
          "Documented as required. Entity ID on which the generated secret needs to get stored.",
        ),
        method_id: z.string().optional().describe(
          "Documented as required. UUID of the MFA method.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "methodTotpAdminGenerate",
        "verb": "POST",
        "path": "identity/mfa/method/totp/admin-generate",
        "body": ["entity_id", "method_id"],
        "closed": ["barcode", "url"],
        "once": true,
      }),
    },
    methodTotpAdminDestroy: {
      description:
        "Administratively destroy TOTP MFA secret: POST /identity/mfa/method/totp/admin-destroy. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        entity_id: z.string().optional().describe(
          "Documented as required. Entity ID from which the MFA secret should be removed.",
        ),
        method_id: z.string().optional().describe(
          "Documented as required. UUID of the MFA method.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat entity_id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "methodTotpAdminDestroy",
        "verb": "POST",
        "path": "identity/mfa/method/totp/admin-destroy",
        "body": ["entity_id", "method_id"],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "confirm": "entity_id",
      }),
    },
  },
};
