/**
 * `@mimor/openbao/auth/cert` works on the login with a TLS certificate.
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

/** Behavior definition of `@mimor/openbao/auth/cert`. */
export const behavior = {
  type: "@mimor/openbao/auth/cert",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeCerts: {
      description: "Create CA certificate role: POST /auth/cert/certs/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the certificate role."),
        allowed_common_names: z.array(z.string()).optional().describe(
          "Constrain the Common Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one Name matching at least one pattern. If not set, defaults to allowing all names.",
        ),
        allowed_dns_sans: z.array(z.string()).optional().describe(
          "Constrain the Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one DNS matching at least one pattern. If not set, defaults to allowing all dns.",
        ),
        allowed_email_sans: z.array(z.string()).optional().describe(
          "Constrain the Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one Email matching at least one pattern. If not set, defaults to allowing all emails.",
        ),
        allowed_metadata_extensions: z.array(z.string()).optional().describe(
          "A comma separated string or array of oid extensions. Upon successful authentication, these extensions will be added as metadata if they are present in the certificate.",
        ),
        allowed_names: z.array(z.string()).optional().describe(
          "DEPRECATED: Please use the individual allowed_X_sans parameters instead. Constrain the Common and Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of patterns. Authentication requires at least one Name matching at least one pattern.",
        ),
        allowed_organizational_units: z.array(z.string()).optional().describe(
          "Constrain the Organizational Units (OU) in the client certificate with a globbed pattern. Value is a comma-separated list of OU patterns. Authentication requires at least one OU matching at least one pattern. If not set, defaults to allowing all OUs.",
        ),
        allowed_uri_sans: z.array(z.string()).optional().describe(
          "Constrain the Alternative Names in the client certificate with a globbed pattern. Value is a comma-separated list of URI patterns. Authentication requires at least one URI matching at least one pattern. If not set, defaults to allowing all URIs.",
        ),
        bound_cidrs: z.array(z.string()).optional().describe(
          'Use "token_bound_cidrs" instead. If this and "token_bound_cidrs" are both specified, only "token_bound_cidrs" will be used.',
        ),
        certificate: z.string().optional().describe(
          "Documented as required. The PEM-format CA certificate.",
        ),
        display_name: z.string().optional().describe(
          "The display_name to set on tokens issued when authenticating against this CA certificate. If not set, defaults to the name of the role. @include 'tokenfields.mdx'",
        ),
        lease: z.number().int().optional().describe(
          'Use "token_ttl" instead. If this and "token_ttl" are both specified, only "token_ttl" will be used.',
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_max_ttl" instead. If this and "token_max_ttl" are both specified, only "token_max_ttl" will be used.',
        ),
        ocsp_ca_certificates: z.string().optional().describe(
          "Any additional CA certificates needed to verify OCSP responses. Provided as base64 encoded PEM data.",
        ),
        ocsp_enabled: z.boolean().optional().describe(
          "If enabled, validate certificates' revocation status using OCSP.",
        ),
        ocsp_fail_open: z.boolean().optional().describe(
          "If true and an OCSP response cannot be fetched or is of an unknown status, the login will proceed as if the certificate has not been revoked.",
        ),
        ocsp_query_all_servers: z.boolean().optional().describe(
          "If set to true, rather than accepting the first successful OCSP response, query all servers and consider the certificate valid only if all servers agree.",
        ),
        ocsp_servers_override: z.array(z.string()).optional().describe(
          "A comma-separated list of OCSP server addresses. If unset, the OCSP server is determined from the AuthorityInformationAccess extension on the certificate being inspected.",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_period" instead. If this and "token_period" are both specified, only "token_period" will be used.',
        ),
        policies: z.array(z.string()).optional().describe(
          'Use "token_policies" instead. If this and "token_policies" are both specified, only "token_policies" will be used.',
        ),
        required_extensions: z.array(z.string()).optional().describe(
          "Require specific Custom Extension OIDs to exist and match the pattern. Value is a comma separated string or array of oid:value. Expects the extension value to be some type of ASN1 encoded string. All conditions _must_ be met. Supports globbing on value.",
        ),
        token_max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum lifetime of the generated token",
        ),
        token_policies: z.array(z.string()).optional().describe(
          "Comma-separated list of policies",
        ),
        token_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The initial ttl of the token to generate",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          'Use "token_ttl" instead. If this and "token_ttl" are both specified, only "token_ttl" will be used.',
        ),
        options: z.object({
          token_bound_cidrs: z.array(z.string()).optional().describe(
            "Comma separated string or JSON list of CIDR blocks. If set, specifies the blocks of IP addresses which are allowed to use the generated token.",
          ),
          token_explicit_max_ttl: z.union([z.string(), z.number()]).optional()
            .describe(
              "If set, tokens created via this role carry an explicit maximum TTL. During renewal, the current maximum TTL values of the role and the mount are not checked for changes, and any updates to these values will have no effect on the token being renewed.",
            ),
          token_no_default_policy: z.boolean().optional().describe(
            "If true, the 'default' policy will not automatically be added to generated tokens",
          ),
          token_num_uses: z.number().int().optional().describe(
            "The maximum number of times a token may be used, a value of zero means unlimited",
          ),
          token_period: z.union([z.string(), z.number()]).optional().describe(
            'If set, tokens created via this role will have no max lifetime; instead, their renewal period will be fixed to this value. This takes an integer number of seconds, or a string duration (e.g. "24h").',
          ),
          token_strictly_bind_ip: z.boolean().optional().describe(
            "If true, CIDRs for the token will be strictly bound to the source IP address of the login request",
          ),
          token_type: z.string().optional().describe(
            "The type of token to generate, service or batch",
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
        "name": "writeCerts",
        "verb": "POST",
        "path": "auth/{mount}/certs/{name}",
        "mount": "cert",
        "body": [
          "allowed_common_names",
          "allowed_dns_sans",
          "allowed_email_sans",
          "allowed_metadata_extensions",
          "allowed_names",
          "allowed_organizational_units",
          "allowed_uri_sans",
          "bound_cidrs",
          "certificate",
          "display_name",
          "lease",
          "max_ttl",
          "ocsp_ca_certificates",
          "ocsp_enabled",
          "ocsp_fail_open",
          "ocsp_query_all_servers",
          "ocsp_servers_override",
          "period",
          "policies",
          "required_extensions",
          "token_bound_cidrs",
          "token_explicit_max_ttl",
          "token_max_ttl",
          "token_no_default_policy",
          "token_num_uses",
          "token_period",
          "token_policies",
          "token_strictly_bind_ip",
          "token_ttl",
          "token_type",
          "ttl",
        ],
        "grouped": "options",
        "open": [],
      }),
    },
    readCerts: {
      description: "Read CA certificate role: GET /auth/cert/certs/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the certificate role."),
        ...common,
      }),
      execute: run({
        "name": "readCerts",
        "verb": "GET",
        "path": "auth/{mount}/certs/{name}",
        "mount": "cert",
      }),
    },
    listCerts: {
      description: "List certificate roles: LIST /auth/cert/certs.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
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
        "path": "auth/{mount}/certs",
        "mount": "cert",
        "query": ["after", "limit"],
      }),
    },
    deleteCerts: {
      description: "Delete certificate role: DELETE /auth/cert/certs/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the certificate role."),
        ...common,
      }),
      execute: run({
        "name": "deleteCerts",
        "verb": "DELETE",
        "path": "auth/{mount}/certs/{name}",
        "mount": "cert",
        "open": [],
      }),
    },
    listCrls: {
      description: "List CRLs: LIST /auth/cert/crls.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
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
        "name": "listCrls",
        "verb": "LIST",
        "path": "auth/{mount}/crls",
        "mount": "cert",
        "query": ["after", "limit"],
      }),
    },
    writeCrls: {
      description: "Create CRL: POST /auth/cert/crls/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the CRL."),
        crl: z.string().optional().describe("The PEM format CRL."),
        url: z.string().optional().describe(
          "The URL of a CRL distribution point. Note: Either 'crl' or 'url' parameters must be provided, if both are provided, 'crl' is used.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCrls",
        "verb": "POST",
        "path": "auth/{mount}/crls/{name}",
        "mount": "cert",
        "body": ["crl", "url"],
        "open": [],
      }),
    },
    readCrls: {
      description: "Read CRL: GET /auth/cert/crls/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the CRL."),
        ...common,
      }),
      execute: run({
        "name": "readCrls",
        "verb": "GET",
        "path": "auth/{mount}/crls/{name}",
        "mount": "cert",
      }),
    },
    deleteCrls: {
      description: "Delete CRL: DELETE /auth/cert/crls/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().describe("The name of the CRL."),
        ...common,
      }),
      execute: run({
        "name": "deleteCrls",
        "verb": "DELETE",
        "path": "auth/{mount}/crls/{name}",
        "mount": "cert",
        "open": [],
      }),
    },
    writeConfig: {
      description: "Configure TLS certificate method: POST /auth/cert/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        disable_binding: z.boolean().optional().describe(
          "If set, during renewal, skips the matching of presented client identity with the client identity used during login.",
        ),
        enable_identity_alias_metadata: z.boolean().optional().describe(
          "If set, metadata of the certificate including the metadata corresponding to allowed_metadata_extensions will be stored in the alias",
        ),
        ocsp_cache_size: z.number().int().optional().describe(
          "The size of the OCSP response LRU cache. Note that this cache is used for all configured certificates.",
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
        "path": "auth/{mount}/config",
        "mount": "cert",
        "body": [
          "disable_binding",
          "enable_identity_alias_metadata",
          "ocsp_cache_size",
        ],
        "open": [],
      }),
    },
    login: {
      description: "Login with TLS certificate method: POST /auth/cert/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("cert").describe(
          "Where the cert login method is mounted.",
        ),
        name: z.string().optional().describe(
          "Authenticate against only the named certificate role, returning its policy list if successful. If not set, defaults to trying all certificate roles and returning any one that matches.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "login",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "cert",
        "body": ["name"],
        "anonymous": true,
      }),
    },
  },
};
