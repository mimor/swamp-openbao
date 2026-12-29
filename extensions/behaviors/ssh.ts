/**
 * `@mimor/openbao/ssh` works on SSH access: signed certificates, one-time passwords, roles and issuers.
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

/** Behavior definition of `@mimor/openbao/ssh`. */
export const behavior = {
  type: "@mimor/openbao/ssh",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    listRoles: {
      description: "List roles: LIST /ssh/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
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
        "mount": "ssh",
        "query": ["after", "limit"],
      }),
    },
    lookup: {
      description: "List roles by IP: POST /ssh/lookup.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ip: z.string().optional().describe(
          "Documented as required. Specifies the IP of the remote host.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "lookup",
        "verb": "POST",
        "path": "{mount}/lookup",
        "mount": "ssh",
        "body": ["ip"],
      }),
    },
    writeRoles: {
      description:
        "Create/Update role: POST /ssh/roles/:name. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create. This is part of the request URL.",
        ),
        allow_bare_domains: z.boolean().optional().describe(
          'Specifies if host certificates that are requested are allowed to use the base domains listed in allowed_domains, e.g. "example.com". This is a separate option as in some cases this can be considered a security threat.',
        ),
        allow_host_certificates: z.boolean().optional().describe(
          "Specifies if certificates are allowed to be signed for use as a 'host'.",
        ),
        allow_subdomains: z.boolean().optional().describe(
          'Specifies if host certificates that are requested are allowed to be subdomains of those listed in allowed_domains, e.g. if "example.com" is part of allowed_domains, this allows "foo.example.com".',
        ),
        allow_user_certificates: z.boolean().optional().describe(
          "Specifies if certificates are allowed to be signed for use as a 'user'.",
        ),
        allow_user_key_ids: z.boolean().optional().describe(
          'Specifies if users can override the key ID for a signed certificate with the "key_id" field. When false, the key ID will always be the token display name. The key ID is logged by the SSH server and can be useful for auditing.',
        ),
        allowed_critical_options: z.string().optional().describe(
          "Specifies a comma-separated list of critical options that certificates can have when signed. To allow any critical options, set this to an empty string. Will default to allowing any critical options.",
        ),
        allowed_domains: z.string().optional().describe(
          'A comma-separated list of domains for which a client can request a host certificate. If this option is explicitly set to "*", then credentials can be created for any domain. See also allow_bare_domains and allow_subdomains.',
        ),
        allowed_domains_template: z.boolean().optional().describe(
          "If set, allowed_domains can be specified using identity template policies. Non-templated domains are also permitted.",
        ),
        allowed_extensions: z.string().optional().describe(
          'Specifies a comma-separated list of extensions that certificates can have when signed. To allow a user to specify any extension, set this to "*". If not set, users will not be allowed to specify extensions and will get the extensions specified within default_extensions.',
        ),
        allowed_user_key_lengths: z.record(z.string(), z.unknown()).optional()
          .describe(
            '>: "") – Specifies a map of ssh key types and their expected sizes which are allowed to be signed by the CA type. To specify multiple sizes, either use a comma-separated list or an array of allowed key widths.',
          ),
        allowed_users: z.string().optional().describe(
          "If this option is not specified, or if it is *, the client can request a credential for any valid user at the remote host, including the admin user. To only allow an explicit list of users, set this parameter using a comma-separated username list to enforce it.",
        ),
        allowed_users_template: z.boolean().optional().describe(
          "If set, allowed_users can be specified using identity template policies. Non-templated users are also permitted.",
        ),
        cidr_list: z.string().optional().describe(
          "Specifies a comma separated list of CIDR blocks for which the role is applicable for. It is possible that a same set of CIDR blocks are part of multiple roles. This is a required parameter, unless the role is registered under the /config/zeroaddress endpoint. Note: [Not applicable for CA type]",
        ),
        default_critical_options: z.record(z.string(), z.unknown()).optional()
          .describe(
            "Specifies a map of critical options certificates should have if none are provided when signing. This field takes in key value pairs in JSON format. Note that these are not restricted by allowed_critical_options. Defaults to none.",
          ),
        default_extensions: z.record(z.string(), z.unknown()).optional()
          .describe(
            "Specifies a map of extensions certificates should have if none are provided when signing. This field takes in key value pairs in JSON format. Note that these are not restricted by allowed_extensions. Defaults to none.",
          ),
        default_user: z.string().optional().describe(
          "Specifies the default username for which a credential will be generated. When the endpoint creds/ is used without a username, this value will be used as default username. Its recommended to create individual roles for each username to ensure absolute isolation between usernames.",
        ),
        exclude_cidr_list: z.string().optional().describe(
          "Specifies a comma-separated list of CIDR blocks. IP addresses belonging to these blocks are not accepted by the role. This is particularly useful when big CIDR blocks are being used by the role and certain parts need to be kept out. Note: [Not applicable for CA type]",
        ),
        issuer_ref: z.string().optional().describe(
          "Specifies the issuer reference to use for signing requests. If not set, the default issuer will be used. This field is only applicable for CA type roles.",
        ),
        key_id_format: z.string().optional().describe(
          "When supplied, this value specifies a custom format for the key id of a signed certificate. The following variables are available for use: '\\{\\{token_display_name}}' - The display name of the token used to make the request. '\\{\\{role_name}}' - The name of the role signing the request.",
        ),
        key_type: z.string().optional().describe(
          "Documented as required. Specifies the type of credentials generated by this role. This can be either otp or ca.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum Time To Live provided as a duration string. If not set, defaults to the system maximum lease TTL.",
        ),
        not_before_duration: z.union([z.string(), z.number()]).optional()
          .describe(
            "Specifies the duration by which to backdate the ValidAfter property. Uses duration format strings.",
          ),
        port: z.number().int().optional().describe(
          "Specifies the port number for SSH connection. Port number does not play any role in OTP generation. For the otp secrets engine type, this is just a way to inform the client about the port number to use. The port number will be returned to the client by OpenBao along with the OTP.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Time To Live value provided as a duration string. If not set, uses the system default value or the value of max_ttl, whichever is shorter.",
        ),
        options: z.object({
          algorithm_signer: z.string().optional().describe(
            "Algorithm to sign keys with. Valid values are ssh-rsa, rsa-sha2-256, rsa-sha2-512, or default. This value may also be left blank to use the signer's default algorithm, and must be left blank or have value default for CA key types other than RSA.",
          ),
          allow_commas_in_identity_templates: z.boolean().optional().describe(
            "If set and templating is enabled, the values substituted in for allowed_users and allowed_domains template expressions might contain a comma (','). As these values are comma separated lists, this can enable injection attacks. Only use this, if the data used by the templates is trusted.",
          ),
          allow_empty_principals: z.boolean().optional().describe(
            "If true, host and user certificates can be issued without any valid principals. For host certificates, this means that any domain a host claims to be will be trusted by the connecting client.",
          ),
          allow_wildcards_in_identity_templates: z.boolean().optional()
            .describe(
              "If true and templating is enabled, the values substituted in for allowed_users and allowed_domains template expressions might contain a wildcard ('*'). As these values are comma separated lists, this can enable injection attacks. Only use this, if the data used by the templates is trusted.",
            ),
          default_extensions_template: z.boolean().optional().describe(
            "If set, default_extensions can be specified using identity template policies. Non-templated extensions are also permitted.",
          ),
          default_user_template: z.boolean().optional().describe(
            "If set, default_users can be specified using identity template values. A non-templated user is also permitted.",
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
        "mount": "ssh",
        "body": [
          "algorithm_signer",
          "allow_bare_domains",
          "allow_commas_in_identity_templates",
          "allow_empty_principals",
          "allow_host_certificates",
          "allow_subdomains",
          "allow_user_certificates",
          "allow_user_key_ids",
          "allow_wildcards_in_identity_templates",
          "allowed_critical_options",
          "allowed_domains",
          "allowed_domains_template",
          "allowed_extensions",
          "allowed_user_key_lengths",
          "allowed_users",
          "allowed_users_template",
          "cidr_list",
          "default_critical_options",
          "default_extensions",
          "default_extensions_template",
          "default_user",
          "default_user_template",
          "exclude_cidr_list",
          "issuer_ref",
          "key_id_format",
          "key_type",
          "max_ttl",
          "not_before_duration",
          "port",
          "ttl",
        ],
        "grouped": "options",
        "open": [],
      }),
    },
    readRoles: {
      description: "Read role: GET /ssh/roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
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
        "mount": "ssh",
      }),
    },
    deleteRoles: {
      description: "Delete role: DELETE /ssh/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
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
        "mount": "ssh",
        "open": [],
      }),
    },
    readConfigZeroaddress: {
      description: "List Zero-Address roles: GET /ssh/config/zeroaddress.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigZeroaddress",
        "verb": "GET",
        "path": "{mount}/config/zeroaddress",
        "mount": "ssh",
      }),
    },
    writeConfigZeroaddress: {
      description:
        "Configure Zero-Address roles: POST /ssh/config/zeroaddress.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        roles: z.array(z.string()).optional().describe(
          "Documented as required. Specifies a string containing comma separated list of role names which allows credentials to be requested for any IP address. CIDR blocks previously registered under these roles will be ignored.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigZeroaddress",
        "verb": "POST",
        "path": "{mount}/config/zeroaddress",
        "mount": "ssh",
        "body": ["roles"],
        "open": [],
      }),
    },
    deleteConfigZeroaddress: {
      description: "Delete Zero-Address roles: DELETE /ssh/config/zeroaddress.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigZeroaddress",
        "verb": "DELETE",
        "path": "{mount}/config/zeroaddress",
        "mount": "ssh",
        "open": [],
      }),
    },
    writeCreds: {
      description: "Generate SSH credentials: POST /ssh/creds/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create credentials against. This is part of the request URL.",
        ),
        ip: z.string().optional().describe(
          "Documented as required. Specifies the IP of the remote host.",
        ),
        username: z.string().optional().describe(
          "Specifies the username on the remote host.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCreds",
        "verb": "POST",
        "path": "{mount}/creds/{name}",
        "mount": "ssh",
        "body": ["ip", "username"],
        "closed": ["key", "private_key"],
      }),
    },
    readConfigIssuers: {
      description: "Read issuers configuration: GET /ssh/config/issuers.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigIssuers",
        "verb": "GET",
        "path": "{mount}/config/issuers",
        "mount": "ssh",
      }),
    },
    writeConfigIssuers: {
      description: "Set issuers configuration: POST /ssh/config/issuers.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        default: z.string().optional().describe(
          "Documented as required. Specifies the issuer reference to set as the default.",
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
        "mount": "ssh",
        "body": ["default"],
      }),
    },
    deleteTidyDynamicKeys: {
      description: "Tidy host keys: DELETE /ssh/tidy/dynamic-keys.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteTidyDynamicKeys",
        "verb": "DELETE",
        "path": "{mount}/tidy/dynamic-keys",
        "mount": "ssh",
      }),
    },
    listIssuers: {
      description: "List issuers: LIST /ssh/issuers.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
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
        "mount": "ssh",
        "query": ["after", "limit"],
      }),
    },
    writeConfigCa: {
      description: "Submit CA information: POST /ssh/config/ca.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        generate_signing_key: z.boolean().optional().describe(
          "Specifies if OpenBao should generate the signing key pair internally. If true, an RSA key pair is generated, and the generated public key is returned so you can add it to your configuration. If false, then you must provide private_key and public_key, but these can be of any valid signing key type.",
        ),
        issuer_name: z.string().optional().describe(
          "Optional issuer name that can be used to identify the issuer.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the desired key bits for the generated SSH CA key when generate_signing_key is set to true. This is only used for variable length keys (such as ssh-rsa, where the value of key_bits specifies the size of the RSA key pair to generate;",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type for the generated SSH CA key when generate_signing_key is set to true. Valid values are OpenSSH key type identifiers (ssh-rsa, ecdsa-sha2-nistp256, ecdsa-sha2-nistp384, ecdsa-sha2-nistp521, or ssh-ed25519) or an algorithm (rsa, ec, or ed25519).",
        ),
        private_key: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the private key part the SSH CA key pair; required if generate_signing_key is false.",
        ),
        public_key: z.string().optional().describe(
          "Specifies the public key part of the SSH CA key pair; required if generate_signing_key is false.",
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
        "mount": "ssh",
        "body": [
          "generate_signing_key",
          "issuer_name",
          "key_bits",
          "key_type",
          "private_key",
          "public_key",
        ],
        "hidden": ["private_key"],
      }),
    },
    issuersImport: {
      description:
        "Submit issuer with optional name: POST /ssh/issuers/import/:issuer_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        issuer_name: z.string().describe(
          "Specifies an explicit name to the issuer. This name can later by used to refer to the issuer. The name must be unique across all issuers and not be the reserved value defaultThis is part of the request URL.",
        ),
        generate_signing_key: z.boolean().optional().describe(
          "Specifies if OpenBao should generate the signing key pair internally. If true, an RSA key pair is generated, and the generated public key is returned so you can add it to your configuration. If false, then you must provide private_key and public_key, but these can be of any valid signing key type.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the desired key bits for the generated SSH CA key when generate_signing_key is set to true. This is only used for variable length keys (such as ssh-rsa, where the value of key_bits specifies the size of the RSA key pair to generate;",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type for the generated SSH CA key when generate_signing_key is set to true. Valid values are OpenSSH key type identifiers (ssh-rsa, ecdsa-sha2-nistp256, ecdsa-sha2-nistp384, ecdsa-sha2-nistp521, or ssh-ed25519) or an algorithm (rsa, ec, or ed25519).",
        ),
        private_key: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the private key part the SSH CA key pair; required if generate_signing_key is set to false.",
        ),
        public_key: z.string().optional().describe(
          "Specifies the public key part of the SSH CA key pair; required if generate_signing_key is set to false.",
        ),
        set_default: z.boolean().optional().describe(
          "Specifies whether the submitted or generated CA information should be as the default issuer. If true, it will be set as the default issuer for performing operations by any role referencing it. Only one issuer can be the default and, if there's one set, it will be overridden.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuersImport",
        "verb": "POST",
        "path": "{mount}/issuers/import/{issuer_name}",
        "mount": "ssh",
        "body": [
          "generate_signing_key",
          "key_bits",
          "key_type",
          "private_key",
          "public_key",
          "set_default",
        ],
        "hidden": ["private_key"],
      }),
    },
    readIssuer: {
      description: "Read issuer: GET /ssh/issuer/:issuer_ref.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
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
        "mount": "ssh",
      }),
    },
    readIssuerPublicKey: {
      description:
        "Read issuer public key (Unauthenticated): GET /ssh/issuer/:issuer_ref/public_key.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerPublicKey",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/public_key",
        "mount": "ssh",
        "anonymous": true,
        "file": true,
      }),
    },
    readConfigCa: {
      description: "Read public key (Authenticated): GET /ssh/config/ca.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigCa",
        "verb": "GET",
        "path": "{mount}/config/ca",
        "mount": "ssh",
      }),
    },
    readPublicKey: {
      description: "Read public key (Unauthenticated): GET /ssh/public_key.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPublicKey",
        "verb": "GET",
        "path": "{mount}/public_key",
        "mount": "ssh",
        "anonymous": true,
        "file": true,
      }),
    },
    writeIssuer: {
      description: "Update issuer: POST /ssh/issuer/:issuer_ref.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        issuer_name: z.string().optional().describe(
          "Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default.",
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
        "mount": "ssh",
        "body": ["issuer_name"],
      }),
    },
    patchIssuer: {
      description:
        "Update issuer: PATCH /ssh/issuer/:issuer_ref. Documented, but OpenBao 2.7.4 refuses it: use writeIssuer.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        issuer_name: z.string().optional().describe(
          "Provides a name to the specified issuer. The name must be unique across all issuers and not be the reserved value default.",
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
        "mount": "ssh",
        "body": ["issuer_name"],
      }),
    },
    deleteConfigCa: {
      description:
        "Delete CA information: DELETE /ssh/config/ca. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat mount.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigCa",
        "verb": "DELETE",
        "path": "{mount}/config/ca",
        "mount": "ssh",
        "open": [],
        "confirm": "mount",
      }),
    },
    deleteIssuer: {
      description:
        "Delete issuer: DELETE /ssh/issuer/:issuer_ref. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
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
        "mount": "ssh",
        "open": [],
        "confirm": "issuer_ref",
      }),
    },
    sign: {
      description: "Sign SSH key: POST /ssh/sign/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to sign. This is part of the request URL.",
        ),
        cert_type: z.string().optional().describe(
          'Specifies the type of certificate to be created; either "user" or "host".',
        ),
        critical_options: z.record(z.string(), z.unknown()).optional().describe(
          "Specifies a map of the critical options that the certificate should be signed for. Defaults to none.",
        ),
        extensions: z.record(z.string(), z.unknown()).optional().describe(
          "Specifies a map of the extensions that the certificate should be signed for. Defaults to none.",
        ),
        key_id: z.string().optional().describe(
          "Specifies the key id that the created certificate should have. If not specified, the display name of the token will be used.",
        ),
        public_key: z.string().optional().describe(
          "Documented as required. Specifies the SSH public key that should be signed.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Requested Time To Live. Cannot be greater than the role's max_ttl value. If not provided, the role's ttl value will be used. Note that the role values default to system values if not explicitly set.",
        ),
        valid_principals: z.string().optional().describe(
          "Specifies valid principals, either usernames or hostnames, that the certificate should be signed for.",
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
        "mount": "ssh",
        "body": [
          "cert_type",
          "critical_options",
          "extensions",
          "key_id",
          "public_key",
          "ttl",
          "valid_principals",
        ],
      }),
    },
    issue: {
      description: "Generate certificate and key: POST /ssh/issue/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create the certificate against. This is part of the request URL.",
        ),
        cert_type: z.string().optional().describe(
          'Specifies the type of certificate to be created; either "user" or "host".',
        ),
        critical_options: z.record(z.string(), z.unknown()).optional().describe(
          "Specifies a map of the critical options that the certificate should be signed for. Defaults to none.",
        ),
        extensions: z.record(z.string(), z.unknown()).optional().describe(
          "Specifies a map of the extensions that the certificate should be signed for. Defaults to none.",
        ),
        key_bits: z.number().int().optional().describe(
          "Specifies the number of bits to use for the generated keys. Allowed values are 0 (universal default); with key_type=rsa, allowed values are: 2048 (default), 3072, or 4096; with key_type=ec, allowed values are: 256 (default), 384, or 521; ignored with key_type=ed25519.",
        ),
        key_id: z.string().optional().describe(
          "Specifies the key id that the created certificate should have. If not specified, the display name of the token will be used.",
        ),
        key_type: z.string().optional().describe(
          "Specifies the desired key type; must be rsa, ed25519 or ec.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the Requested Time To Live. Cannot be greater than the role's max_ttl value. If not provided, the role's ttl value will be used. Note that the role values default to system values if not explicitly set.",
        ),
        valid_principals: z.string().optional().describe(
          "Specifies valid principals, either usernames or hostnames, that the certificate should be signed for.",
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
        "mount": "ssh",
        "body": [
          "cert_type",
          "critical_options",
          "extensions",
          "key_bits",
          "key_id",
          "key_type",
          "ttl",
          "valid_principals",
        ],
        "closed": ["key", "private_key"],
        "once": true,
      }),
    },
    verify: {
      description: "Verify SSH OTP: POST /ssh/verify.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ssh").describe(
          "Where the engine is mounted.",
        ),
        otp: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the One-Time-Key that needs to be validated.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "verify",
        "verb": "POST",
        "path": "{mount}/verify",
        "mount": "ssh",
        "body": ["otp"],
        "hidden": ["otp"],
        "anonymous": true,
      }),
    },
  },
};
