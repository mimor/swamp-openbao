/**
 * `@mimor/openbao/ldap` works on LDAP credentials: dynamic and static roles, and a library of service accounts.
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

/** Behavior definition of `@mimor/openbao/ldap`. */
export const behavior = {
  type: "@mimor/openbao/ldap",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
      description: "Configuration management: POST /ldap/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        binddn: z.string().optional().describe(
          "Documented as required. Distinguished name (DN) of object to bind for managing user entries. For example, cn=openbao,ou=Users,dc=openbao,dc=com.",
        ),
        bindpass: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Password to use along with binddn for managing user entries.",
        ),
        url: z.string().optional().describe(
          "The LDAP server to connect to. Examples: ldaps://ldap.myorg.com, ldaps://ldap.myorg.com:636. This can also be a comma-delineated list of URLs, e.g. ldaps://ldap.myorg.com, ldaps://ldap.myorg.com:636, in which case the servers will be tried in-order if there are errors during the connection process..",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the name of a policy
        password_policy: z.string().optional().describe(
          "The name of the password policy to use to generate passwords. Note that this accepts the name of the policy, not the policy itself.",
        ),
        schema: z.string().optional().describe(
          '<a name="schema"></a> - The LDAP schema to use when storing entry passwords. Valid schemas include openldap, ad, and racf.',
        ),
        userdn: z.string().optional().describe(
          '<a name="userdn"></a> - The base DN under which to perform user search in library set management and static roles. For example, ou=Users,dc=openbao,dc=com.',
        ),
        userattr: z.string().optional().describe(
          '<a name="userattr"></a> – The attribute field name used to perform user search in library set management and static roles. Defaults to cn for the openldap schema, userPrincipalName for the ad schema, and racfid for the racf schema.',
        ),
        upndomain: z.string().optional().describe(
          "The domain (userPrincipalDomain) used to construct a UPN string for authentication. The constructed UPN will appear as [binddn]@[upndomain]. For example, if upndomain=example.com and binddn=admin, the UPN string admin@example.com will be used to log in to Active Directory.",
        ),
        connection_timeout: z.union([z.string(), z.number()]).optional()
          .describe(
            "Timeout, in seconds, when attempting to connect to the LDAP server before trying the next URL in the configuration.",
          ),
        request_timeout: z.union([z.string(), z.number()]).optional().describe(
          "Timeout, in seconds, for the connection when making requests against the server before returning back an error.",
        ),
        starttls: z.boolean().optional().describe(
          "If true, issues a StartTLS command after establishing an unencrypted connection.",
        ),
        insecure_tls: z.boolean().optional().describe(
          "If true, skips LDAP server SSL certificate verification - insecure, use with caution!",
        ),
        certificate: z.string().optional().describe(
          "CA certificate to use when verifying LDAP server certificate, must be x509 PEM encoded.",
        ),
        client_tls_cert: z.string().optional().describe(
          "Client certificate to provide to the LDAP server, must be x509 PEM encoded.",
        ),
        client_tls_key: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Client key to provide to the LDAP server, must be x509 PEM encoded. Deprecated Parameters:",
          ),
        length: z.number().int().optional().describe(
          "The length of generated password strings. Note: some schemas may require shorter password lengths (such as racf). Mutually exclusive with password_policy Note about password generation: length and password_policy cannot both be set in the configuration.",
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
        "path": "{mount}/config",
        "mount": "ldap",
        "body": [
          "binddn",
          "bindpass",
          "url",
          "password_policy",
          "schema",
          "userdn",
          "userattr",
          "upndomain",
          "connection_timeout",
          "request_timeout",
          "starttls",
          "insecure_tls",
          "certificate",
          "client_tls_cert",
          "client_tls_key",
          "length",
        ],
        "hidden": ["bindpass", "client_tls_key"],
      }),
    },
    readConfig: {
      description: "Configuration management: GET /ldap/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "{mount}/config",
        "mount": "ldap",
      }),
    },
    deleteConfig: {
      description:
        "Configuration management: DELETE /ldap/config. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat mount.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfig",
        "verb": "DELETE",
        "path": "{mount}/config",
        "mount": "ldap",
        "confirm": "mount",
      }),
    },
    rotateRoot: {
      description:
        "Rotate root password: POST /ldap/rotate-root. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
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
        "name": "rotateRoot",
        "verb": "POST",
        "path": "{mount}/rotate-root",
        "mount": "ldap",
        "body": [],
        "open": [],
        "confirm": "mount",
      }),
    },
    listStaticRole: {
      description: "Static roles: GET /ldap/static-role.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listStaticRole",
        "verb": "GET",
        "path": "{mount}/static-role",
        "mount": "ldap",
        "always": { "list": "true" },
      }),
    },
    readStaticRole: {
      description: "Static roles: GET /ldap/static-role/:role_name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        ...common,
      }),
      execute: run({
        "name": "readStaticRole",
        "verb": "GET",
        "path": "{mount}/static-role/{role_name}",
        "mount": "ldap",
      }),
    },
    writeStaticRole: {
      description:
        "Static roles: POST /ldap/static-role/:role_name. Making the role changes the password of its account at once.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        username: z.string().optional().describe(
          "Documented as required. The username of the existing LDAP entry to manage password rotation for. LDAP search for the username will be rooted at the userdn configuration value. The attribute to use when searching for the user can be configured with the userattr configuration value.",
        ),
        dn: z.string().optional().describe(
          "Distinguished name (DN) of the existing LDAP entry to manage password rotation for. If given, it will take precedence over username for the LDAP search performed during password rotation. Cannot be modified after creation.<br /> Example: cn=bob,ou=Users,dc=openbao,dc=com",
        ),
        rotation_period: z.union([z.string(), z.number()]).optional().describe(
          'Documented as required. How often OpenBao should rotate the password of the user entry. Accepts duration format strings. The minimum rotation period is 5 seconds.<br /> Example: "3600", "5s", "1h"',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeStaticRole",
        "verb": "POST",
        "path": "{mount}/static-role/{role_name}",
        "mount": "ldap",
        "body": ["username", "dn", "rotation_period"],
        "open": [],
      }),
    },
    deleteStaticRole: {
      description:
        "Static roles: DELETE /ldap/static-role/:role_name. Only OpenBao knows the password of its account, and this deletes it: read it first if you still need it.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        ...common,
      }),
      execute: run({
        "name": "deleteStaticRole",
        "verb": "DELETE",
        "path": "{mount}/static-role/{role_name}",
        "mount": "ldap",
        "open": [],
      }),
    },
    readStaticCred: {
      description: "Static role passwords: GET /ldap/static-cred/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        ...common,
      }),
      execute: run({
        "name": "readStaticCred",
        "verb": "GET",
        "path": "{mount}/static-cred/{role_name}",
        "mount": "ldap",
        "open": [
          "username",
          "dn",
          "distinguished_names",
          "ttl",
          "last_vault_rotation",
          "rotation_period",
        ],
        "acts": true,
      }),
    },
    rotateRole: {
      description:
        "Manually rotate static role password: POST /ldap/rotate-role/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rotateRole",
        "verb": "POST",
        "path": "{mount}/rotate-role/{role_name}",
        "mount": "ldap",
        "body": [],
        "open": [],
      }),
    },
    writeRole: {
      description:
        "Create/Delete dynamic role configuration: POST /ldap/role/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The name of the dynamic role."),
        creation_ldif: z.string().optional().describe(
          "Documented as required. A templatized LDIF string used to create a user account. This may contain multiple LDIF entries. The creation_ldif can also be used to add the user account to an _existing_ group. All LDIF entries are performed in order.",
        ),
        deletion_ldif: z.string().optional().describe(
          "Documented as required. A templatized LDIF string used to delete the user account once its TTL has expired. This may contain multiple LDIF entries. All LDIF entries are performed in order.",
        ),
        rollback_ldif: z.string().optional().describe(
          "A templatized LDIF string used to attempt to rollback any changes in the event that execution of the creation_ldif results in an error. This may contain multiple LDIF entries. All LDIF entries are performed in order.",
        ),
        username_template: z.string().optional().describe(
          "A template used to generate a dynamic username. This will be used to fill in the .Username field within the creation_ldif string.",
        ),
        default_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the TTL for the leases associated with this role. Accepts duration format strings. Defaults to system/engine default TTL time.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum TTL for the leases associated with this role. Accepts duration format strings. Defaults to system/mount default TTL time; this value is allowed to be less than the mount max TTL (or, if not set, the system max TTL), but it is not allowed to be longer.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRole",
        "verb": "POST",
        "path": "{mount}/role/{role_name}",
        "mount": "ldap",
        "body": [
          "creation_ldif",
          "deletion_ldif",
          "rollback_ldif",
          "username_template",
          "default_ttl",
          "max_ttl",
        ],
        "open": [],
      }),
    },
    deleteRole: {
      description:
        "Create/Delete dynamic role configuration: DELETE /ldap/role/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The name of the dynamic role."),
        ...common,
      }),
      execute: run({
        "name": "deleteRole",
        "verb": "DELETE",
        "path": "{mount}/role/{role_name}",
        "mount": "ldap",
        "open": [],
      }),
    },
    readRole: {
      description:
        "Read dynamic role configuration: GET /ldap/role/:role_name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        ...common,
      }),
      execute: run({
        "name": "readRole",
        "verb": "GET",
        "path": "{mount}/role/{role_name}",
        "mount": "ldap",
      }),
    },
    readCreds: {
      description: "Dynamic role passwords: GET /ldap/creds/:role_name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        role_name: z.string().describe("The role name."),
        ...common,
      }),
      execute: run({
        "name": "readCreds",
        "verb": "GET",
        "path": "{mount}/creds/{role_name}",
        "mount": "ldap",
        "open": [
          "username",
          "dn",
          "distinguished_names",
          "ttl",
          "last_vault_rotation",
          "rotation_period",
        ],
        "acts": true,
      }),
    },
    listLibrary: {
      description: "Library set management: LIST /ldap/library.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listLibrary",
        "verb": "LIST",
        "path": "{mount}/library",
        "mount": "ldap",
      }),
    },
    writeLibrary: {
      description:
        "Library set management: POST /ldap/library/:set_name. Every account that is new to the set gets another password at once.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        service_account_names: z.union([z.string(), z.array(z.string())])
          .optional().describe(
            "Documented as required. The names of all the service accounts that can be checked out from this set. These service accounts must only be used by OpenBao, and may only be in one set. These service accounts must already exist in the LDAP directory.",
          ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum amount of time a single check-out lasts before OpenBao automatically checks it back in. Defaults to 24 hours. Setting it to zero reflects an unlimited lending period. Uses duration format strings.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum amount of time a check-out last with renewal before OpenBao automatically checks it back in. Defaults to 24 hours. Setting it to zero reflects an unlimited lending period. Uses duration format strings.",
        ),
        disable_check_in_enforcement: z.boolean().optional().describe(
          "Disable enforcing that service accounts must be checked in by the entity or client token that checked them out. Defaults to false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLibrary",
        "verb": "POST",
        "path": "{mount}/library/{set_name}",
        "mount": "ldap",
        "body": [
          "service_account_names",
          "ttl",
          "max_ttl",
          "disable_check_in_enforcement",
        ],
        "open": [],
      }),
    },
    readLibrary: {
      description: "Library set management: GET /ldap/library/:set_name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        ...common,
      }),
      execute: run({
        "name": "readLibrary",
        "verb": "GET",
        "path": "{mount}/library/{set_name}",
        "mount": "ldap",
      }),
    },
    deleteLibrary: {
      description:
        "Library set management: DELETE /ldap/library/:set_name. Only OpenBao knows the passwords of its accounts, and this deletes them.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        ...common,
      }),
      execute: run({
        "name": "deleteLibrary",
        "verb": "DELETE",
        "path": "{mount}/library/{set_name}",
        "mount": "ldap",
        "open": [],
      }),
    },
    readLibraryStatus: {
      description:
        "Library set status check: GET /ldap/library/:set_name/status.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        ...common,
      }),
      execute: run({
        "name": "readLibraryStatus",
        "verb": "GET",
        "path": "{mount}/library/{set_name}/status",
        "mount": "ldap",
      }),
    },
    libraryCheckOut: {
      description:
        "Check-Out management: POST /ldap/library/:set_name/check-out.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "The maximum amount of time a check-out lasts before OpenBao automatically checks it back in. Setting it to zero reflects an unlimited lending period. Defaults to the set's ttl. If the requested ttl is higher than the set's, the set's will be used. Uses duration format strings.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "libraryCheckOut",
        "verb": "POST",
        "path": "{mount}/library/{set_name}/check-out",
        "mount": "ldap",
        "body": ["ttl"],
        "open": ["service_account_name"],
        "once": true,
      }),
    },
    libraryCheckIn: {
      description:
        "Check-In management: POST /ldap/library/:set_name/check-in.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        service_account_names: z.union([z.string(), z.array(z.string())])
          .optional().describe(
            "The names of all the service accounts to be checked in. May be omitted if only one is checked out.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "libraryCheckIn",
        "verb": "POST",
        "path": "{mount}/library/{set_name}/check-in",
        "mount": "ldap",
        "body": ["service_account_names"],
        "open": [],
      }),
    },
    libraryManageCheckIn: {
      description:
        "Check-In management: POST /ldap/library/manage/:set_name/check-in.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("ldap").describe(
          "Where the engine is mounted.",
        ),
        set_name: z.string().describe("The set name."),
        service_account_names: z.union([z.string(), z.array(z.string())])
          .optional().describe(
            "The names of all the service accounts to be checked in. May be omitted if only one is checked out.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "libraryManageCheckIn",
        "verb": "POST",
        "path": "{mount}/library/manage/{set_name}/check-in",
        "mount": "ldap",
        "body": ["service_account_names"],
        "open": [],
      }),
    },
  },
};
