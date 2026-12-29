/**
 * `@mimor/openbao/pki` works on a certificate authority: issuers, keys, roles, certificates, revocation lists, ACME and tidying.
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

/** Behavior definition of `@mimor/openbao/pki`. */
export const behavior = {
  type: "@mimor/openbao/pki",
  version: "2026.12.28.8",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    readAcmeDirectory: {
      description: "ACME directories: ACME /pki/acme/directory.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readAcmeDirectory",
        "verb": "ACME",
        "path": "{mount}/acme/directory",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readIssuerAcmeDirectory: {
      description:
        "ACME directories: ACME /pki/issuer/:issuer_ref/acme/directory.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe("The issuer ref."),
        ...common,
      }),
      execute: run({
        "name": "readIssuerAcmeDirectory",
        "verb": "ACME",
        "path": "{mount}/issuer/{issuer_ref}/acme/directory",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readRolesAcmeDirectory: {
      description: "ACME directories: ACME /pki/roles/:role/acme/directory.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        role: z.string().describe("The role."),
        ...common,
      }),
      execute: run({
        "name": "readRolesAcmeDirectory",
        "verb": "ACME",
        "path": "{mount}/roles/{role}/acme/directory",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readIssuerRolesAcmeDirectory: {
      description:
        "ACME directories: ACME /pki/issuer/:issuer_ref/roles/:role/acme/directory.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe("The issuer ref."),
        role: z.string().describe("The role."),
        ...common,
      }),
      execute: run({
        "name": "readIssuerRolesAcmeDirectory",
        "verb": "ACME",
        "path": "{mount}/issuer/{issuer_ref}/roles/{role}/acme/directory",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    acmeNewEab: {
      description: "Get ACME EAB binding token: POST /pki/acme/new-eab.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "acmeNewEab",
        "verb": "POST",
        "path": "{mount}/acme/new-eab",
        "mount": "pki",
        "body": [],
        "closed": ["key"],
        "once": true,
      }),
    },
    issuerAcmeNewEab: {
      description:
        "Get ACME EAB binding token: POST /pki/issuer/:issuer_ref/acme/new-eab.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer name or issuer id",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerAcmeNewEab",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/acme/new-eab",
        "mount": "pki",
        "body": [],
        "closed": ["key"],
        "once": true,
      }),
    },
    rolesAcmeNewEab: {
      description:
        "Get ACME EAB binding token: POST /pki/roles/:role/acme/new-eab.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        role: z.string().describe("The desired role for the acme request"),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rolesAcmeNewEab",
        "verb": "POST",
        "path": "{mount}/roles/{role}/acme/new-eab",
        "mount": "pki",
        "body": [],
        "closed": ["key"],
        "once": true,
      }),
    },
    issuerRolesAcmeNewEab: {
      description:
        "Get ACME EAB binding token: POST /pki/issuer/:issuer_ref/roles/:role/acme/new-eab.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer name or issuer id",
        ),
        role: z.string().describe("The desired role for the acme request"),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerRolesAcmeNewEab",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/roles/{role}/acme/new-eab",
        "mount": "pki",
        "body": [],
        "closed": ["key"],
        "once": true,
      }),
    },
    listEab: {
      description: "List unused ACME EAB binding tokens: LIST /pki/eab.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listEab",
        "verb": "LIST",
        "path": "{mount}/eab",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    deleteEab: {
      description:
        "Delete unused ACME EAB binding tokens: DELETE /pki/eab/:key_id.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        key_id: z.string().describe(
          "The id of the EAB binding token to delete. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteEab",
        "verb": "DELETE",
        "path": "{mount}/eab/{key_id}",
        "mount": "pki",
        "open": [],
      }),
    },
    readConfigAcme: {
      description: "Get ACME configuration: GET /pki/config/acme.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigAcme",
        "verb": "GET",
        "path": "{mount}/config/acme",
        "mount": "pki",
      }),
    },
    writeConfigAcme: {
      description: "Set ACME configuration: POST /pki/config/acme.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        allow_role_ext_key_usage: z.boolean().optional().describe(
          "whether the ExtKeyUsage field from a role is used, defaults to false meaning that certificate will be signed with ServerAuth.",
        ),
        allowed_issuers: z.array(z.string()).optional().describe(
          "Specifies a list issuers allowed to issue certificates via explicit ACME paths. If an allowed role specifies an issuer outside this list, it will be allowed. The default value * allows every issuer within the mount.",
        ),
        allowed_roles: z.array(z.string()).optional().describe(
          "Specifies a list of roles allowed to issue certificates via explicit ACME paths. The default value * allows every role within the mount to be used. If the default_directory_policy specifies a role, it must be allowed under this configuration.",
        ),
        default_directory_policy: z.string().optional().describe(
          "Specifies the behavior of the default ACME directory. Can be forbid, sign-verbatim or a role given by role:<role_name>. If a role is used, it must be present in allowed_roles.",
        ),
        dns_resolver: z.string().optional().describe(
          '<a name="dns_resolver"></a> - An optional overriding DNS resolver to use for challenge verification lookups. When not specified, the default system resolver will be used. This allows domains on peered networks with an accessible DNS resolver to be validated.',
        ),
        eab_policy: z.string().optional().describe(
          'Documented as required. <a name="eab_policy"></a> - Specified policy to enforce around External Account Bindings (EABs). The allowed values are: - not-required, where EABs are not enforced but are validated if specified.',
        ),
        enabled: z.boolean().optional().describe(
          "Whether ACME is enabled on this mount. When ACME is disabled, all requests to ACME directory URLs will return 404.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigAcme",
        "verb": "POST",
        "path": "{mount}/config/acme",
        "mount": "pki",
        "body": [
          "allow_role_ext_key_usage",
          "allowed_issuers",
          "allowed_roles",
          "default_directory_policy",
          "dns_resolver",
          "eab_policy",
          "enabled",
        ],
        "open": [],
      }),
    },
    listRoles: {
      description: "List roles: LIST /pki/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    readRoles: {
      description: "Read role: GET /pki/roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to read. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoles",
        "verb": "GET",
        "path": "{mount}/roles/{name}",
        "mount": "pki",
      }),
    },
    issue: {
      description: "Generate certificate and key: POST /pki/issue/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields. If any requested names do not match role policy, the entire request will be denied.",
        ),
        common_name: z.string().optional().describe(
          "Specifies the requested CN for the certificate. If the CN is allowed by role policy, it will be issued. If more than one common_name is desired, specify the alternative names in the alt_names list. :::warning Note: A value for common_name is required when require_cn is set to true :::",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle; defaults to pem. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the private key and certificate, concatenated;",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies requested IP Subject Alternative Names, in a comma-delimited list. Only valid if the role allows IP SANs (which is the default).",
        ),
        issuer_ref: z.string().optional().describe(
          "Documented as required. Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys when the role allows any key type. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type when the role allows any key type; must be rsa, ed25519, ec, or mldsa. Use the literal empty string when the role's key type should be respected.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Specifies the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "If true, the returned ca_chain field will not include any self-signed CA certificates. Useful if end-users already have the root CA in their trust store.",
        ),
        serial_number: z.string().optional().describe(
          "The Subject's requested serial number, if any. See RFC 4519 Section 2.31 'serialNumber' for a description of this field. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. This has no impact on the final certificate's Serial Number field.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies requested Time To Live. Cannot be greater than the role's max_ttl value. If not provided, the role's ttl value will be used. Note that the role values default to system values if not explicitly set.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list. If any requested URIs do not match role policy, the entire request will be denied.",
        ),
        user_ids: z.array(z.string()).optional().describe(
          "Specifies the comma-separated list of requested User ID (OID 0.9.2342.19200300.100.1.1) Subject values to be placed on the signed certificate. This field is validated against allowed_user_ids on the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issue",
        "verb": "POST",
        "path": "{mount}/issue/{name}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "exclude_cn_from_sans",
          "format",
          "ip_sans",
          "issuer_ref",
          "key_bits",
          "key_type",
          "not_after",
          "not_before",
          "other_sans",
          "private_key_format",
          "remove_roots_from_chain",
          "serial_number",
          "ttl",
          "uri_sans",
          "user_ids",
        ],
        "once": true,
      }),
    },
    issuerIssue: {
      description:
        "Generate certificate and key: POST /pki/issuer/:issuer_ref/issue/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields. If any requested names do not match role policy, the entire request will be denied.",
        ),
        common_name: z.string().optional().describe(
          "Specifies the requested CN for the certificate. If the CN is allowed by role policy, it will be issued. If more than one common_name is desired, specify the alternative names in the alt_names list. :::warning Note: A value for common_name is required when require_cn is set to true :::",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle; defaults to pem. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the private key and certificate, concatenated;",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies requested IP Subject Alternative Names, in a comma-delimited list. Only valid if the role allows IP SANs (which is the default).",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys when the role allows any key type. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type when the role allows any key type; must be rsa, ed25519, ec, or mldsa. Use the literal empty string when the role's key type should be respected.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Specifies the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "If true, the returned ca_chain field will not include any self-signed CA certificates. Useful if end-users already have the root CA in their trust store.",
        ),
        serial_number: z.string().optional().describe(
          "The Subject's requested serial number, if any. See RFC 4519 Section 2.31 'serialNumber' for a description of this field. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. This has no impact on the final certificate's Serial Number field.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies requested Time To Live. Cannot be greater than the role's max_ttl value. If not provided, the role's ttl value will be used. Note that the role values default to system values if not explicitly set.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list. If any requested URIs do not match role policy, the entire request will be denied.",
        ),
        user_ids: z.array(z.string()).optional().describe(
          "Specifies the comma-separated list of requested User ID (OID 0.9.2342.19200300.100.1.1) Subject values to be placed on the signed certificate. This field is validated against allowed_user_ids on the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerIssue",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/issue/{name}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "exclude_cn_from_sans",
          "format",
          "ip_sans",
          "key_bits",
          "key_type",
          "not_after",
          "not_before",
          "other_sans",
          "private_key_format",
          "remove_roots_from_chain",
          "serial_number",
          "ttl",
          "uri_sans",
          "user_ids",
        ],
        "once": true,
      }),
    },
    sign: {
      description: "Sign certificate: POST /pki/sign/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields. If any requested names do not match role policy, the entire request will be denied.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If the CN is allowed by role policy, it will be issued. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the certificate and, if the issuing CA is not an OpenBao-derived self-signed root, it will be concatenated with the certificate.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list. Only valid if the role allows IP SANs (which is the default).",
        ),
        issuer_ref: z.string().optional().describe(
          "Documented as required. Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        private_key_format: z.string().optional().describe(
          'Format for the returned private key. Generally the default will be controlled by the "format" parameter as either base64-encoded DER or PEM-encoded DER. However, this can be set to "pkcs8" to have the returned private key contain base64-encoded pkcs8 or PEM-encoded pkcs8 instead. Defaults to "der".',
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "If true, the returned ca_chain field will not include any self-signed CA certificates. Useful if end-users already have the root CA in their trust store.",
        ),
        serial_number: z.string().optional().describe(
          "The Subject's requested serial number, if any. See RFC 4519 Section 2.31 'serialNumber' for a description of this field. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. This has no impact on the final certificate's Serial Number field.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live. Cannot be greater than the role's max_ttl value. If not provided, the role's ttl value will be used. Note that the role values default to system values if not explicitly set.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list. If any requested URIs do not match role policy, the entire request will be denied.",
        ),
        user_ids: z.array(z.string()).optional().describe(
          "Specifies the comma-separated list of requested User ID (OID 0.9.2342.19200300.100.1.1) Subject values to be placed on the signed certificate. This field is validated against allowed_user_ids on the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "sign",
        "verb": "POST",
        "path": "{mount}/sign/{name}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "csr",
          "exclude_cn_from_sans",
          "format",
          "ip_sans",
          "issuer_ref",
          "not_after",
          "not_before",
          "other_sans",
          "private_key_format",
          "remove_roots_from_chain",
          "serial_number",
          "ttl",
          "uri_sans",
          "user_ids",
        ],
      }),
    },
    issuerSign: {
      description: "Sign certificate: POST /pki/issuer/:issuer_ref/sign/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields. If any requested names do not match role policy, the entire request will be denied.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If the CN is allowed by role policy, it will be issued. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the certificate and, if the issuing CA is not an OpenBao-derived self-signed root, it will be concatenated with the certificate.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list. Only valid if the role allows IP SANs (which is the default).",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        private_key_format: z.string().optional().describe(
          'Format for the returned private key. Generally the default will be controlled by the "format" parameter as either base64-encoded DER or PEM-encoded DER. However, this can be set to "pkcs8" to have the returned private key contain base64-encoded pkcs8 or PEM-encoded pkcs8 instead. Defaults to "der".',
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "If true, the returned ca_chain field will not include any self-signed CA certificates. Useful if end-users already have the root CA in their trust store.",
        ),
        serial_number: z.string().optional().describe(
          "The Subject's requested serial number, if any. See RFC 4519 Section 2.31 'serialNumber' for a description of this field. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. This has no impact on the final certificate's Serial Number field.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live. Cannot be greater than the role's max_ttl value. If not provided, the role's ttl value will be used. Note that the role values default to system values if not explicitly set.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list. If any requested URIs do not match role policy, the entire request will be denied.",
        ),
        user_ids: z.array(z.string()).optional().describe(
          "Specifies the comma-separated list of requested User ID (OID 0.9.2342.19200300.100.1.1) Subject values to be placed on the signed certificate. This field is validated against allowed_user_ids on the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerSign",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/sign/{name}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "csr",
          "exclude_cn_from_sans",
          "format",
          "ip_sans",
          "not_after",
          "not_before",
          "other_sans",
          "private_key_format",
          "remove_roots_from_chain",
          "serial_number",
          "ttl",
          "uri_sans",
          "user_ids",
        ],
      }),
    },
    rootSignIntermediate: {
      description: "Sign intermediate: POST /pki/root/sign-intermediate.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR to be signed.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the certificate and, if the issuing CA is not an OpenBao-derived self-signed root, it will be concatenated with the certificate.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        issuer_name: z.string().optional().describe(
          "Provide a name to the generated or existing issuer, the name must be unique across all issuers and not be the reserved value 'default'",
        ),
        issuer_ref: z.string().optional().describe(
          "Documented as required. Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        max_path_length: z.number().int().optional().describe(
          "Specifies the maximum path length to encode in the generated certificate. -1, means no limit, unless the signing certificate has a maximum path length set, in which case the path length is set to one less than that of the signing certificate. A limit of 0 means a literal path length of zero.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Specifies the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field. Uses duration format strings.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          '<a name="permitted_dns_domains"></a> - A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Supports subdomains via a . in front of the domain, as per RFC 5280 Section 4.2.1.10 - Name Constraints',
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          'Format for the returned private key. Generally the default will be controlled by the "format" parameter as either base64-encoded DER or PEM-encoded DER. However, this can be set to "pkcs8" to have the returned private key contain base64-encoded pkcs8 or PEM-encoded pkcs8 instead. Defaults to "der".',
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "- Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        skid: z.string().optional().describe(
          "Value for the Subject Key Identifier field (RFC 5280 Section 4.2.1.2). Specified as a string in hex format. Default is empty, allowing OpenBao to automatically calculate the SKID according to method one in the above RFC section.",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live (after which the certificate will be expired). This cannot be larger than the engine's max (or, if not set, the system max). However, this can be after the expiration of the signing CA.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_csr_values: z.boolean().optional().describe(
          "If set to true, then: 1) Subject information, including names and alternate names, will be preserved from the CSR rather than using the values provided in the other parameters to this path;",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rootSignIntermediate",
        "verb": "POST",
        "path": "{mount}/root/sign-intermediate",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "country",
          "csr",
          "exclude_cn_from_sans",
          "ext_key_usage",
          "ext_key_usage_oids",
          "format",
          "ip_sans",
          "issuer_name",
          "issuer_ref",
          "key_usage",
          "locality",
          "max_path_length",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "permitted_dns_domains",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "skid",
          "street_address",
          "ttl",
          "uri_sans",
          "use_csr_values",
          "use_pss",
        ],
      }),
    },
    issuerSignIntermediate: {
      description:
        "Sign intermediate: POST /pki/issuer/:issuer_ref/sign-intermediate.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR to be signed.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the certificate and, if the issuing CA is not an OpenBao-derived self-signed root, it will be concatenated with the certificate.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        issuer_name: z.string().optional().describe(
          "Provide a name to the generated or existing issuer, the name must be unique across all issuers and not be the reserved value 'default'",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        max_path_length: z.number().int().optional().describe(
          "Specifies the maximum path length to encode in the generated certificate. -1, means no limit, unless the signing certificate has a maximum path length set, in which case the path length is set to one less than that of the signing certificate. A limit of 0 means a literal path length of zero.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Specifies the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field. Uses duration format strings.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          '<a name="permitted_dns_domains"></a> - A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Supports subdomains via a . in front of the domain, as per RFC 5280 Section 4.2.1.10 - Name Constraints',
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          'Format for the returned private key. Generally the default will be controlled by the "format" parameter as either base64-encoded DER or PEM-encoded DER. However, this can be set to "pkcs8" to have the returned private key contain base64-encoded pkcs8 or PEM-encoded pkcs8 instead. Defaults to "der".',
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "- Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        skid: z.string().optional().describe(
          "Value for the Subject Key Identifier field (RFC 5280 Section 4.2.1.2). Specified as a string in hex format. Default is empty, allowing OpenBao to automatically calculate the SKID according to method one in the above RFC section.",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live (after which the certificate will be expired). This cannot be larger than the engine's max (or, if not set, the system max). However, this can be after the expiration of the signing CA.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_csr_values: z.boolean().optional().describe(
          "If set to true, then: 1) Subject information, including names and alternate names, will be preserved from the CSR rather than using the values provided in the other parameters to this path;",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerSignIntermediate",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/sign-intermediate",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "country",
          "csr",
          "exclude_cn_from_sans",
          "ext_key_usage",
          "ext_key_usage_oids",
          "format",
          "ip_sans",
          "issuer_name",
          "key_usage",
          "locality",
          "max_path_length",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "permitted_dns_domains",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "skid",
          "street_address",
          "ttl",
          "uri_sans",
          "use_csr_values",
          "use_pss",
        ],
      }),
    },
    rootSignSelfIssued: {
      description: "Sign Self-Issued: POST /pki/root/sign-self-issued.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        certificate: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded self-issued certificate.",
        ),
        issuer_ref: z.string().optional().describe(
          "Documented as required. Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        require_matching_certificate_algorithms: z.boolean().optional()
          .describe(
            "If true, requires that the public key algorithm of the CA match that of the submitted certificate.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rootSignSelfIssued",
        "verb": "POST",
        "path": "{mount}/root/sign-self-issued",
        "mount": "pki",
        "body": [
          "certificate",
          "issuer_ref",
          "require_matching_certificate_algorithms",
        ],
      }),
    },
    issuerSignSelfIssued: {
      description:
        "Sign Self-Issued: POST /pki/issuer/:issuer_ref/sign-self-issued.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        certificate: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded self-issued certificate.",
        ),
        require_matching_certificate_algorithms: z.boolean().optional()
          .describe(
            "If true, requires that the public key algorithm of the CA match that of the submitted certificate.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerSignSelfIssued",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/sign-self-issued",
        "mount": "pki",
        "body": ["certificate", "require_matching_certificate_algorithms"],
      }),
    },
    signVerbatim: {
      description: "Sign verbatim: POST /pki/sign-verbatim(/:name).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().optional().describe(
          "Specifies a role. If set, the following parameters from the role will have effect: ttl, max_ttl, generate_lease, no_store, not_before_duration and basic_constraints_valid_for_non_ca.",
        ),
        issuer_ref: z.string().optional().describe(
          "Documented as required. Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR.",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive. To specify no default key usage constraints, set this to an empty list.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.union([z.string(), z.array(z.string())])
          .optional().describe(
            "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
          ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live. Cannot be greater than the engine's max_ttl value. If not provided, the engine's ttl value will be used, which defaults to system values if not explicitly set. See not_after as an alternative for setting an absolute end date (rather than a relative one).",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the certificate and, if the issuing CA is not an OpenBao-derived self-signed root, it will be concatenated with the certificate.",
        ),
        not_before: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "If true, the returned ca_chain field will not include any self-signed CA certificates. Useful if end-users already have the root CA in their trust store.",
        ),
        user_ids: z.union([z.string(), z.array(z.string())]).optional()
          .describe(
            "Specifies the comma-separated list of requested User ID (OID 0.9.2342.19200300.100.1.1) Subject values to be placed on the signed certificate. No validation on names is performed using this endpoint.",
          ),
        basic_constraints_valid_for_non_ca: z.boolean().optional().describe(
          "Mark Basic Constraints valid when issuing non-CA certificates. When the endpoint is used with a role, this parameter overwrites the basic_constraints_valid_for_non_ca value set in the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "signVerbatim",
        "verb": "POST",
        "path": "{mount}/sign-verbatim/{name}?",
        "mount": "pki",
        "body": [
          "issuer_ref",
          "csr",
          "key_usage",
          "ext_key_usage",
          "ext_key_usage_oids",
          "ttl",
          "format",
          "not_before",
          "not_after",
          "signature_bits",
          "use_pss",
          "remove_roots_from_chain",
          "user_ids",
          "basic_constraints_valid_for_non_ca",
        ],
      }),
    },
    issuerSignVerbatim: {
      description:
        "Sign verbatim: POST /pki/issuer/:issuer_ref/sign-verbatim(/:name).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        name: z.string().optional().describe(
          "Specifies a role. If set, the following parameters from the role will have effect: ttl, max_ttl, generate_lease, no_store, not_before_duration and basic_constraints_valid_for_non_ca.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR.",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive. To specify no default key usage constraints, set this to an empty list.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.union([z.string(), z.array(z.string())])
          .optional().describe(
            "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
          ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live. Cannot be greater than the engine's max_ttl value. If not provided, the engine's ttl value will be used, which defaults to system values if not explicitly set. See not_after as an alternative for setting an absolute end date (rather than a relative one).",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the certificate and, if the issuing CA is not an OpenBao-derived self-signed root, it will be concatenated with the certificate.",
        ),
        not_before: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "If true, the returned ca_chain field will not include any self-signed CA certificates. Useful if end-users already have the root CA in their trust store.",
        ),
        user_ids: z.union([z.string(), z.array(z.string())]).optional()
          .describe(
            "Specifies the comma-separated list of requested User ID (OID 0.9.2342.19200300.100.1.1) Subject values to be placed on the signed certificate. No validation on names is performed using this endpoint.",
          ),
        basic_constraints_valid_for_non_ca: z.boolean().optional().describe(
          "Mark Basic Constraints valid when issuing non-CA certificates. When the endpoint is used with a role, this parameter overwrites the basic_constraints_valid_for_non_ca value set in the role.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerSignVerbatim",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/sign-verbatim/{name}?",
        "mount": "pki",
        "body": [
          "csr",
          "key_usage",
          "ext_key_usage",
          "ext_key_usage_oids",
          "ttl",
          "format",
          "not_before",
          "not_after",
          "signature_bits",
          "use_pss",
          "remove_roots_from_chain",
          "user_ids",
          "basic_constraints_valid_for_non_ca",
        ],
      }),
    },
    revoke: {
      description:
        "Revoke certificate: POST /pki/revoke. A revocation cannot be taken back.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        certificate: z.string().optional().describe(
          "Specifies the certificate to revoke, in PEM format. This certificate must have been signed by one of the issuers in this mount in order to be accepted for revocation.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the serial number of the certificate to revoke, in hyphen-separated or colon-separated hexadecimal.",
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
        "path": "{mount}/revoke",
        "mount": "pki",
        "body": ["certificate", "serial_number"],
      }),
    },
    revokeWithKey: {
      description:
        "Revoke certificate with private key: POST /pki/revoke-with-key. A revocation cannot be taken back.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        certificate: z.string().optional().describe(
          "Specifies the certificate to revoke, in PEM format. This certificate must have been signed by one of the issuers in this mount in order to be accepted for revocation.",
        ),
        private_key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the private key (in PEM format) corresponding to the certificate issued by OpenBao that is attempted to be revoked.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the serial number of the certificate to revoke, in hyphen-separated or colon-separated hexadecimal.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "revokeWithKey",
        "verb": "POST",
        "path": "{mount}/revoke-with-key",
        "mount": "pki",
        "body": ["certificate", "private_key", "serial_number"],
        "hidden": ["private_key"],
      }),
    },
    listCertsRevoked: {
      description: "List revoked certificates: LIST /pki/certs/revoked.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listCertsRevoked",
        "verb": "LIST",
        "path": "{mount}/certs/revoked",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    listCertsRevocationQueue: {
      description:
        "List revocation requests: LIST /pki/certs/revocation-queue. Documented, but OpenBao 2.7.4 does not have it.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listCertsRevocationQueue",
        "verb": "LIST",
        "path": "{mount}/certs/revocation-queue",
        "mount": "pki",
      }),
    },
    listCelRoles: {
      description: "List CEL roles: LIST /pki/cel/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listCelRoles",
        "verb": "LIST",
        "path": "{mount}/cel/roles",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    readCelRoles: {
      description: "Read CEL role: GET /pki/cel/roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to read. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCelRoles",
        "verb": "GET",
        "path": "{mount}/cel/roles/{name}",
        "mount": "pki",
      }),
    },
    celIssue: {
      description:
        "Generate certificate and key against CEL role: POST /pki/cel/issue/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL. - Any arbitrary field can be provided and will be used if recognized in the CEL program. :::info Note Every key/value pair in the request body is forwarded to the CEL request object.",
        ),
        key_bits: z.number().int().optional().describe(
          "The number of bits to use. Allowed values are 0 (universal default); with rsa key_type: 2048 (default), 3072, or 4096; with ec key_type: 224, 256 (default), 384, or 521; ignored with ed25519; with mldsa key_type: 44 (default), 65, or 87.",
        ),
        key_type: z.string().optional().describe(
          'The type of key to use; defaults to the empty string to use whatever is specified by the role. "rsa", "ec", "ed25519", and "mldsa" are the only valid values outside of the empty string.',
        ),
        not_after: z.string().optional().describe(
          "Set the not after field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before_duration: z.number().int().optional().describe(
          "The duration in seconds before now which the certificate needs to be backdated by.",
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "Whether or not to remove self-signed CA certificates in the output of the ca_chain field.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The requested Time To Live for the certificate; sets the expiration date. If not specified the role default, backend default, or system default TTL is used, in that order. Cannot be larger than the role max TTL.",
        ),
        use_pss: z.boolean().optional().describe(
          "Whether or not to use PSS signatures when using a RSA key-type issuer. Defaults to false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "celIssue",
        "verb": "POST",
        "path": "{mount}/cel/issue/{name}",
        "mount": "pki",
        "body": [
          "key_bits",
          "key_type",
          "not_after",
          "not_before",
          "not_before_duration",
          "remove_roots_from_chain",
          "signature_bits",
          "ttl",
          "use_pss",
        ],
        "once": true,
      }),
    },
    celSign: {
      description:
        "Sign certificate against CEL role: POST /pki/cel/sign/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL.",
        ),
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR. - Any arbitrary field can be provided and will be used if recognized in the CEL program. :::info Note Every key/value pair in the request body is forwarded to the CEL request object. A CEL program may decide which of these parameters to honour, ignore, or override. :::",
        ),
        not_after: z.string().optional().describe(
          "Set the not after field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before_duration: z.number().int().optional().describe(
          "The duration in seconds before now which the certificate needs to be backdated by.",
        ),
        remove_roots_from_chain: z.boolean().optional().describe(
          "Whether or not to remove self-signed CA certificates in the output of the ca_chain field.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The requested Time To Live for the certificate; sets the expiration date. If not specified the role default, backend default, or system default TTL is used, in that order. Cannot be larger than the role max TTL.",
        ),
        use_pss: z.boolean().optional().describe(
          "Whether or not to use PSS signatures when using a RSA key-type issuer. Defaults to false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "celSign",
        "verb": "POST",
        "path": "{mount}/cel/sign/{name}",
        "mount": "pki",
        "body": [
          "csr",
          "not_after",
          "not_before",
          "not_before_duration",
          "remove_roots_from_chain",
          "signature_bits",
          "ttl",
          "use_pss",
        ],
      }),
    },
    listIssuers: {
      description: "List issuers: LIST /pki/issuers.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listIssuers",
        "verb": "LIST",
        "path": "{mount}/issuers",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    readCertCa: {
      description: "Read issuer certificate: GET /pki/cert/ca.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertCa",
        "verb": "GET",
        "path": "{mount}/cert/ca",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCa: {
      description: "Read issuer certificate: GET /pki/ca.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCa",
        "verb": "GET",
        "path": "{mount}/ca",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCaPem: {
      description: "Read issuer certificate: GET /pki/ca/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCaPem",
        "verb": "GET",
        "path": "{mount}/ca/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerJson: {
      description: "Read issuer certificate: GET /pki/issuer/:issuer_ref/json.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerJson",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/json",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readIssuerDer: {
      description: "Read issuer certificate: GET /pki/issuer/:issuer_ref/der.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerDer",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/der",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerPem: {
      description: "Read issuer certificate: GET /pki/issuer/:issuer_ref/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerPem",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCaChain: {
      description: "Read default issuer certificate chain: GET /pki/ca_chain.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCaChain",
        "verb": "GET",
        "path": "{mount}/ca_chain",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCertCaChain: {
      description:
        "Read default issuer certificate chain: GET /pki/cert/ca_chain.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertCaChain",
        "verb": "GET",
        "path": "{mount}/cert/ca_chain",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCertCrl: {
      description: "Read issuer CRL: GET /pki/cert/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertCrl",
        "verb": "GET",
        "path": "{mount}/cert/crl",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCrl: {
      description: "Read issuer CRL: GET /pki/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrl",
        "verb": "GET",
        "path": "{mount}/crl",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCrlPem: {
      description: "Read issuer CRL: GET /pki/crl/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrlPem",
        "verb": "GET",
        "path": "{mount}/crl/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCertDeltaCrl: {
      description: "Read issuer CRL: GET /pki/cert/delta-crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertDeltaCrl",
        "verb": "GET",
        "path": "{mount}/cert/delta-crl",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCrlDelta: {
      description: "Read issuer CRL: GET /pki/crl/delta.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrlDelta",
        "verb": "GET",
        "path": "{mount}/crl/delta",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCrlDeltaPem: {
      description: "Read issuer CRL: GET /pki/crl/delta/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrlDeltaPem",
        "verb": "GET",
        "path": "{mount}/crl/delta/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrl: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrl",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDer: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/der.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDer",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/der",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlPem: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlPem",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDelta: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/delta.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDelta",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/delta",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDeltaDer: {
      description:
        "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/delta/der.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDeltaDer",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/delta/der",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDeltaPem: {
      description:
        "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/delta/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDeltaPem",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/delta/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readOcsp: {
      description: "OCSP request: GET /pki/ocsp/:request.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        request: z.string().describe("The request."),
        ...common,
      }),
      execute: run({
        "name": "readOcsp",
        "verb": "GET",
        "path": "{mount}/ocsp/{request}",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    writeOcsp: {
      description: "OCSP request: POST /pki/ocsp.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        file: z.string().describe("The file with the OCSP request, in DER."),
        ...common,
      }),
      execute: run({
        "name": "writeOcsp",
        "verb": "POST",
        "path": "{mount}/ocsp",
        "mount": "pki",
        "upload": "file",
        "sends": "application/ocsp-request",
        "open": [],
        "anonymous": true,
        "file": true,
      }),
    },
    listCerts: {
      description: "List certificates: LIST /pki/certs.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listCerts",
        "verb": "LIST",
        "path": "{mount}/certs",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    listCertsDetailed: {
      description: "List certificates: LIST /pki/certs/detailed.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listCertsDetailed",
        "verb": "LIST",
        "path": "{mount}/certs/detailed",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    readCert: {
      description: "Read certificate: GET /pki/cert/:serial.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        serial: z.string().describe(
          'Specifies the serial of the key to read. This is part of the request URL. Valid values for serial are: <a name="read-certificate-serial-param-values"></a>',
        ),
        ...common,
      }),
      execute: run({
        "name": "readCert",
        "verb": "GET",
        "path": "{mount}/cert/{serial}",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCertRaw: {
      description: "Read certificate: GET /pki/cert/:serial/raw.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        serial: z.string().describe(
          'Specifies the serial of the key to read. This is part of the request URL. Valid values for serial are: <a name="read-certificate-serial-param-values"></a>',
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertRaw",
        "verb": "GET",
        "path": "{mount}/cert/{serial}/raw",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCertRawPem: {
      description: "Read certificate: GET /pki/cert/:serial/raw/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        serial: z.string().describe(
          'Specifies the serial of the key to read. This is part of the request URL. Valid values for serial are: <a name="read-certificate-serial-param-values"></a>',
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertRawPem",
        "verb": "GET",
        "path": "{mount}/cert/{serial}/raw/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    listKeys: {
      description: "List keys: LIST /pki/keys.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listKeys",
        "verb": "LIST",
        "path": "{mount}/keys",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    keysGenerate: {
      description: "Generate key: POST /pki/keys/generate/:type.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of the key to create. If exported, the private key will be returned in the response; if internal the private key will not be returned and _cannot be retrieved later_. If kms, we expect the external_key_ref parameter to refer to an external key.",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysGenerate",
        "verb": "POST",
        "path": "{mount}/keys/generate/{type}",
        "mount": "pki",
        "body": ["key_name", "key_type", "key_bits", "external_key_ref"],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
      }),
    },
    rootGenerate: {
      description: "Generate root: POST /pki/root/generate/:type.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of the root to create. If exported, the private key will be returned in the response; if internal the private key will not be returned and _cannot be retrieved later_; if existing, we use the value of the key_ref parameter to find existing key material to create the root CA;",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the private key (if exported) and certificate, concatenated;",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        issuer_name: z.string().optional().describe(
          'Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default. When no value is supplied and the path is /pki/root/rotate/:type, the default value of "next" will be used.',
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_ref: z.string().optional().describe(
          "Specifies the key (either default, by name, or by identifier) to use for generating this request. Only suitable for type=existing requests. This is different from external_key_ref.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms or type=existing. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        max_path_length: z.number().int().optional().describe(
          "Specifies the maximum path length to encode in the generated certificate. -1 means no limit. Unless the signing certificate has a maximum path length set, in which case the path length is set to one less than that of the signing certificate. A limit of 0 means a literal path length of zero.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field. Uses duration format strings.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          "A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Note that subdomains are allowed, as per RFC 5280 Section 4.2.1.10 - Name Constraints.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "- Specifies the default Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live (after which the certificate will be expired). This cannot be larger than the engine's max (or, if not set, the system max). See not_after as an alternative for setting an absolute end date (rather than a relative one).",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_pss: z.boolean().optional().describe(
          "Whether or not to use PSS signatures when using a RSA key-type issuer. Defaults to false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rootGenerate",
        "verb": "POST",
        "path": "{mount}/root/generate/{type}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "country",
          "exclude_cn_from_sans",
          "ext_key_usage",
          "ext_key_usage_oids",
          "external_key_ref",
          "format",
          "ip_sans",
          "issuer_name",
          "key_bits",
          "key_name",
          "key_ref",
          "key_type",
          "key_usage",
          "locality",
          "max_path_length",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "permitted_dns_domains",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "street_address",
          "ttl",
          "uri_sans",
          "use_pss",
        ],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
      }),
    },
    writeIssuersGenerateRoot: {
      description: "Generate root: POST /pki/issuers/generate/root/:type.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of the root to create. If exported, the private key will be returned in the response; if internal the private key will not be returned and _cannot be retrieved later_; if existing, we use the value of the key_ref parameter to find existing key material to create the root CA;",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the private key (if exported) and certificate, concatenated;",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        issuer_name: z.string().optional().describe(
          'Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default. When no value is supplied and the path is /pki/root/rotate/:type, the default value of "next" will be used.',
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_ref: z.string().optional().describe(
          "Specifies the key (either default, by name, or by identifier) to use for generating this request. Only suitable for type=existing requests. This is different from external_key_ref.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms or type=existing. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        max_path_length: z.number().int().optional().describe(
          "Specifies the maximum path length to encode in the generated certificate. -1 means no limit. Unless the signing certificate has a maximum path length set, in which case the path length is set to one less than that of the signing certificate. A limit of 0 means a literal path length of zero.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field. Uses duration format strings.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          "A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Note that subdomains are allowed, as per RFC 5280 Section 4.2.1.10 - Name Constraints.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "- Specifies the default Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live (after which the certificate will be expired). This cannot be larger than the engine's max (or, if not set, the system max). See not_after as an alternative for setting an absolute end date (rather than a relative one).",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_pss: z.boolean().optional().describe(
          "Whether or not to use PSS signatures when using a RSA key-type issuer. Defaults to false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeIssuersGenerateRoot",
        "verb": "POST",
        "path": "{mount}/issuers/generate/root/{type}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "country",
          "exclude_cn_from_sans",
          "ext_key_usage",
          "ext_key_usage_oids",
          "external_key_ref",
          "format",
          "ip_sans",
          "issuer_name",
          "key_bits",
          "key_name",
          "key_ref",
          "key_type",
          "key_usage",
          "locality",
          "max_path_length",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "permitted_dns_domains",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "street_address",
          "ttl",
          "uri_sans",
          "use_pss",
        ],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
      }),
    },
    rootRotate: {
      description: "Generate root: POST /pki/root/rotate/:type.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of the root to create. If exported, the private key will be returned in the response; if internal the private key will not be returned and _cannot be retrieved later_; if existing, we use the value of the key_ref parameter to find existing key material to create the root CA;",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the default extended key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. :::warning Note: This value is only used as a default when the ExtendedKeyUsage extension is missing from the CSR. :::",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. Can be pem, der, or pem_bundle. If der, the output is base64 encoded. If pem_bundle, the certificate field will contain the private key (if exported) and certificate, concatenated;",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        issuer_name: z.string().optional().describe(
          'Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default. When no value is supplied and the path is /pki/root/rotate/:type, the default value of "next" will be used.',
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_ref: z.string().optional().describe(
          "Specifies the key (either default, by name, or by identifier) to use for generating this request. Only suitable for type=existing requests. This is different from external_key_ref.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms or type=existing. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the default key usage constraint on the issued certificate. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        max_path_length: z.number().int().optional().describe(
          "Specifies the maximum path length to encode in the generated certificate. -1 means no limit. Unless the signing certificate has a maximum path length set, in which case the path length is set to one less than that of the signing certificate. A limit of 0 means a literal path length of zero.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field. Uses duration format strings.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          "A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Note that subdomains are allowed, as per RFC 5280 Section 4.2.1.10 - Name Constraints.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "- Specifies the default Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested Time To Live (after which the certificate will be expired). This cannot be larger than the engine's max (or, if not set, the system max). See not_after as an alternative for setting an absolute end date (rather than a relative one).",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_pss: z.boolean().optional().describe(
          "Whether or not to use PSS signatures when using a RSA key-type issuer. Defaults to false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rootRotate",
        "verb": "POST",
        "path": "{mount}/root/rotate/{type}",
        "mount": "pki",
        "body": [
          "alt_names",
          "common_name",
          "country",
          "exclude_cn_from_sans",
          "ext_key_usage",
          "ext_key_usage_oids",
          "external_key_ref",
          "format",
          "ip_sans",
          "issuer_name",
          "key_bits",
          "key_name",
          "key_ref",
          "key_type",
          "key_usage",
          "locality",
          "max_path_length",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "permitted_dns_domains",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "street_address",
          "ttl",
          "uri_sans",
          "use_pss",
        ],
        "once": true,
      }),
    },
    intermediateGenerate: {
      description:
        "Generate intermediate CSR: POST /pki/intermediate/generate/:type.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of the intermediate to create. If exported, the private key will be returned in the response; if internal the private key will not be returned and _cannot be retrieved later_; if existing, we expect the key_ref parameter to use existing key material to create the CSR;",
        ),
        add_basic_constraints: z.boolean().optional().describe(
          "Whether to add a Basic Constraints extension with CA: true. Only needed as a workaround in some compatibility scenarios with Active Directory Certificate Services.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. This can be pem, der, or pem_bundle; defaults to pem. If der, the output is base64 encoded. If pem_bundle, the csr field will contain the private key (if exported) and CSR, concatenated.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_ref: z.string().optional().describe(
          "Specifies the key (either default, by name, or by identifier) to use for generating this request. Only suitable for type=existing requests.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms or type=existing. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        not_after: z.string().optional().describe(
          "Set the not after field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "The duration before now which the certificate needs to be backdated by.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The requested Time To Live for the certificate; sets the expiration date. If not specified the role default, backend default, or system default TTL is used, in that order. Cannot be larger than the mount max TTL.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "intermediateGenerate",
        "verb": "POST",
        "path": "{mount}/intermediate/generate/{type}",
        "mount": "pki",
        "body": [
          "add_basic_constraints",
          "alt_names",
          "common_name",
          "country",
          "exclude_cn_from_sans",
          "external_key_ref",
          "format",
          "ip_sans",
          "key_bits",
          "key_name",
          "key_ref",
          "key_type",
          "locality",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "street_address",
          "ttl",
          "uri_sans",
          "use_pss",
        ],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
      }),
    },
    writeIssuersGenerateIntermediate: {
      description:
        "Generate intermediate CSR: POST /pki/issuers/generate/intermediate/:type.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of the intermediate to create. If exported, the private key will be returned in the response; if internal the private key will not be returned and _cannot be retrieved later_; if existing, we expect the key_ref parameter to use existing key material to create the CSR;",
        ),
        add_basic_constraints: z.boolean().optional().describe(
          "Whether to add a Basic Constraints extension with CA: true. Only needed as a workaround in some compatibility scenarios with Active Directory Certificate Services.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. This can be pem, der, or pem_bundle; defaults to pem. If der, the output is base64 encoded. If pem_bundle, the csr field will contain the private key (if exported) and CSR, concatenated.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_ref: z.string().optional().describe(
          "Specifies the key (either default, by name, or by identifier) to use for generating this request. Only suitable for type=existing requests.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms or type=existing. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        not_after: z.string().optional().describe(
          "Set the not after field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "The duration before now which the certificate needs to be backdated by.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The requested Time To Live for the certificate; sets the expiration date. If not specified the role default, backend default, or system default TTL is used, in that order. Cannot be larger than the mount max TTL.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeIssuersGenerateIntermediate",
        "verb": "POST",
        "path": "{mount}/issuers/generate/intermediate/{type}",
        "mount": "pki",
        "body": [
          "add_basic_constraints",
          "alt_names",
          "common_name",
          "country",
          "exclude_cn_from_sans",
          "external_key_ref",
          "format",
          "ip_sans",
          "key_bits",
          "key_name",
          "key_ref",
          "key_type",
          "locality",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "street_address",
          "ttl",
          "uri_sans",
          "use_pss",
        ],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
      }),
    },
    intermediateCrossSign: {
      description:
        "Generate intermediate CSR: POST /pki/intermediate/cross-sign.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        add_basic_constraints: z.boolean().optional().describe(
          "Whether to add a Basic Constraints extension with CA: true. Only needed as a workaround in some compatibility scenarios with Active Directory Certificate Services.",
        ),
        alt_names: z.string().optional().describe(
          "Specifies the requested Subject Alternative Names, in a comma-delimited list. These can be host names or email addresses; they will be parsed into their respective fields.",
        ),
        common_name: z.string().optional().describe(
          "Documented as required. Specifies the requested CN for the certificate. If more than one common_name is desired, specify the alternative names in the alt_names list.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        exclude_cn_from_sans: z.boolean().optional().describe(
          "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
        ),
        exported: z.string().optional().describe(
          'Must be "internal", "exported" or "kms". If set to "exported", the generated private key will be returned. This is your *only* chance to retrieve the private key!',
        ),
        external_key_ref: z.string().optional().describe(
          "When type=kms, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        format: z.string().optional().describe(
          "Specifies the format for returned data. This can be pem, der, or pem_bundle; defaults to pem. If der, the output is base64 encoded. If pem_bundle, the csr field will contain the private key (if exported) and CSR, concatenated.",
        ),
        ip_sans: z.array(z.string()).optional().describe(
          "Specifies the requested IP Subject Alternative Names, in a comma-delimited list.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_name: z.string().optional().describe(
          "When a new key is created with this request, optionally specifies the name for this. The global ref default may not be used as a name.",
        ),
        key_ref: z.string().optional().describe(
          "Specifies the key (either default, by name, or by identifier) to use for generating this request. Only suitable for type=existing requests.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519, ec, or mldsa. Ignored when type=kms or type=existing. :::warning Note: In FIPS 140-2 mode, the following algorithms are not certified and thus should not be used: ed25519. :::",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        not_after: z.string().optional().describe(
          "Set the not after field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before: z.string().optional().describe(
          "Set the not before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "The duration before now which the certificate needs to be backdated by.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The requested Time To Live for the certificate; sets the expiration date. If not specified the role default, backend default, or system default TTL is used, in that order. Cannot be larger than the mount max TTL.",
        ),
        uri_sans: z.array(z.string()).optional().describe(
          "Specifies the requested URI Subject Alternative Names, in a comma-delimited list.",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "intermediateCrossSign",
        "verb": "POST",
        "path": "{mount}/intermediate/cross-sign",
        "mount": "pki",
        "body": [
          "add_basic_constraints",
          "alt_names",
          "common_name",
          "country",
          "exclude_cn_from_sans",
          "exported",
          "external_key_ref",
          "format",
          "ip_sans",
          "key_bits",
          "key_name",
          "key_ref",
          "key_type",
          "locality",
          "not_after",
          "not_before",
          "not_before_duration",
          "organization",
          "other_sans",
          "ou",
          "postal_code",
          "private_key_format",
          "province",
          "serial_number",
          "signature_bits",
          "street_address",
          "ttl",
          "uri_sans",
          "use_pss",
        ],
        "once": true,
      }),
    },
    writeConfigCa: {
      description: "Import CA certificates and keys: POST /pki/config/ca.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        pem_bundle: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the unencrypted private key and certificate, concatenated in PEM format. :::warning Note: this parameter is on the /pki/config/ca and /pki/issuers/import/* paths; it is not on the /pki/intermediate/set-signed path. :::",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigCa",
        "verb": "POST",
        "path": "{mount}/config/ca",
        "mount": "pki",
        "body": ["pem_bundle"],
        "hidden": ["pem_bundle"],
      }),
    },
    writeIssuersImportBundle: {
      description:
        "Import CA certificates and keys: POST /pki/issuers/import/bundle.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        pem_bundle: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the unencrypted private key and certificate, concatenated in PEM format. :::warning Note: this parameter is on the /pki/config/ca and /pki/issuers/import/* paths; it is not on the /pki/intermediate/set-signed path. :::",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeIssuersImportBundle",
        "verb": "POST",
        "path": "{mount}/issuers/import/bundle",
        "mount": "pki",
        "body": ["pem_bundle"],
        "hidden": ["pem_bundle"],
      }),
    },
    writeIssuersImportCert: {
      description:
        "Import CA certificates and keys: POST /pki/issuers/import/cert.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        pem_bundle: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the unencrypted private key and certificate, concatenated in PEM format. :::warning Note: this parameter is on the /pki/config/ca and /pki/issuers/import/* paths; it is not on the /pki/intermediate/set-signed path. :::",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeIssuersImportCert",
        "verb": "POST",
        "path": "{mount}/issuers/import/cert",
        "mount": "pki",
        "body": ["pem_bundle"],
        "hidden": ["pem_bundle"],
      }),
    },
    intermediateSetSigned: {
      description:
        "Import CA certificates and keys: POST /pki/intermediate/set-signed.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        certificate: z.string().optional().describe(
          "Documented as required. Specifies the certificates to import, concatenated in PEM format. :::warning Note: this parameter is only on the /pki/intermediate/set-signed path. :::",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "intermediateSetSigned",
        "verb": "POST",
        "path": "{mount}/intermediate/set-signed",
        "mount": "pki",
        "body": ["certificate"],
      }),
    },
    readIssuer: {
      description: "Read issuer: GET /pki/issuer/:issuer_ref.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuer",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}",
        "mount": "pki",
      }),
    },
    writeIssuer: {
      description:
        "Update issuer: POST /pki/issuer/:issuer_ref. Replaces the whole of it: what is left out goes back to its default. See patchIssuer.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        crl_distribution_points: z.array(z.string()).optional().describe(
          "Specifies the URL values for the CRL Distribution Points field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.1.13 for information about the CRL Distribution Points field.",
        ),
        delta_crl_distribution_points: z.array(z.string()).optional().describe(
          "Specifies the URL values for the Delta CRL Distribution Points field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.1.15 and Section 5.2.6 for information about the Delta CRL Distribution Points field.",
        ),
        enable_aia_url_templating: z.boolean().optional().describe(
          '<a name="enable_aia_url_templating"></a> - Specifies that the above AIA URL values (issuing_certificates, crl_distribution_points, delta_crl_distribution_points, and ocsp_servers) should be templated.',
        ),
        issuer_name: z.string().optional().describe(
          "Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default.",
        ),
        issuing_certificates: z.array(z.string()).optional().describe(
          "Specifies the URL values for the Issuing Certificate field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.2.1 for information about the Authority Information Access field.",
        ),
        leaf_not_after_behavior: z.string().optional().describe(
          '<a name="leaf_not_after_behavior"></a> - Behavior of a leaf\'s NotAfter field during issuance. Valid options are:',
        ),
        manual_chain: z.array(z.string()).optional().describe(
          "Chain of issuer references to build this issuer's computed CAChain field from, when non-empty. :::warning Note: the manual_chain field is an advanced field useful when automatic chain building isn't desired. The first element _must_ be the present issuer's reference.",
        ),
        ocsp_servers: z.array(z.string()).optional().describe(
          "Specifies the URL values for the OCSP Servers field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.2.1 for information about the Authority Information Access field.",
        ),
        revocation_signature_algorithm: z.string().optional().describe(
          "Which signature algorithm to use when building CRLs. See Go's x509.SignatureAlgorithm constant for possible values. This flag allows control over hash function and signature scheme (PKCS#1v1.5 vs PSS).",
        ),
        usage: z.array(z.string()).optional().describe(
          "Allowed usages for this issuer. Valid options are:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeIssuer",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}",
        "mount": "pki",
        "body": [
          "crl_distribution_points",
          "delta_crl_distribution_points",
          "enable_aia_url_templating",
          "issuer_name",
          "issuing_certificates",
          "leaf_not_after_behavior",
          "manual_chain",
          "ocsp_servers",
          "revocation_signature_algorithm",
          "usage",
        ],
      }),
    },
    patchIssuer: {
      description: "Update issuer: PATCH /pki/issuer/:issuer_ref.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        crl_distribution_points: z.array(z.string()).optional().describe(
          "Specifies the URL values for the CRL Distribution Points field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.1.13 for information about the CRL Distribution Points field.",
        ),
        delta_crl_distribution_points: z.array(z.string()).optional().describe(
          "Specifies the URL values for the Delta CRL Distribution Points field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.1.15 and Section 5.2.6 for information about the Delta CRL Distribution Points field.",
        ),
        enable_aia_url_templating: z.boolean().optional().describe(
          '<a name="enable_aia_url_templating"></a> - Specifies that the above AIA URL values (issuing_certificates, crl_distribution_points, delta_crl_distribution_points, and ocsp_servers) should be templated.',
        ),
        issuer_name: z.string().optional().describe(
          "Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default.",
        ),
        issuing_certificates: z.array(z.string()).optional().describe(
          "Specifies the URL values for the Issuing Certificate field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.2.1 for information about the Authority Information Access field.",
        ),
        leaf_not_after_behavior: z.string().optional().describe(
          '<a name="leaf_not_after_behavior"></a> - Behavior of a leaf\'s NotAfter field during issuance. Valid options are:',
        ),
        manual_chain: z.array(z.string()).optional().describe(
          "Chain of issuer references to build this issuer's computed CAChain field from, when non-empty. :::warning Note: the manual_chain field is an advanced field useful when automatic chain building isn't desired. The first element _must_ be the present issuer's reference.",
        ),
        ocsp_servers: z.array(z.string()).optional().describe(
          "Specifies the URL values for the OCSP Servers field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.2.1 for information about the Authority Information Access field.",
        ),
        revocation_signature_algorithm: z.string().optional().describe(
          "Which signature algorithm to use when building CRLs. See Go's x509.SignatureAlgorithm constant for possible values. This flag allows control over hash function and signature scheme (PKCS#1v1.5 vs PSS).",
        ),
        usage: z.array(z.string()).optional().describe(
          "Allowed usages for this issuer. Valid options are:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchIssuer",
        "verb": "PATCH",
        "path": "{mount}/issuer/{issuer_ref}",
        "mount": "pki",
        "body": [
          "crl_distribution_points",
          "delta_crl_distribution_points",
          "enable_aia_url_templating",
          "issuer_name",
          "issuing_certificates",
          "leaf_not_after_behavior",
          "manual_chain",
          "ocsp_servers",
          "revocation_signature_algorithm",
          "usage",
        ],
      }),
    },
    issuerRevoke: {
      description:
        "Revoke issuer: POST /pki/issuer/:issuer_ref/revoke. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          'Reference to a existing issuer; either "default" for the configured default issuer, an identifier or the name assigned to the issuer.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat issuer_ref.",
        ),
        ...common,
      }),
      execute: run({
        "name": "issuerRevoke",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/revoke",
        "mount": "pki",
        "body": [],
        "confirm": "issuer_ref",
      }),
    },
    deleteIssuer: {
      description:
        "Delete issuer: DELETE /pki/issuer/:issuer_ref. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          'Reference to a existing issuer; either "default" for the configured default issuer, an identifier or the name assigned to the issuer.',
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat issuer_ref.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteIssuer",
        "verb": "DELETE",
        "path": "{mount}/issuer/{issuer_ref}",
        "mount": "pki",
        "open": [],
        "confirm": "issuer_ref",
      }),
    },
    keysImport: {
      description: "Import key: POST /pki/keys/import.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        key_name: z.string().optional().describe(
          "Provides a name to the specified key. The name must be unique across all keys and not be the reserved value default.",
        ),
        pem_bundle: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the unencrypted private key in PEM format.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysImport",
        "verb": "POST",
        "path": "{mount}/keys/import",
        "mount": "pki",
        "body": ["key_name", "pem_bundle"],
        "hidden": ["pem_bundle"],
      }),
    },
    readKey: {
      description: "Read key: GET /pki/key/:key_ref.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        key_ref: z.string().describe(
          "Reference to an existing key, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default key, or the name assigned to a key. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readKey",
        "verb": "GET",
        "path": "{mount}/key/{key_ref}",
        "mount": "pki",
      }),
    },
    writeKey: {
      description:
        "Update key: POST /pki/key/:key_ref. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        key_ref: z.string().describe(
          "Reference to an existing key, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default key, or the name assigned to a key. This parameter is part of the request URL.",
        ),
        key_name: z.string().optional().describe(
          "Provides a name to the specified key. The name must be unique across all keys and not be the reserved value default.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKey",
        "verb": "POST",
        "path": "{mount}/key/{key_ref}",
        "mount": "pki",
        "body": ["key_name"],
      }),
    },
    deleteKey: {
      description: "Delete key: DELETE /pki/key/:key_ref. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        key_ref: z.string().describe(
          'Reference to key; either "default" for the configured default key, an identifier of a key, or the name assigned to the key.',
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat key_ref.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteKey",
        "verb": "DELETE",
        "path": "{mount}/key/{key_ref}",
        "mount": "pki",
        "open": [],
        "confirm": "key_ref",
      }),
    },
    deleteRoot: {
      description:
        "Delete all issuers and keys: DELETE /pki/root. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat mount.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoot",
        "verb": "DELETE",
        "path": "{mount}/root",
        "mount": "pki",
        "open": [],
        "confirm": "mount",
      }),
    },
    writeRoles: {
      description:
        "Create/Update role: POST /pki/roles/:name. Replaces the whole of it: what is left out goes back to its default. See patchRoles.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create. This is part of the request URL.",
        ),
        allow_any_name: z.boolean().optional().describe(
          "Specifies if clients can request any CN. Useful in some circumstances, but make sure you understand whether it is appropriate for your installation before enabling it.",
        ),
        allow_bare_domains: z.boolean().optional().describe(
          "Specifies if clients can request certificates matching the value of the actual domains themselves; e.g.",
        ),
        allow_glob_domains: z.boolean().optional().describe(
          "Allows names specified in allowed_domains to contain glob patterns (e.g. ftp*.example.com). Clients will be allowed to request certificates with names matching the glob patterns. :::warning Note: These globs behave like shell-style globs and can match across multiple domain parts.",
        ),
        allow_globs_in_identity_templates: z.boolean().optional().describe(
          "If set and templating is enabled, the values substituted in for allowed_uri_sans_template and allowed_domains template expression might contain a glob characters ('*'). This can enable injection attacks. Only use this, if the data used by the templates is trusted. Defaults to false.",
        ),
        allow_ip_sans: z.boolean().optional().describe(
          "Specifies if clients can request IP Subject Alternative Names. Allowed IP ranges can be further restricted if allowed_ip_sans_cidr is set.",
        ),
        allow_localhost: z.boolean().optional().describe(
          "Specifies if clients can request certificates for localhost as one of the requested common names. This is useful for testing and to allow clients on a single host to talk securely. :::warning Note: This strictly applies to localhost and localdomain when this option is enabled.",
        ),
        allow_subdomains: z.boolean().optional().describe(
          "Specifies if clients can request certificates with CNs that are subdomains of the CNs allowed by the other role options.",
        ),
        allow_wildcard_certificates: z.boolean().optional().describe(
          "Allows the issuance of certificates with RFC 6125 wildcards in the CN field. When set to false, this prevents wildcards from being issued even if they would've been allowed by an option above. We support the following four wildcard types:",
        ),
        allowed_domains: z.array(z.string()).optional().describe(
          '<a name="allowed_domains"></a> - Specifies the domains this role is allowed to issue certificates for.',
        ),
        allowed_domains_template: z.boolean().optional().describe(
          "When set, allowed_domains may contain templates, as with ACL Path Templating. Non-templated domains are also still permitted.",
        ),
        allowed_ip_sans_cidr: z.array(z.string()).optional().describe(
          "Specifies the IP CIDRs this role is allowed to issue certificates for. This is used with the allow_ip_sans to determine matches for the common name, and IP-typed SAN entries of certificates. See the documentation for more information.",
        ),
        allowed_other_sans: z.array(z.string()).optional().describe(
          "Defines allowed custom OID/UTF8-string SANs. This can be a comma-delimited list or a JSON string slice, where each element has the same format as OpenSSL: <oid>;<type>:<value>, but the only valid type is UTF8 or UTF-8. The value part of an element may be a * to allow any value with that OID.",
        ),
        allowed_serial_numbers: z.array(z.string()).optional().describe(
          "If set, an array of allowed serial numbers to be requested during certificate issuance. These values support shell-style globbing. When empty, custom-specified serial numbers will be forbidden. It is strongly recommended to allow OpenBao to generate random serial numbers instead.",
        ),
        allowed_uri_sans: z.array(z.string()).optional().describe(
          "Defines allowed URI Subject Alternative Names. No authorization checking is performed except to verify that the given values are valid URIs. This can be a comma-delimited list or a JSON string slice. Values can contain glob patterns (e.g. spiffe://hostname/*).",
        ),
        allowed_uri_sans_template: z.boolean().optional().describe(
          "When set, allowed_uri_sans may contain templates, as with ACL Path Templating. Non-templated domains are also still permitted.",
        ),
        allowed_user_ids: z.array(z.string()).optional().describe(
          "Comma separated, globbing list of User ID Subject components to allow on requests. By default, no user IDs are allowed. Use the bare wildcard * value to allow any value. See also the user_ids request parameter.",
        ),
        basic_constraints_valid_for_non_ca: z.boolean().optional().describe(
          "Mark Basic Constraints valid when issuing non-CA certificates.",
        ),
        client_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for client authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        cn_validations: z.array(z.string()).optional().describe(
          "Validations to run on the Common Name field of the certificate. Valid values include: - email, to ensure the Common Name is an email address (contains an @ sign), - hostname, to ensure the Common Name is a hostname (otherwise).",
        ),
        code_signing_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for code signing use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        email_protection_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for email protection use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        enforce_hostnames: z.boolean().optional().describe(
          "Specifies if only valid host names are allowed for CNs, DNS SANs, and the host part of email addresses.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the allowed extended key usage constraint on issued certificates. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive. To specify no key usage constraints, set this to an empty list.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. Useful for adding EKUs not supported by the Go standard library.",
        ),
        generate_lease: z.boolean().optional().describe(
          "Specifies if certificates issued/signed against this role will have OpenBao leases attached to them. Certificates can be added to the CRL by bao revoke <lease_id> when certificates are associated with leases. It can also be done using the pki/revoke endpoint.",
        ),
        issuer_ref: z.string().optional().describe(
          "Reference to the issuer used to sign requests serviced by this role.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_type: z.string().optional().describe(
          "Specifies the type of key to generate for generated private keys and the type of key expected for submitted CSRs.",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the allowed key usage constraint on issued certificates. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive. To specify no key usage constraints, set this to an empty list.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum Time To Live provided as a duration string. If not set, defaults to the system maximum lease TTL.",
        ),
        no_store: z.boolean().optional().describe(
          "If set, certificates issued/signed against this role will not be stored in the storage backend. This can improve performance when issuing large numbers of certificates. However, certificates issued in this way cannot be enumerated or revoked via serial number.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_after_bound: z.string().optional().describe(
          "Specifies if and how not_after can be provided when requesting a certificate. Defaults to permit. Valid options are: - permit to allow providing not_after. - ttl-limited to allow providing not_after within the bound of the role TTL. - forbid to disallow providing not_after.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_bound: z.string().optional().describe(
          "Specifies if and how not_before can be provided when requesting a certificate. Defaults to permit. Valid options are : - permit to allow providing not_before. - duration to allow providing not_before within the bounds of not_before_duration. - forbid to disallow providing not_before.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        policy_identifiers: z.array(z.string()).optional().describe(
          "A comma-separated string or list of policy OIDs.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        require_cn: z.boolean().optional().describe(
          "If set to false, makes the common_name field optional while generating a certificate.",
        ),
        server_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for server authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Time To Live value to be used for the validity period of the requested certificate, provided as a duration string. The value specified is strictly used for future validity. If not set, uses the system default value or the value of max_ttl, whichever is shorter.",
        ),
        use_csr_common_name: z.boolean().optional().describe(
          "When used with the CSR signing endpoint, the common name in the CSR will be used instead of taken from the JSON data. This does not include any requested SANs in the CSR; use use_csr_sans for that.",
        ),
        use_csr_sans: z.boolean().optional().describe(
          "When used with the CSR signing endpoint, the subject alternate names in the CSR will be used instead of taken from the JSON data. This does not include the common name in the CSR; use use_csr_common_name for that.",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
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
        "mount": "pki",
        "body": [
          "allow_any_name",
          "allow_bare_domains",
          "allow_glob_domains",
          "allow_globs_in_identity_templates",
          "allow_ip_sans",
          "allow_localhost",
          "allow_subdomains",
          "allow_wildcard_certificates",
          "allowed_domains",
          "allowed_domains_template",
          "allowed_ip_sans_cidr",
          "allowed_other_sans",
          "allowed_serial_numbers",
          "allowed_uri_sans",
          "allowed_uri_sans_template",
          "allowed_user_ids",
          "basic_constraints_valid_for_non_ca",
          "client_flag",
          "cn_validations",
          "code_signing_flag",
          "country",
          "email_protection_flag",
          "enforce_hostnames",
          "ext_key_usage",
          "ext_key_usage_oids",
          "generate_lease",
          "issuer_ref",
          "key_bits",
          "key_type",
          "key_usage",
          "locality",
          "max_ttl",
          "no_store",
          "not_after",
          "not_after_bound",
          "not_before",
          "not_before_bound",
          "not_before_duration",
          "organization",
          "ou",
          "policy_identifiers",
          "postal_code",
          "province",
          "require_cn",
          "server_flag",
          "signature_bits",
          "street_address",
          "ttl",
          "use_csr_common_name",
          "use_csr_sans",
          "use_pss",
        ],
      }),
    },
    patchRoles: {
      description: "Create/Update role: PATCH /pki/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create. This is part of the request URL.",
        ),
        allow_any_name: z.boolean().optional().describe(
          "Specifies if clients can request any CN. Useful in some circumstances, but make sure you understand whether it is appropriate for your installation before enabling it.",
        ),
        allow_bare_domains: z.boolean().optional().describe(
          "Specifies if clients can request certificates matching the value of the actual domains themselves; e.g.",
        ),
        allow_glob_domains: z.boolean().optional().describe(
          "Allows names specified in allowed_domains to contain glob patterns (e.g. ftp*.example.com). Clients will be allowed to request certificates with names matching the glob patterns. :::warning Note: These globs behave like shell-style globs and can match across multiple domain parts.",
        ),
        allow_globs_in_identity_templates: z.boolean().optional().describe(
          "If set and templating is enabled, the values substituted in for allowed_uri_sans_template and allowed_domains template expression might contain a glob characters ('*'). This can enable injection attacks. Only use this, if the data used by the templates is trusted. Defaults to false.",
        ),
        allow_ip_sans: z.boolean().optional().describe(
          "Specifies if clients can request IP Subject Alternative Names. Allowed IP ranges can be further restricted if allowed_ip_sans_cidr is set.",
        ),
        allow_localhost: z.boolean().optional().describe(
          "Specifies if clients can request certificates for localhost as one of the requested common names. This is useful for testing and to allow clients on a single host to talk securely. :::warning Note: This strictly applies to localhost and localdomain when this option is enabled.",
        ),
        allow_subdomains: z.boolean().optional().describe(
          "Specifies if clients can request certificates with CNs that are subdomains of the CNs allowed by the other role options.",
        ),
        allow_wildcard_certificates: z.boolean().optional().describe(
          "Allows the issuance of certificates with RFC 6125 wildcards in the CN field. When set to false, this prevents wildcards from being issued even if they would've been allowed by an option above. We support the following four wildcard types:",
        ),
        allowed_domains: z.array(z.string()).optional().describe(
          '<a name="allowed_domains"></a> - Specifies the domains this role is allowed to issue certificates for.',
        ),
        allowed_domains_template: z.boolean().optional().describe(
          "When set, allowed_domains may contain templates, as with ACL Path Templating. Non-templated domains are also still permitted.",
        ),
        allowed_ip_sans_cidr: z.array(z.string()).optional().describe(
          "Specifies the IP CIDRs this role is allowed to issue certificates for. This is used with the allow_ip_sans to determine matches for the common name, and IP-typed SAN entries of certificates. See the documentation for more information.",
        ),
        allowed_other_sans: z.array(z.string()).optional().describe(
          "Defines allowed custom OID/UTF8-string SANs. This can be a comma-delimited list or a JSON string slice, where each element has the same format as OpenSSL: <oid>;<type>:<value>, but the only valid type is UTF8 or UTF-8. The value part of an element may be a * to allow any value with that OID.",
        ),
        allowed_serial_numbers: z.array(z.string()).optional().describe(
          "If set, an array of allowed serial numbers to be requested during certificate issuance. These values support shell-style globbing. When empty, custom-specified serial numbers will be forbidden. It is strongly recommended to allow OpenBao to generate random serial numbers instead.",
        ),
        allowed_uri_sans: z.array(z.string()).optional().describe(
          "Defines allowed URI Subject Alternative Names. No authorization checking is performed except to verify that the given values are valid URIs. This can be a comma-delimited list or a JSON string slice. Values can contain glob patterns (e.g. spiffe://hostname/*).",
        ),
        allowed_uri_sans_template: z.boolean().optional().describe(
          "When set, allowed_uri_sans may contain templates, as with ACL Path Templating. Non-templated domains are also still permitted.",
        ),
        allowed_user_ids: z.array(z.string()).optional().describe(
          "Comma separated, globbing list of User ID Subject components to allow on requests. By default, no user IDs are allowed. Use the bare wildcard * value to allow any value. See also the user_ids request parameter.",
        ),
        basic_constraints_valid_for_non_ca: z.boolean().optional().describe(
          "Mark Basic Constraints valid when issuing non-CA certificates.",
        ),
        client_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for client authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        cn_validations: z.array(z.string()).optional().describe(
          "Validations to run on the Common Name field of the certificate. Valid values include: - email, to ensure the Common Name is an email address (contains an @ sign), - hostname, to ensure the Common Name is a hostname (otherwise).",
        ),
        code_signing_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for code signing use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        country: z.array(z.string()).optional().describe(
          "Specifies the C (Country) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        email_protection_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for email protection use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        enforce_hostnames: z.boolean().optional().describe(
          "Specifies if only valid host names are allowed for CNs, DNS SANs, and the host part of email addresses.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the allowed extended key usage constraint on issued certificates. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive. To specify no key usage constraints, set this to an empty list.",
        ),
        ext_key_usage_oids: z.array(z.string()).optional().describe(
          "A comma-separated string or list of extended key usage oids. Useful for adding EKUs not supported by the Go standard library.",
        ),
        generate_lease: z.boolean().optional().describe(
          "Specifies if certificates issued/signed against this role will have OpenBao leases attached to them. Certificates can be added to the CRL by bao revoke <lease_id> when certificates are associated with leases. It can also be done using the pki/revoke endpoint.",
        ),
        issuer_ref: z.string().optional().describe(
          "Reference to the issuer used to sign requests serviced by this role.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 224, 256 (default), 384, or 521;",
        ),
        key_type: z.string().optional().describe(
          "Specifies the type of key to generate for generated private keys and the type of key expected for submitted CSRs.",
        ),
        key_usage: z.array(z.string()).optional().describe(
          "Specifies the allowed key usage constraint on issued certificates. Valid values can be found at https://golang.org/pkg/crypto/x509/#KeyUsage - simply drop the KeyUsage part of the value. Values are not case-sensitive. To specify no key usage constraints, set this to an empty list.",
        ),
        locality: z.array(z.string()).optional().describe(
          "Specifies the L (Locality) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum Time To Live provided as a duration string. If not set, defaults to the system maximum lease TTL.",
        ),
        no_store: z.boolean().optional().describe(
          "If set, certificates issued/signed against this role will not be stored in the storage backend. This can improve performance when issuing large numbers of certificates. However, certificates issued in this way cannot be enumerated or revoked via serial number.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_after_bound: z.string().optional().describe(
          "Specifies if and how not_after can be provided when requesting a certificate. Defaults to permit. Valid options are: - permit to allow providing not_after. - ttl-limited to allow providing not_after within the bound of the role TTL. - forbid to disallow providing not_after.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        not_before_bound: z.string().optional().describe(
          "Specifies if and how not_before can be provided when requesting a certificate. Defaults to permit. Valid options are : - permit to allow providing not_before. - duration to allow providing not_before within the bounds of not_before_duration. - forbid to disallow providing not_before.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the NotBefore property. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
          ),
        organization: z.array(z.string()).optional().describe(
          "Specifies the O (Organization) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        ou: z.array(z.string()).optional().describe(
          "Specifies the OU (OrganizationalUnit) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        policy_identifiers: z.array(z.string()).optional().describe(
          "A comma-separated string or list of policy OIDs.",
        ),
        postal_code: z.array(z.string()).optional().describe(
          "Specifies the Postal Code values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        province: z.array(z.string()).optional().describe(
          "Specifies the ST (Province) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        require_cn: z.boolean().optional().describe(
          "If set to false, makes the common_name field optional while generating a certificate.",
        ),
        server_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for server authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        street_address: z.array(z.string()).optional().describe(
          "Specifies the Street Address values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Time To Live value to be used for the validity period of the requested certificate, provided as a duration string. The value specified is strictly used for future validity. If not set, uses the system default value or the value of max_ttl, whichever is shorter.",
        ),
        use_csr_common_name: z.boolean().optional().describe(
          "When used with the CSR signing endpoint, the common name in the CSR will be used instead of taken from the JSON data. This does not include any requested SANs in the CSR; use use_csr_sans for that.",
        ),
        use_csr_sans: z.boolean().optional().describe(
          "When used with the CSR signing endpoint, the subject alternate names in the CSR will be used instead of taken from the JSON data. This does not include the common name in the CSR; use use_csr_common_name for that.",
        ),
        use_pss: z.boolean().optional().describe(
          "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchRoles",
        "verb": "PATCH",
        "path": "{mount}/roles/{name}",
        "mount": "pki",
        "body": [
          "allow_any_name",
          "allow_bare_domains",
          "allow_glob_domains",
          "allow_globs_in_identity_templates",
          "allow_ip_sans",
          "allow_localhost",
          "allow_subdomains",
          "allow_wildcard_certificates",
          "allowed_domains",
          "allowed_domains_template",
          "allowed_ip_sans_cidr",
          "allowed_other_sans",
          "allowed_serial_numbers",
          "allowed_uri_sans",
          "allowed_uri_sans_template",
          "allowed_user_ids",
          "basic_constraints_valid_for_non_ca",
          "client_flag",
          "cn_validations",
          "code_signing_flag",
          "country",
          "email_protection_flag",
          "enforce_hostnames",
          "ext_key_usage",
          "ext_key_usage_oids",
          "generate_lease",
          "issuer_ref",
          "key_bits",
          "key_type",
          "key_usage",
          "locality",
          "max_ttl",
          "no_store",
          "not_after",
          "not_after_bound",
          "not_before",
          "not_before_bound",
          "not_before_duration",
          "organization",
          "ou",
          "policy_identifiers",
          "postal_code",
          "province",
          "require_cn",
          "server_flag",
          "signature_bits",
          "street_address",
          "ttl",
          "use_csr_common_name",
          "use_csr_sans",
          "use_pss",
        ],
      }),
    },
    deleteRoles: {
      description: "Delete role: DELETE /pki/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to delete. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoles",
        "verb": "DELETE",
        "path": "{mount}/roles/{name}",
        "mount": "pki",
        "open": [],
      }),
    },
    readConfigUrls: {
      description: "Read URLs: GET /pki/config/urls.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigUrls",
        "verb": "GET",
        "path": "{mount}/config/urls",
        "mount": "pki",
      }),
    },
    writeConfigUrls: {
      description: "Set URLs: POST /pki/config/urls.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        crl_distribution_points: z.array(z.string()).optional().describe(
          "Specifies the URL values for the CRL Distribution Points field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.1.13 for information about the CRL Distribution Points field.",
        ),
        delta_crl_distribution_points: z.array(z.string()).optional().describe(
          "Specifies the URL values for the Delta CRL Distribution Points field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.1.15 and Section 5.2.6 for information about the Delta CRL Distribution Points field.",
        ),
        enable_templating: z.boolean().optional().describe(
          "Specifies that the above AIA URL values (issuing_certificates, crl_distribution_points, delta_crl_distribution_points and ocsp_servers) should be templated.",
        ),
        issuing_certificates: z.array(z.string()).optional().describe(
          "Specifies the URL values for the Issuing Certificate field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.2.1 for information about the Authority Information Access field.",
        ),
        ocsp_servers: z.array(z.string()).optional().describe(
          "Specifies the URL values for the OCSP Servers field. This can be an array or a comma-separated string list. See also RFC 5280 Section 4.2.2.1 for information about the Authority Information Access field.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigUrls",
        "verb": "POST",
        "path": "{mount}/config/urls",
        "mount": "pki",
        "body": [
          "crl_distribution_points",
          "delta_crl_distribution_points",
          "enable_templating",
          "issuing_certificates",
          "ocsp_servers",
        ],
      }),
    },
    readConfigIssuers: {
      description: "Read issuers configuration: GET /pki/config/issuers.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigIssuers",
        "verb": "GET",
        "path": "{mount}/config/issuers",
        "mount": "pki",
      }),
    },
    writeConfigIssuers: {
      description: "Set issuers configuration: POST /pki/config/issuers.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        default: z.string().optional().describe(
          'Specifies the default issuer (by reference; either a name or an ID). When no value is specified and the path is /pki/root/replace, the default value of "next" will be used.',
        ),
        default_follows_latest_issuer: z.boolean().optional().describe(
          "Specifies whether a root creation or an issuer import operation updates the default issuer to the newly added issuer.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigIssuers",
        "verb": "POST",
        "path": "{mount}/config/issuers",
        "mount": "pki",
        "body": ["default", "default_follows_latest_issuer"],
      }),
    },
    rootReplace: {
      description:
        "Set issuers configuration: POST /pki/root/replace. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        default: z.string().optional().describe(
          'Specifies the default issuer (by reference; either a name or an ID). When no value is specified and the path is /pki/root/replace, the default value of "next" will be used.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat mount.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rootReplace",
        "verb": "POST",
        "path": "{mount}/root/replace",
        "mount": "pki",
        "body": ["default"],
        "confirm": "mount",
      }),
    },
    readConfigKeys: {
      description: "Read keys configuration: GET /pki/config/keys.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigKeys",
        "verb": "GET",
        "path": "{mount}/config/keys",
        "mount": "pki",
      }),
    },
    writeConfigKeys: {
      description: "Set keys configuration: POST /pki/config/keys.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        default: z.string().optional().describe(
          "Specifies the default key (by reference; either a name or an ID).",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigKeys",
        "verb": "POST",
        "path": "{mount}/config/keys",
        "mount": "pki",
        "body": ["default"],
      }),
    },
    readConfigCluster: {
      description: "Read cluster configuration: GET /pki/config/cluster.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigCluster",
        "verb": "GET",
        "path": "{mount}/config/cluster",
        "mount": "pki",
      }),
    },
    writeConfigCluster: {
      description: "Set cluster configuration: POST /pki/config/cluster.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        aia_path: z.string().optional().describe(
          "Specifies the path to this cluster's AIA distribution point; may refer to an external, non-OpenBao responder. This is for resolving AIA URLs and providing the {{cluster_aia_path}} template parameter and will not be used for other purposes.",
        ),
        path: z.string().optional().describe(
          "Specifies the path to this cluster's API mount path, including any namespaces as path components. For example, https://a.openbao.example.com/v1/ns1/pki-root.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigCluster",
        "verb": "POST",
        "path": "{mount}/config/cluster",
        "mount": "pki",
        "body": ["aia_path", "path"],
      }),
    },
    readConfigCrl: {
      description: "Read CRL configuration: GET /pki/config/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigCrl",
        "verb": "GET",
        "path": "{mount}/config/crl",
        "mount": "pki",
      }),
    },
    writeConfigCrl: {
      description: "Set revocation configuration: POST /pki/config/crl.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        allow_expired_cert_revocation: z.boolean().optional().describe(
          "If set to true, allows the revocation of expired certificates.",
        ),
        auto_rebuild: z.boolean().optional().describe(
          "Enables or disables periodic rebuilding of the CRL upon expiry.",
        ),
        auto_rebuild_grace_period: z.string().optional().describe(
          "Grace period before CRL expiry to attempt rebuild of CRL. Must be shorter than the CRL expiry period.",
        ),
        delta_rebuild_interval: z.string().optional().describe(
          "Interval to check for new revocations on, to regenerate the delta CRL. Must be shorter than CRL expiry.",
        ),
        disable: z.boolean().optional().describe(
          "Disables or enables CRL building.",
        ),
        enable_delta: z.boolean().optional().describe(
          "Enables or disables building of delta CRLs with up-to-date revocation information, augmenting the last complete CRL. This option requires auto_rebuild to also be enabled.",
        ),
        expiry: z.string().optional().describe(
          "The amount of time the generated CRL should be valid.",
        ),
        ocsp_disable: z.boolean().optional().describe(
          "Disables or enables the OCSP responder in OpenBao.",
        ),
        ocsp_expiry: z.string().optional().describe(
          "The amount of time an OCSP response can be cached for, (controls the NextUpdate field), useful for OCSP stapling refresh durations. If set to 0 the NextUpdate field is not set, indicating newer revocation information is available all the time.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigCrl",
        "verb": "POST",
        "path": "{mount}/config/crl",
        "mount": "pki",
        "body": [
          "allow_expired_cert_revocation",
          "auto_rebuild",
          "auto_rebuild_grace_period",
          "delta_rebuild_interval",
          "disable",
          "enable_delta",
          "expiry",
          "ocsp_disable",
          "ocsp_expiry",
        ],
      }),
    },
    rotateCrl: {
      description: "Rotate CRLs: GET /pki/crl/rotate.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateCrl",
        "verb": "GET",
        "path": "{mount}/crl/rotate",
        "mount": "pki",
        "acts": true,
      }),
    },
    rotateDeltaCrl: {
      description: "Rotate delta CRLs: GET /pki/crl/rotate-delta.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateDeltaCrl",
        "verb": "GET",
        "path": "{mount}/crl/rotate-delta",
        "mount": "pki",
        "acts": true,
      }),
    },
    issuerResignCrls: {
      description:
        "Combine CRLs from the same issuer: POST /pki/issuer/:issuer_ref/resign-crls.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        crl_number: z.number().int().optional().describe(
          "Documented as required. The sequence number to be written within the CRL Number extension.",
        ),
        crls: z.array(z.string()).optional().describe(
          "Documented as required. A list of PEM encoded CRLs that have been signed by the issuer",
        ),
        delta_crl_base_number: z.number().int().optional().describe(
          "Using a value of 0 or greater specifies the base CRL revision number to encode within a Delta CRL indicator extension, otherwise the extension will not be added; defaults to -1.",
        ),
        format: z.string().optional().describe(
          'The format of the combined CRL, can be "pem" or "der". If "der", the value will be base64 encoded; Defaults to "pem".',
        ),
        next_update: z.string().optional().describe(
          "The amount of time the generated CRL should be valid; defaults to 72 hours.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerResignCrls",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/resign-crls",
        "mount": "pki",
        "body": [
          "crl_number",
          "crls",
          "delta_crl_base_number",
          "format",
          "next_update",
        ],
      }),
    },
    issuerSignRevocationList: {
      description:
        "Sign revocation list: POST /pki/issuer/:issuer_ref/sign-revocation-list.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        crl_number: z.number().int().optional().describe(
          "Documented as required. The sequence number to be written within the CRL Number extension.",
        ),
        delta_crl_base_number: z.number().int().optional().describe(
          "Using a value of 0 or greater specifies the base CRL revision number to encode within a Delta CRL indicator extension, otherwise the extension will not be added; defaults to -1.",
        ),
        extensions: z.array(z.unknown()).optional().describe(
          "A slice of all extensions that should be added to the generated CRL each element containing a map with the following entries.",
        ),
        format: z.string().optional().describe(
          'The format of the combined CRL, can be "pem" or "der". If "der", the value will be base64 encoded; Defaults to "pem".',
        ),
        next_update: z.string().optional().describe(
          "The amount of time the generated CRL should be valid; defaults to 72 hours.",
        ),
        revoked_certs: z.array(z.unknown()).optional().describe(
          "Each element contains revocation information for a single serial number along with the revocation time and the serial's extensions if any.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerSignRevocationList",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/sign-revocation-list",
        "mount": "pki",
        "body": [
          "crl_number",
          "delta_crl_base_number",
          "extensions",
          "format",
          "next_update",
          "revoked_certs",
        ],
      }),
    },
    tidy: {
      description: "Tidy: POST /pki/tidy.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        acme_account_safety_buffer: z.union([z.string(), z.number()]).optional()
          .describe(
            '<a name="acme_account_safety_buffer"></a> - The amount of time that must pass after creation that an account with no orders is marked revoked, and the amount of time after being marked revoked or deactivated. The default is 30 days as hours.',
          ),
        issuer_safety_buffer: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies a duration that issuers should be kept for, past their NotAfter validity period. Defaults to 365 days as hours (8760h).",
          ),
        page_size: z.number().int().optional().describe(
          "The number of certificates to process per page during list pagination in tidy. This setting enables tidy to handle certificates in smaller increments, rather than loading the entire set into memory at once. Defaults to 1000 certificates, with a minimum of 5 certificates per page.",
        ),
        pause_duration: z.string().optional().describe(
          "Specifies the duration to pause between tidying individual certificates. This releases the revocation lock and allows other operations to continue while tidy is paused.",
        ),
        revoked_safety_buffer: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies a duration using duration format strings used as a safety buffer for revoked, expired certificates to ensure they are not expunged prematurely. This value takes precedence over safety_buffer when set; otherwise, safety_buffer applies to revoked, expired certificates as well when unset.",
          ),
        safety_buffer: z.union([z.string(), z.number()]).optional().describe(
          '<a name="safety_buffer"></a> - Specifies a duration using duration format strings used as a safety buffer to ensure certificates are not expunged prematurely;',
        ),
        tidy_acme: z.boolean().optional().describe(
          '<a name="tidy_acme"></a> - Set to true to tidy stale ACME accounts, orders, authorizations, EABs, and challenges.',
        ),
        tidy_cert_store: z.boolean().optional().describe(
          "Specifies whether to tidy up the certificate store.",
        ),
        tidy_expired_issuers: z.boolean().optional().describe(
          "Set to true to automatically remove expired issuers after the issuer_safety_buffer duration has elapsed. We log the issuer certificate on removal to allow recovery; no keys are removed during this process.",
        ),
        tidy_invalid_certs: z.boolean().optional().describe(
          "Set to true to remove all invalid certificates from storage. A certificate is considered invalid if it cannot be parsed by Go's X.509 certificate parser.",
        ),
        tidy_move_legacy_ca_bundle: z.boolean().optional().describe(
          "Set to true to backup any legacy CA/issuers bundle to config/ca_bundle.bak. This can be restored with sys/raw back to config/ca_bundle if necessary, but won't impact mount startup (as mounts will attempt to read the latter and do a migration of CA issuers if present).",
        ),
        tidy_revocation_list: z.boolean().optional().describe(
          "Deprecated; synonym for 'tidy_revoked_certs",
        ),
        tidy_revoked_cert_issuer_associations: z.boolean().optional().describe(
          "Set to true to associate revoked certificates with their corresponding issuers; this improves the performance of OCSP and CRL building, by shifting work to a tidy operation instead.",
        ),
        tidy_revoked_certs: z.boolean().optional().describe(
          "Set to true to remove all revoked and expired certificates from storage. A revoked storage entry is considered invalid if the entry is empty, or the value within the entry is empty. If a certificate is removed due to expiry, the entry will also be removed from the CRL, and the CRL will be rotated.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tidy",
        "verb": "POST",
        "path": "{mount}/tidy",
        "mount": "pki",
        "body": [
          "acme_account_safety_buffer",
          "issuer_safety_buffer",
          "page_size",
          "pause_duration",
          "revoked_safety_buffer",
          "safety_buffer",
          "tidy_acme",
          "tidy_cert_store",
          "tidy_expired_issuers",
          "tidy_invalid_certs",
          "tidy_move_legacy_ca_bundle",
          "tidy_revocation_list",
          "tidy_revoked_cert_issuer_associations",
          "tidy_revoked_certs",
        ],
        "open": [],
      }),
    },
    readConfigAutoTidy: {
      description:
        "Read automatic tidy configuration: GET /pki/config/auto-tidy.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigAutoTidy",
        "verb": "GET",
        "path": "{mount}/config/auto-tidy",
        "mount": "pki",
      }),
    },
    writeConfigAutoTidy: {
      description:
        "Set automatic tidy configuration: POST /pki/config/auto-tidy.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        acme_account_safety_buffer: z.union([z.string(), z.number()]).optional()
          .describe(
            "The amount of time that must pass after creation that an account with no orders is marked revoked, and the amount of time after being marked revoked or deactivated.",
          ),
        enabled: z.boolean().optional().describe(
          "Specifies whether automatic tidy is enabled or not.",
        ),
        interval_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration between automatic tidy operations; note that this is from the end of one operation to the start of the next so the time of the operation itself does not need to be considered. Defaults to 12h",
          ),
        issuer_safety_buffer: z.union([z.string(), z.number()]).optional()
          .describe(
            "The amount of extra time that must have passed beyond issuer's expiration before it is removed from the backend storage. Defaults to 8760 hours (1 year).",
          ),
        maintain_stored_certificate_counts: z.boolean().optional().describe(
          "When enabled, maintains expensive counts of certificates. During initialization of the mount, a LIST of all certificates is performed to get a baseline figure and throughout operations like issuance, revocation, and subsequent tidies, the figure is updated.",
        ),
        page_size: z.number().int().optional().describe(
          "The number of certificates to process per page during list pagination. This setting enables tidy to handle certificates in smaller increments, rather than loading the entire set into memory at once. Defaults to 1000 certificates, with a minimum of 5 certificates per page.",
        ),
        pause_duration: z.string().optional().describe(
          "The amount of time to wait between processing certificates. This allows operators to change the execution profile of tidy to take consume less resources by slowing down how long it takes to run.",
        ),
        publish_stored_certificate_count_metrics: z.boolean().optional()
          .describe(
            "When enabled, publishes the value computed by maintain_stored_certificate_counts to the mount's metrics. This requires the former to be enabled.",
          ),
        revoked_safety_buffer: z.union([z.string(), z.number()]).optional()
          .describe(
            "The amount of extra time that must have passed beyond certificate revocation before it is removed from the revocation list. Defaults to safety_buffer (which defaults to 72 hours).",
          ),
        safety_buffer: z.union([z.string(), z.number()]).optional().describe(
          "The amount of extra time that must have passed beyond certificate expiration before it is removed from the backend storage. Defaults to 72 hours.",
        ),
        tidy_acme: z.boolean().optional().describe(
          "Set to true to enable tidying ACME accounts, orders and authorizations. ACME orders are tidied (deleted) safety_buffer after the certificate associated with them expires, or after the order and relevant authorizations have expired if no certificate was produced.",
        ),
        tidy_cert_store: z.boolean().optional().describe(
          "Set to true to enable tidying up the certificate store",
        ),
        tidy_expired_issuers: z.boolean().optional().describe(
          "Set to true to automatically remove expired issuers past the issuer_safety_buffer. No keys will be removed as part of this operation.",
        ),
        tidy_invalid_certs: z.boolean().optional().describe(
          "Set to true to delete all invalid certs from storage.",
        ),
        tidy_move_legacy_ca_bundle: z.boolean().optional().describe(
          "Set to true to move the legacy ca_bundle from /config/ca_bundle to /config/ca_bundle.bak.",
        ),
        tidy_revocation_list: z.boolean().optional().describe(
          "Deprecated; synonym for 'tidy_revoked_certs",
        ),
        tidy_revoked_cert_issuer_associations: z.boolean().optional().describe(
          "Set to true to validate issuer associations on revocation entries. This helps increase the performance of CRL building and OCSP responses.",
        ),
        tidy_revoked_certs: z.boolean().optional().describe(
          "Set to true to expire all revoked and expired certificates, removing them both from the CRL and from storage. The CRL will be rotated if this causes any values to be removed.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigAutoTidy",
        "verb": "POST",
        "path": "{mount}/config/auto-tidy",
        "mount": "pki",
        "body": [
          "acme_account_safety_buffer",
          "enabled",
          "interval_duration",
          "issuer_safety_buffer",
          "maintain_stored_certificate_counts",
          "page_size",
          "pause_duration",
          "publish_stored_certificate_count_metrics",
          "revoked_safety_buffer",
          "safety_buffer",
          "tidy_acme",
          "tidy_cert_store",
          "tidy_expired_issuers",
          "tidy_invalid_certs",
          "tidy_move_legacy_ca_bundle",
          "tidy_revocation_list",
          "tidy_revoked_cert_issuer_associations",
          "tidy_revoked_certs",
        ],
      }),
    },
    readTidyStatus: {
      description: "Tidy status: GET /pki/tidy-status.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readTidyStatus",
        "verb": "GET",
        "path": "{mount}/tidy-status",
        "mount": "pki",
      }),
    },
    tidyCancel: {
      description: "Cancel tidy: POST /pki/tidy-cancel.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "tidyCancel",
        "verb": "POST",
        "path": "{mount}/tidy-cancel",
        "mount": "pki",
        "body": [],
      }),
    },
    writeCelRoles: {
      description:
        "Create/Update CEL role {#create-update-cel-role}: POST /pki/cel/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the CEL role to create. This is part of the request URL.",
        ),
        cel_program: z.record(z.string(), z.unknown()).optional().describe(
          "Documented as required. Specifies the CEL Variable list and main CEL expression. Refer to Quick Start - CEL in PKI for more information about how to construct the CEL program correctly.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCelRoles",
        "verb": "POST",
        "path": "{mount}/cel/roles/{name}",
        "mount": "pki",
        "body": ["cel_program"],
      }),
    },
    patchCelRoles: {
      description:
        "Create/Update CEL role {#create-update-cel-role}: PATCH /pki/cel/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the CEL role to create. This is part of the request URL.",
        ),
        cel_program: z.record(z.string(), z.unknown()).optional().describe(
          "Documented as required. Specifies the CEL Variable list and main CEL expression. Refer to Quick Start - CEL in PKI for more information about how to construct the CEL program correctly.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchCelRoles",
        "verb": "PATCH",
        "path": "{mount}/cel/roles/{name}",
        "mount": "pki",
        "body": ["cel_program"],
      }),
    },
    deleteCelRoles: {
      description: "Delete CEL role: DELETE /pki/cel/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to delete. This is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteCelRoles",
        "verb": "DELETE",
        "path": "{mount}/cel/roles/{name}",
        "mount": "pki",
        "open": [],
      }),
    },
  },
};
