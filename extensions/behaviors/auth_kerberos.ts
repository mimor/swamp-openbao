/**
 * `@mimor/openbao/auth/kerberos` works on the Kerberos login.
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

/** Behavior definition of `@mimor/openbao/auth/kerberos`. */
export const behavior = {
  type: "@mimor/openbao/auth/kerberos",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
      description:
        "Configure OpenBao Kerberos: POST /auth/kerberos/config. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        keytab: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. A base 64 representation of the contents of the Kerberos keytab that will be used for verifying inbound SPNEGO tokens. It should contain an entry matching the service account given. This can be created through the following command: $ base64 openbao.keytab > openbao.keytab.base64.",
        ),
        service_account: z.string().optional().describe(
          'Documented as required. The service account associated with both the keytab entry and an LDAP service account created for OpenBao. Ex.: "openbao_svc".',
        ),
        remove_instance_name: z.boolean().optional().describe(
          "Removes the instance name from a service principal name in the keytab, so that foo/localhost@example.com becomes foo@example.com. Defaults to false.",
        ),
        add_group_aliases: z.boolean().optional().describe(
          "Adds the LDAP groups found for the user as group aliases. Defaults to false.",
        ),
        decode_pac: z.boolean().optional().describe(
          "Whether to decode the PAC (Privilege Attribute Certificate) from the Kerberos ticket. Defaults to true.",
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
        "mount": "kerberos",
        "body": [
          "keytab",
          "service_account",
          "remove_instance_name",
          "add_group_aliases",
          "decode_pac",
        ],
        "open": [],
        "hidden": ["keytab"],
      }),
    },
    readConfig: {
      description: "Read OpenBao Kerberos: GET /auth/kerberos/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "kerberos",
      }),
    },
    writeConfigLdap: {
      description: "Configure Kerberos LDAP: POST /auth/kerberos/config/ldap.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        url: z.string().optional().describe(
          "Documented as required. The LDAP server to connect to. Examples: ldap://ldap.myorg.com, ldaps://ldap.myorg.com:636. Multiple URLs can be specified with commas, e.g. ldap://ldap.myorg.com,ldap://ldap2.myorg.com; these will be tried in-order.",
        ),
        case_sensitive_names: z.boolean().optional().describe(
          "If set, user and group names assigned to policies within the backend will be case sensitive. Otherwise, names will be normalized to lower case. Case will still be preserved when sending the username to the LDAP server at login time; this is only for matching local user/group definitions.",
        ),
        starttls: z.boolean().optional().describe(
          "If true, issues a StartTLS command after establishing an unencrypted connection.",
        ),
        tls_min_version: z.string().optional().describe(
          "Minimum TLS version to use. Accepted values are tls10, tls11, tls12 or tls13.",
        ),
        tls_max_version: z.string().optional().describe(
          "Maximum TLS version to use. Accepted values are tls10, tls11, tls12 or tls13.",
        ),
        insecure_tls: z.boolean().optional().describe(
          "If true, skips LDAP server SSL certificate verification - insecure, use with caution!",
        ),
        certificate: z.string().optional().describe(
          "CA certificate to use when verifying LDAP server certificate, must be x509 PEM encoded.",
        ),
        binddn: z.string().optional().describe(
          "Distinguished name of object to bind when performing user search. Example: cn=openbao,ou=Users,dc=example,dc=com",
        ),
        bindpass: z.string().meta({ sensitive: true }).optional().describe(
          "Password to use along with binddn when performing user search.",
        ),
        userdn: z.string().optional().describe(
          "Base DN under which to perform user search. Example: ou=Users,dc=example,dc=com",
        ),
        userattr: z.string().optional().describe(
          "Attribute on user attribute object matching the username passed when authenticating. Examples: sAMAccountName, cn, uid",
        ),
        discoverdn: z.boolean().optional().describe(
          "Use anonymous bind to discover the bind DN of a user.",
        ),
        deny_null_bind: z.boolean().optional().describe(
          "This option prevents users from bypassing authentication when providing an empty password.",
        ),
        upndomain: z.string().optional().describe(
          "The _userPrincipalDomain_ used to construct the UPN string for the authenticating user. The constructed UPN will appear as [username]@UPNDomain. Example: example.com, which will cause openbao to bind as username@example.com.",
        ),
        groupfilter: z.string().optional().describe(
          "Go template used when constructing the group membership query. The template can access the following context variables: \\[UserDN, Username\\]. The default is (|(memberUid={{.Username}})(member={{.UserDN}})(uniqueMember={{.UserDN}})), which is compatible with several common directory schemas.",
        ),
        groupdn: z.string().optional().describe(
          "LDAP search base to use for group membership search. This can be the root containing either groups or users. Example: ou=Groups,dc=example,dc=com",
        ),
        groupattr: z.string().optional().describe(
          "LDAP attribute to follow on objects returned by groupfilter in order to enumerate user group membership. Examples: for groupfilter queries returning _group_ objects, use: cn. For queries returning _user_ objects, use: memberOf. The default is cn.",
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
        "name": "writeConfigLdap",
        "verb": "POST",
        "path": "auth/{mount}/config/ldap",
        "mount": "kerberos",
        "body": [
          "url",
          "case_sensitive_names",
          "starttls",
          "tls_min_version",
          "tls_max_version",
          "insecure_tls",
          "certificate",
          "binddn",
          "bindpass",
          "userdn",
          "userattr",
          "discoverdn",
          "deny_null_bind",
          "upndomain",
          "groupfilter",
          "groupdn",
          "groupattr",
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
        ],
        "grouped": "options",
        "open": [],
        "hidden": ["bindpass"],
      }),
    },
    readConfigLdap: {
      description:
        "Read Kerberos LDAP configuration: GET /auth/kerberos/config/ldap.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigLdap",
        "verb": "GET",
        "path": "auth/{mount}/config/ldap",
        "mount": "kerberos",
      }),
    },
    listGroups: {
      description: "List Kerberos LDAP groups: LIST /auth/kerberos/groups.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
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
        "name": "listGroups",
        "verb": "LIST",
        "path": "auth/{mount}/groups",
        "mount": "kerberos",
        "query": ["after", "limit"],
      }),
    },
    readGroups: {
      description: "Read Kerberos LDAP group: GET /auth/kerberos/groups/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group."),
        ...common,
      }),
      execute: run({
        "name": "readGroups",
        "verb": "GET",
        "path": "auth/{mount}/groups/{name}",
        "mount": "kerberos",
      }),
    },
    writeGroups: {
      description:
        "Create/Update Kerberos LDAP group: POST /auth/kerberos/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group."),
        policies: z.union([z.string(), z.array(z.string())]).optional()
          .describe(
            "Comma-separated list of policies associated to the group.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGroups",
        "verb": "POST",
        "path": "auth/{mount}/groups/{name}",
        "mount": "kerberos",
        "body": ["policies"],
        "open": [],
      }),
    },
    deleteGroups: {
      description:
        "Delete Kerberos LDAP group: DELETE /auth/kerberos/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group."),
        ...common,
      }),
      execute: run({
        "name": "deleteGroups",
        "verb": "DELETE",
        "path": "auth/{mount}/groups/{name}",
        "mount": "kerberos",
        "open": [],
      }),
    },
    login: {
      description: "Login with Kerberos: POST /auth/kerberos/login.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("kerberos").describe(
          "Where the kerberos login method is mounted.",
        ),
        authorization: z.string().meta({ sensitive: true }).describe(
          "The SPNEGO token, as it follows Negotiate in the header.",
        ),
        ...common,
      }),
      execute: run({
        "name": "login",
        "verb": "POST",
        "path": "auth/{mount}/login",
        "mount": "kerberos",
        "negotiate": "authorization",
        "open": [],
        "hidden": ["authorization"],
        "anonymous": true,
      }),
    },
  },
};
