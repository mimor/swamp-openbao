/**
 * `@mimor/openbao/pki/issuers` works on a certificate authority's issuers and keys.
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

/** Behavior definition of `@mimor/openbao/pki/issuers`. */
export const behavior = {
  type: "@mimor/openbao/pki/issuers",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          "A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Note that subdomains are allowed, as per RFC 5280 Section 4.2.1.10 - Name Constraints.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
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
            "- Specifies the default Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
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
        "grouped": "options",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          "A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Note that subdomains are allowed, as per RFC 5280 Section 4.2.1.10 - Name Constraints.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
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
            "- Specifies the default Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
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
        "grouped": "options",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        permitted_dns_domains: z.array(z.string()).optional().describe(
          "A comma separated string (or, string array) containing DNS domains for which certificates are allowed to be issued or signed by this CA certificate. Note that subdomains are allowed, as per RFC 5280 Section 4.2.1.10 - Name Constraints.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        signature_bits: z.number().int().optional().describe(
          "The number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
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
            "- Specifies the default Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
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
        "grouped": "options",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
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
        options: z.object({
          country: z.array(z.string()).optional().describe(
            "Specifies the C (Country) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          exclude_cn_from_sans: z.boolean().optional().describe(
            "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          organization: z.array(z.string()).optional().describe(
            "Specifies the O (Organization) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          ou: z.array(z.string()).optional().describe(
            "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          postal_code: z.array(z.string()).optional().describe(
            "Specifies the Postal Code values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          province: z.array(z.string()).optional().describe(
            "Specifies the ST (Province) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          serial_number: z.string().optional().describe(
            "Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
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
        "grouped": "options",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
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
        options: z.object({
          country: z.array(z.string()).optional().describe(
            "Specifies the C (Country) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          exclude_cn_from_sans: z.boolean().optional().describe(
            "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          organization: z.array(z.string()).optional().describe(
            "Specifies the O (Organization) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          ou: z.array(z.string()).optional().describe(
            "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          postal_code: z.array(z.string()).optional().describe(
            "Specifies the Postal Code values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          province: z.array(z.string()).optional().describe(
            "Specifies the ST (Province) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          serial_number: z.string().optional().describe(
            "Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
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
        "grouped": "options",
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
        other_sans: z.array(z.string()).optional().describe(
          "Specifies custom OID/UTF8-string SANs. These must match values specified on the role in allowed_other_sans (see role creation for allowed_other_sans globbing rules). The format is the same as OpenSSL: <oid>;<type>:<value> where the only current valid type is UTF8.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the format of a key
        private_key_format: z.string().optional().describe(
          "Specifies the format for marshaling the private key within the private_key response field. Defaults to der which will return either base64-encoded DER or PEM-encoded DER, depending on the value of format. The other option is pkcs8 which will return the key marshalled as PEM-encoded PKCS8.",
        ),
        signature_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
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
        options: z.object({
          country: z.array(z.string()).optional().describe(
            "Specifies the C (Country) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          exclude_cn_from_sans: z.boolean().optional().describe(
            "If true, the given common_name will not be included in DNS or Email Subject Alternate Names (as appropriate). Useful if the CN is not a hostname or email address, but is instead some human-readable identifier.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          organization: z.array(z.string()).optional().describe(
            "Specifies the O (Organization) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          ou: z.array(z.string()).optional().describe(
            "Specifies the OU (OrganizationalUnit) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          postal_code: z.array(z.string()).optional().describe(
            "Specifies the Postal Code values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          province: z.array(z.string()).optional().describe(
            "Specifies the ST (Province) values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
          ),
          serial_number: z.string().optional().describe(
            "Specifies the requested Subject's named Serial Number value, if any. If you want more than one, specify alternative names in the alt_names map using OID 2.5.4.5. Note that this has no impact on the Certificate's serial number field, which OpenBao randomly generates.",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of the resulting CSR. This is a comma-separated string or JSON array.",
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
        "grouped": "options",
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
  },
};
