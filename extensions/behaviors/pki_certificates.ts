/**
 * `@mimor/openbao/pki/certificates` works on certificates: issuing, signing, reading and listing them, and ACME.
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

/** Behavior definition of `@mimor/openbao/pki/certificates`. */
export const behavior = {
  type: "@mimor/openbao/pki/certificates",
  version: "2026.12.29.1",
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
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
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
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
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
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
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
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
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
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR to be signed.",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          '<a name="permitted_dns_domains"></a> - A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Supports subdomains via a . in front of the domain, as per RFC 5280 Section 4.2.1.10 - Name Constraints',
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          'Format for the returned private key. Generally the default will be controlled by the "format" parameter as either base64-encoded DER or PEM-encoded DER. However, this can be set to "pkcs8" to have the returned private key contain base64-encoded pkcs8 or PEM-encoded pkcs8 instead. Defaults to "der".',
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        skid: z.string().optional().describe(
          "Value for the Subject Key Identifier field (RFC 5280 Section 4.2.1.2). Specified as a string in hex format. Default is empty, allowing OpenBao to automatically calculate the SKID according to method one in the above RFC section.",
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
        options: z.object({
          country: z.array(z.string()).optional().describe(
            "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          exclude_cn_from_sans: z.boolean().optional().describe(
            "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          organization: z.array(z.string()).optional().describe(
            "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          ou: z.array(z.string()).optional().describe(
            "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          postal_code: z.array(z.string()).optional().describe(
            "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          province: z.array(z.string()).optional().describe(
            "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          serial_number: z.string().optional().describe(
            "- Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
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
        "grouped": "options",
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
        csr: z.string().optional().describe(
          "Documented as required. Specifies the PEM-encoded CSR to be signed.",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          '<a name="permitted_dns_domains"></a> - A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Supports subdomains via a . in front of the domain, as per RFC 5280 Section 4.2.1.10 - Name Constraints',
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          'Format for the returned private key. Generally the default will be controlled by the "format" parameter as either base64-encoded DER or PEM-encoded DER. However, this can be set to "pkcs8" to have the returned private key contain base64-encoded pkcs8 or PEM-encoded pkcs8 instead. Defaults to "der".',
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
        ),
        skid: z.string().optional().describe(
          "Value for the Subject Key Identifier field (RFC 5280 Section 4.2.1.2). Specified as a string in hex format. Default is empty, allowing OpenBao to automatically calculate the SKID according to method one in the above RFC section.",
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
        options: z.object({
          country: z.array(z.string()).optional().describe(
            "Specifies the C (Country) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          exclude_cn_from_sans: z.boolean().optional().describe(
            "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          organization: z.array(z.string()).optional().describe(
            "Specifies the O (Organization) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          ou: z.array(z.string()).optional().describe(
            "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          postal_code: z.array(z.string()).optional().describe(
            "Specifies the Postal Code values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          province: z.array(z.string()).optional().describe(
            "Specifies the ST (Province) values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
          ),
          serial_number: z.string().optional().describe(
            "- Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of the resulting certificate. This is a comma-separated string or JSON array.",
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
        "grouped": "options",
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
  },
};
