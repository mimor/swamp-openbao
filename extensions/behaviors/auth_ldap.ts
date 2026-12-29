/**
 * `@mimor/openbao/auth/ldap` works on the LDAP login.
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

/** Behavior definition of `@mimor/openbao/auth/ldap`. */
export const behavior = {
  type: "@mimor/openbao/auth/ldap",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
      description: "Configure LDAP: POST /auth/ldap/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        url: z.string().optional().describe(
          "The LDAP server to connect to. Examples: ldap://ldap.myorg.com, ldaps://ldap.myorg.com:636. Multiple URLs can be specified with commas, e.g. ldap://ldap.myorg.com,ldap://ldap2.myorg.com; these will be tried in-order.",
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
        client_tls_cert: z.string().optional().describe(
          "Client certificate to provide to the LDAP server, must be x509 PEM encoded (optional).",
        ),
        client_tls_key: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Client certificate key to provide to the LDAP server, must be x509 PEM encoded (optional).",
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
          "The userPrincipalDomain used to construct the UPN string for the authenticating user. The constructed UPN will appear as [username]@UPNDomain. Example: example.com, which will cause openbao to bind as username@example.com.",
        ),
        userfilter: z.string().optional().describe(
          "An optional LDAP user search filter. The template can access the following context variables: UserAttr, Username. The default is ({{.UserAttr}}={{.Username}}), or ({{.UserAttr}}={{.Username@.upndomain}}) if upndomain is set.",
        ),
        anonymous_group_search: z.boolean().optional().describe(
          "Use anonymous binds when performing LDAP group searches (note: even when true, the initial credentials will still be used for the initial connection test).",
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
        use_token_groups: z.boolean().optional().describe(
          "(Optional) Use the Active Directory tokenGroups constructed attribute of the user to find the group memberships.",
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
          connection_timeout: z.union([z.string(), z.number()]).optional()
            .describe(
              "Timeout, in seconds, when attempting to connect to the LDAP server before trying the next URL in the configuration.",
            ),
          request_timeout: z.union([z.string(), z.number()]).optional()
            .describe(
              "Timeout, in seconds, for the connection when making requests against the server before returning back an error.",
            ),
          username_as_alias: z.boolean().optional().describe(
            "If set to true, forces the auth method to use the username passed by the user as the alias name.",
          ),
          dereference_aliases: z.string().optional().describe(
            "When aliases should be dereferenced on search operations. Accepted values are 'never', 'finding', 'searching', 'always'. Defaults to 'never'.",
          ),
          max_page_size: z.number().int().optional().describe(
            "If set to a value greater than 0, the LDAP backend will use the LDAP server's paged search control to request pages of up to the given size. This can be used to avoid hitting the LDAP server's maximum result size limit. Otherwise, the LDAP backend will not use the paged search control.",
          ),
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
        "name": "writeConfig",
        "verb": "POST",
        "path": "auth/{mount}/config",
        "mount": "ldap",
        "body": [
          "url",
          "case_sensitive_names",
          "connection_timeout",
          "request_timeout",
          "starttls",
          "tls_min_version",
          "tls_max_version",
          "insecure_tls",
          "certificate",
          "client_tls_cert",
          "client_tls_key",
          "binddn",
          "bindpass",
          "userdn",
          "userattr",
          "discoverdn",
          "deny_null_bind",
          "upndomain",
          "userfilter",
          "anonymous_group_search",
          "groupfilter",
          "groupdn",
          "groupattr",
          "username_as_alias",
          "dereference_aliases",
          "max_page_size",
          "use_token_groups",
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
        "hidden": ["client_tls_key", "bindpass"],
      }),
    },
    readConfig: {
      description: "Read LDAP configuration: GET /auth/ldap/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "auth/{mount}/config",
        "mount": "ldap",
      }),
    },
    listGroups: {
      description: "List LDAP groups: LIST /auth/ldap/groups.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listGroups",
        "verb": "LIST",
        "path": "auth/{mount}/groups",
        "mount": "ldap",
      }),
    },
    readGroups: {
      description: "Read LDAP group: GET /auth/ldap/groups/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group"),
        ...common,
      }),
      execute: run({
        "name": "readGroups",
        "verb": "GET",
        "path": "auth/{mount}/groups/{name}",
        "mount": "ldap",
      }),
    },
    writeGroups: {
      description: "Create/Update LDAP group: POST /auth/ldap/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group"),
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
        "mount": "ldap",
        "body": ["policies"],
        "open": [],
      }),
    },
    deleteGroups: {
      description: "Delete LDAP group: DELETE /auth/ldap/groups/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        name: z.string().describe("The name of the LDAP group"),
        ...common,
      }),
      execute: run({
        "name": "deleteGroups",
        "verb": "DELETE",
        "path": "auth/{mount}/groups/{name}",
        "mount": "ldap",
        "open": [],
      }),
    },
    listUsers: {
      description: "List LDAP users: LIST /auth/ldap/users.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listUsers",
        "verb": "LIST",
        "path": "auth/{mount}/users",
        "mount": "ldap",
      }),
    },
    readUsers: {
      description: "Read LDAP user: GET /auth/ldap/users/:username.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        ...common,
      }),
      execute: run({
        "name": "readUsers",
        "verb": "GET",
        "path": "auth/{mount}/users/{username}",
        "mount": "ldap",
      }),
    },
    writeUsers: {
      description:
        "Create/Update LDAP user: POST /auth/ldap/users/:username. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        policies: z.union([z.string(), z.array(z.string())]).optional()
          .describe("Comma-separated list of policies associated to the user."),
        groups: z.union([z.string(), z.array(z.string())]).optional().describe(
          "Comma-separated list of groups associated to the user.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeUsers",
        "verb": "POST",
        "path": "auth/{mount}/users/{username}",
        "mount": "ldap",
        "body": ["policies", "groups"],
        "open": [],
      }),
    },
    deleteUsers: {
      description: "Delete LDAP user: DELETE /auth/ldap/users/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        ...common,
      }),
      execute: run({
        "name": "deleteUsers",
        "verb": "DELETE",
        "path": "auth/{mount}/users/{username}",
        "mount": "ldap",
        "open": [],
      }),
    },
    login: {
      description: "Login with LDAP user: POST /auth/ldap/login/:username.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the ldap login method is mounted.",
        ),
        username: z.string().describe("The username of the LDAP user"),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The password for the LDAP user",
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
        "path": "auth/{mount}/login/{username}",
        "mount": "ldap",
        "body": ["password"],
        "hidden": ["password"],
        "anonymous": true,
      }),
    },
  },
};
