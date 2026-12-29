/**
 * `@mimor/openbao/pki/roles` works on a certificate authority's roles and settings, and the tidying of its store.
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

/** Behavior definition of `@mimor/openbao/pki/roles`. */
export const behavior = {
  type: "@mimor/openbao/pki/roles",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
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
        allow_ip_sans: z.boolean().optional().describe(
          "Specifies if clients can request IP Subject Alternative Names. Allowed IP ranges can be further restricted if allowed_ip_sans_cidr is set.",
        ),
        allow_localhost: z.boolean().optional().describe(
          "Specifies if clients can request certificates for localhost as one of the requested common names. This is useful for testing and to allow clients on a single host to talk securely. :::warning Note: This strictly applies to localhost and localdomain when this option is enabled.",
        ),
        allow_subdomains: z.boolean().optional().describe(
          "Specifies if clients can request certificates with CNs that are subdomains of the CNs allowed by the other role options.",
        ),
        allowed_domains: z.array(z.string()).optional().describe(
          '<a name="allowed_domains"></a> - Specifies the domains this role is allowed to issue certificates for.',
        ),
        allowed_uri_sans: z.array(z.string()).optional().describe(
          "Defines allowed URI Subject Alternative Names. No authorization checking is performed except to verify that the given values are valid URIs. This can be a comma-delimited list or a JSON string slice. Values can contain glob patterns (e.g. spiffe://hostname/*).",
        ),
        client_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for client authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the allowed extended key usage constraint on issued certificates. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive. To specify no key usage constraints, set this to an empty list.",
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
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum Time To Live provided as a duration string. If not set, defaults to the system maximum lease TTL.",
        ),
        no_store: z.boolean().optional().describe(
          "If set, certificates issued/signed against this role will not be stored in the storage backend. This can improve performance when issuing large numbers of certificates. However, certificates issued in this way cannot be enumerated or revoked via serial number.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        require_cn: z.boolean().optional().describe(
          "If set to false, makes the common_name field optional while generating a certificate.",
        ),
        server_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for server authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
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
        options: z.object({
          allow_globs_in_identity_templates: z.boolean().optional().describe(
            "If set and templating is enabled, the values substituted in for allowed_uri_sans_template and allowed_domains template expression might contain a glob characters ('*'). This can enable injection attacks. Only use this, if the data used by the templates is trusted. Defaults to false.",
          ),
          allow_wildcard_certificates: z.boolean().optional().describe(
            "Allows the issuance of certificates with RFC 6125 wildcards in the CN field. When set to false, this prevents wildcards from being issued even if they would've been allowed by an option above. We support the following four wildcard types:",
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
          allowed_uri_sans_template: z.boolean().optional().describe(
            "When set, allowed_uri_sans may contain templates, as with ACL Path Templating. Non-templated domains are also still permitted.",
          ),
          allowed_user_ids: z.array(z.string()).optional().describe(
            "Comma separated, globbing list of User ID Subject components to allow on requests. By default, no user IDs are allowed. Use the bare wildcard * value to allow any value. See also the user_ids request parameter.",
          ),
          basic_constraints_valid_for_non_ca: z.boolean().optional().describe(
            "Mark Basic Constraints valid when issuing non-CA certificates.",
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
          ext_key_usage_oids: z.array(z.string()).optional().describe(
            "A comma-separated string or list of extended key usage oids. Useful for adding EKUs not supported by the Go standard library.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
          ),
          not_after_bound: z.string().optional().describe(
            "Specifies if and how not_after can be provided when requesting a certificate. Defaults to permit. Valid options are: - permit to allow providing not_after. - ttl-limited to allow providing not_after within the bound of the role TTL. - forbid to disallow providing not_after.",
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
          signature_bits: z.number().int().optional().describe(
            "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
          ),
          use_pss: z.boolean().optional().describe(
            "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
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
        "grouped": "options",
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
        allow_ip_sans: z.boolean().optional().describe(
          "Specifies if clients can request IP Subject Alternative Names. Allowed IP ranges can be further restricted if allowed_ip_sans_cidr is set.",
        ),
        allow_localhost: z.boolean().optional().describe(
          "Specifies if clients can request certificates for localhost as one of the requested common names. This is useful for testing and to allow clients on a single host to talk securely. :::warning Note: This strictly applies to localhost and localdomain when this option is enabled.",
        ),
        allow_subdomains: z.boolean().optional().describe(
          "Specifies if clients can request certificates with CNs that are subdomains of the CNs allowed by the other role options.",
        ),
        allowed_domains: z.array(z.string()).optional().describe(
          '<a name="allowed_domains"></a> - Specifies the domains this role is allowed to issue certificates for.',
        ),
        allowed_uri_sans: z.array(z.string()).optional().describe(
          "Defines allowed URI Subject Alternative Names. No authorization checking is performed except to verify that the given values are valid URIs. This can be a comma-delimited list or a JSON string slice. Values can contain glob patterns (e.g. spiffe://hostname/*).",
        ),
        client_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for client authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
        ),
        ext_key_usage: z.array(z.string()).optional().describe(
          "Specifies the allowed extended key usage constraint on issued certificates. Valid values can be found at https://golang.org/pkg/crypto/x509/#ExtKeyUsage - simply drop the ExtKeyUsage part of the value. Values are not case-sensitive. To specify no key usage constraints, set this to an empty list.",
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
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum Time To Live provided as a duration string. If not set, defaults to the system maximum lease TTL.",
        ),
        no_store: z.boolean().optional().describe(
          "If set, certificates issued/signed against this role will not be stored in the storage backend. This can improve performance when issuing large numbers of certificates. However, certificates issued in this way cannot be enumerated or revoked via serial number.",
        ),
        not_after: z.string().optional().describe(
          "Set the Not After field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. Supports the Y10K end date for IEEE 802.1AR-2018 standard devices, 9999-12-31T23:59:59Z.",
        ),
        not_before: z.string().optional().describe(
          "Set the Not Before field of the certificate with specified date value. The value format should be given in UTC format YYYY-MM-ddTHH:MM:SSZ. This value has no impact in the validity period of the requested certificate, specified in the ttl field.",
        ),
        require_cn: z.boolean().optional().describe(
          "If set to false, makes the common_name field optional while generating a certificate.",
        ),
        server_flag: z.boolean().optional().describe(
          "Specifies if certificates are flagged for server authentication use. See RFC 5280 Section 4.2.1.12 for information about the Extended Key Usage field.",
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
        options: z.object({
          allow_globs_in_identity_templates: z.boolean().optional().describe(
            "If set and templating is enabled, the values substituted in for allowed_uri_sans_template and allowed_domains template expression might contain a glob characters ('*'). This can enable injection attacks. Only use this, if the data used by the templates is trusted. Defaults to false.",
          ),
          allow_wildcard_certificates: z.boolean().optional().describe(
            "Allows the issuance of certificates with RFC 6125 wildcards in the CN field. When set to false, this prevents wildcards from being issued even if they would've been allowed by an option above. We support the following four wildcard types:",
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
          allowed_uri_sans_template: z.boolean().optional().describe(
            "When set, allowed_uri_sans may contain templates, as with ACL Path Templating. Non-templated domains are also still permitted.",
          ),
          allowed_user_ids: z.array(z.string()).optional().describe(
            "Comma separated, globbing list of User ID Subject components to allow on requests. By default, no user IDs are allowed. Use the bare wildcard * value to allow any value. See also the user_ids request parameter.",
          ),
          basic_constraints_valid_for_non_ca: z.boolean().optional().describe(
            "Mark Basic Constraints valid when issuing non-CA certificates.",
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
          ext_key_usage_oids: z.array(z.string()).optional().describe(
            "A comma-separated string or list of extended key usage oids. Useful for adding EKUs not supported by the Go standard library.",
          ),
          locality: z.array(z.string()).optional().describe(
            "Specifies the L (Locality) values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
          ),
          not_after_bound: z.string().optional().describe(
            "Specifies if and how not_after can be provided when requesting a certificate. Defaults to permit. Valid options are: - permit to allow providing not_after. - ttl-limited to allow providing not_after within the bound of the role TTL. - forbid to disallow providing not_after.",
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
          signature_bits: z.number().int().optional().describe(
            "Specifies the number of bits to use in the signature algorithm; accepts 256 for SHA-2-256, 384 for SHA-2-384, and 512 for SHA-2-512. Defaults to 0 to automatically detect based on issuer's key length (SHA-2-256 for RSA keys, and matching the curve size for NIST P-Curves).",
          ),
          street_address: z.array(z.string()).optional().describe(
            "Specifies the Street Address values in the subject field of issued certificates. This is a comma-separated string or JSON array.",
          ),
          use_pss: z.boolean().optional().describe(
            "Specifies whether or not to use PSS signatures over PKCS#1v1.5 signatures when a RSA-type issuer is used. Ignored for ECDSA/Ed25519 issuers.",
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
        "grouped": "options",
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
