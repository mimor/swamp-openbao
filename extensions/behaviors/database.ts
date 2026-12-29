/**
 * `@mimor/openbao/database` works on database credentials: connections, roles, and dynamic and static credentials.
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

/** Behavior definition of `@mimor/openbao/database`. */
export const behavior = {
  type: "@mimor/openbao/database",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfig: {
      description: "Configure connection: POST /database/config/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe("Name of this database connection"),
        allowed_roles: z.array(z.string()).optional().describe(
          'Comma separated string or array of the role names allowed to get creds from this database connection. If empty no roles are allowed. If "*" all roles are allowed.',
        ),
        // swamp-quality-ignore credentials-sensitive-field: the name of a policy
        password_policy: z.string().optional().describe(
          "Password policy to use when generating passwords.",
        ),
        plugin_name: z.string().optional().describe(
          "The name of a builtin or previously registered plugin known to OpenBao. This endpoint will create an instance of that plugin type.",
        ),
        plugin_version: z.string().optional().describe(
          "The version of the plugin to use.",
        ),
        root_rotation_statements: z.array(z.string()).optional().describe(
          "Specifies the database statements to be executed to rotate the root user's credentials. See the plugin's API page for more information on support and formatting for this parameter.",
        ),
        verify_connection: z.boolean().optional().describe(
          "If true, the connection details are verified by actually connecting to the database. Defaults to true.",
        ),
        hosts: z.string().optional().describe(
          "Specifies a set of comma-delineated Cassandra hosts to connect to.",
        ),
        port: z.number().int().optional().describe(
          "Specifies the default port to use if none is provided as part of the host URI. Defaults to Cassandra's default transport port, 9042.",
        ),
        username: z.string().optional().describe(
          "Specifies the username to use for superuser access.",
        ),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the password corresponding to the given username.",
        ),
        tls: z.boolean().optional().describe(
          "Specifies whether to use TLS when connecting to Cassandra.",
        ),
        insecure_tls: z.boolean().optional().describe(
          "Specifies whether to skip verification of the server certificate when using TLS.",
        ),
        pem_bundle: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies concatenated PEM blocks containing a certificate and private key; a certificate, private key, and issuing CA certificate; or just a CA certificate. Only one of pem_bundle or pem_json can be specified.",
        ),
        pem_json: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies JSON containing a certificate and private key; a certificate, private key, and issuing CA certificate; or just a CA certificate. The value in this field must be an encoded JSON object. For convenience format is the same as the output of the issue command from the pki secrets engine;",
        ),
        skip_verification: z.boolean().optional().describe(
          "Skip permissions checks when a connection to Cassandra is first created. These checks ensure that OpenBao is able to create roles, but can be resource intensive in clusters with many roles.",
        ),
        connect_timeout: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the timeout to use, both for connections and in general.",
        ),
        username_template: z.string().optional().describe(
          "Template describing how dynamic usernames are generated. <details> <summary><b>Default Username Template</b></summary> <details> <summary><b>Example Usernames:</b></summary> | Example | | | ------------- | ---------------------------------------------------- | | DisplayName | token | | RoleName | ...",
        ),
        connection_url: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Specifies the connection string used to connect to the database. Some plugins use url rather than connection_url. This allows for simple templating of the username and password of the root user.",
          ),
        host: z.string().optional().describe(
          "Specifies a Influxdb host to connect to.",
        ),
        max_open_connections: z.number().int().optional().describe(
          "Specifies the maximum number of open connections to the database.",
        ),
        tls_certificate_key: z.string().meta({ sensitive: true }).optional()
          .describe(
            "x509 certificate for connecting to the database. This must be a PEM encoded version of the private key and the certificate combined.",
          ),
        tls_ca: z.string().optional().describe(
          "x509 CA file for validating the certificate presented by the MySQL server. Must be PEM encoded.",
        ),
        tls_skip_verify: z.boolean().optional().describe(
          "When set to true, disables the server certificate verification. Setting this to true is not recommended for production.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: how the password is sent
        password_authentication: z.string().optional().describe(
          'When set to "scram-sha-256", passwords will be hashed by OpenBao and stored as-is by PostgreSQL. Using "scram-sha-256" requires a minimum version of PostgreSQL 10. Available options are "scram-sha-256" and "password". The default is "password".',
        ),
        options: z.object({
          tls_server_name: z.string().optional().describe(
            "Specifies the name to use as the SNI host when connecting to the Cassandra server via TLS.",
          ),
          protocol_version: z.number().int().optional().describe(
            "Specifies the CQL protocol version to use.",
          ),
          local_datacenter: z.string().optional().describe(
            "If set, enables host selection policy which will prioritize and use hosts which are in the local datacenter before hosts in all other datacenters (for example dc-01).",
          ),
          socket_keep_alive: z.string().optional().describe(
            "the keep-alive period for an active network connection. If zero, keep-alives are not enabled.",
          ),
          consistency: z.string().optional().describe(
            "Specifies the consistency option to use. See the gocql definition for valid options.",
          ),
          disable_escaping: z.boolean().optional().describe(
            "Determines whether special characters in the username and password fields will be escaped. Useful for alternate connection string formats like ADO. More information regarding this parameter can be found on the databases secrets engine docs. Defaults to false.",
          ),
          max_idle_connections: z.number().int().optional().describe(
            "Specifies the maximum number of idle connections to the database. A zero uses the value of max_open_connections and a negative value disables idle connections. If larger than max_open_connections it will be reduced to be equal.",
          ),
          max_connection_lifetime: z.string().optional().describe(
            "Specifies the maximum amount of time a connection may be reused. If &le; 0s connections are reused forever.",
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
        "path": "{mount}/config/{name}",
        "mount": "database",
        "body": [
          "allowed_roles",
          "password_policy",
          "plugin_name",
          "plugin_version",
          "root_rotation_statements",
          "verify_connection",
          "hosts",
          "port",
          "username",
          "password",
          "tls",
          "insecure_tls",
          "tls_server_name",
          "pem_bundle",
          "pem_json",
          "skip_verification",
          "protocol_version",
          "connect_timeout",
          "local_datacenter",
          "socket_keep_alive",
          "consistency",
          "username_template",
          "connection_url",
          "disable_escaping",
          "host",
          "max_open_connections",
          "max_idle_connections",
          "max_connection_lifetime",
          "tls_certificate_key",
          "tls_ca",
          "tls_skip_verify",
          "password_authentication",
        ],
        "grouped": "options",
        "open": [],
        "hidden": [
          "password",
          "pem_bundle",
          "pem_json",
          "connection_url",
          "tls_certificate_key",
        ],
      }),
    },
    readConfig: {
      description: "Read connection: GET /database/config/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the connection to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "{mount}/config/{name}",
        "mount": "database",
      }),
    },
    listConfig: {
      description: "List connections: LIST /database/config.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listConfig",
        "verb": "LIST",
        "path": "{mount}/config",
        "mount": "database",
      }),
    },
    deleteConfig: {
      description:
        "Delete connection: DELETE /database/config/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the connection to delete. This is specified as part of the URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfig",
        "verb": "DELETE",
        "path": "{mount}/config/{name}",
        "mount": "database",
        "open": [],
        "confirm": "name",
      }),
    },
    reset: {
      description: "Reset connection: POST /database/reset/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the connection to reset. This is specified as part of the URL.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "reset",
        "verb": "POST",
        "path": "{mount}/reset/{name}",
        "mount": "database",
        "body": [],
        "open": [],
      }),
    },
    rotateRoot: {
      description:
        "Rotate root credentials: POST /database/rotate-root/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the connection to rotate. This is specified as part of the URL.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateRoot",
        "verb": "POST",
        "path": "{mount}/rotate-root/{name}",
        "mount": "database",
        "body": [],
        "open": [],
        "confirm": "name",
      }),
    },
    writeRoles: {
      description: "Create role: POST /database/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create. This is specified as part of the URL.",
        ),
        creation_statements: z.array(z.string()).optional().describe(
          "Documented as required. Specifies the database statements executed to create and configure a user. See the plugin's API page for more information on support and formatting for this parameter.",
        ),
        credential_config: z.record(z.string(), z.unknown()).meta({
          sensitive: true,
        }).optional().describe(
          "The configuration for the given credential_type.",
        ),
        credential_type: z.string().optional().describe(
          "The type of credential to manage. Options include: 'password', 'rsa_private_key'. Defaults to 'password'.",
        ),
        db_name: z.string().optional().describe(
          "Documented as required. The name of the database connection to use for this role.",
        ),
        default_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the TTL for the leases associated with this role. Accepts time suffixed strings (1h) or an integer number of seconds. Defaults to system/engine default TTL time.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum TTL for the leases associated with this role. Accepts time suffixed strings (1h) or an integer number of seconds. Defaults to sys/mounts's default TTL time;",
        ),
        renew_statements: z.array(z.string()).optional().describe(
          "Specifies the database statements to be executed to renew a user. Not every plugin type will support this functionality. See the plugin's API page for more information on support and formatting for this parameter. @include 'db-secrets-credential-types.mdx'",
        ),
        revocation_statements: z.array(z.string()).optional().describe(
          "Specifies the database statements to be executed to revoke a user. See the plugin's API page for more information on support and formatting for this parameter.",
        ),
        rollback_statements: z.array(z.string()).optional().describe(
          "Specifies the database statements to be executed to rollback a create operation in the event of an error. Not every plugin type will support this functionality. See the plugin's API page for more information on support and formatting for this parameter.",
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
        "mount": "database",
        "body": [
          "creation_statements",
          "credential_config",
          "credential_type",
          "db_name",
          "default_ttl",
          "max_ttl",
          "renew_statements",
          "revocation_statements",
          "rollback_statements",
        ],
        "open": [],
        "hidden": ["credential_config"],
      }),
    },
    readRoles: {
      description: "Read role: GET /database/roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRoles",
        "verb": "GET",
        "path": "{mount}/roles/{name}",
        "mount": "database",
      }),
    },
    listRoles: {
      description: "List roles: LIST /database/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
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
        "mount": "database",
        "query": ["after", "limit"],
      }),
    },
    deleteRoles: {
      description: "Delete role: DELETE /database/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to delete. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRoles",
        "verb": "DELETE",
        "path": "{mount}/roles/{name}",
        "mount": "database",
        "open": [],
      }),
    },
    readCreds: {
      description: "Generate credentials: GET /database/creds/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create credentials against. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCreds",
        "verb": "GET",
        "path": "{mount}/creds/{name}",
        "mount": "database",
        "open": [
          "username",
          "ttl",
          "last_vault_rotation",
          "rotation_period",
          "rotation_schedule",
        ],
        "acts": true,
      }),
    },
    writeStaticRoles: {
      description:
        "Create static role: POST /database/static-roles/:name. Making the role changes the password of its account at once.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create. This is specified as part of the URL.",
        ),
        credential_config: z.record(z.string(), z.unknown()).meta({
          sensitive: true,
        }).optional().describe(
          "The configuration for the given credential_type.",
        ),
        credential_type: z.string().optional().describe(
          "The type of credential to manage. Options include: 'password', 'rsa_private_key'. Defaults to 'password'.",
        ),
        db_name: z.string().optional().describe(
          "Documented as required. The name of the database connection to use for this role.",
        ),
        rotation_period: z.union([z.string(), z.number()]).optional().describe(
          "Documented as required. Specifies the amount of time OpenBao should wait before rotating the password. The minimum is 5 seconds.",
        ),
        rotation_statements: z.array(z.string()).optional().describe(
          "Specifies the database statements to be executed to rotate the password for the configured database user. Not every plugin type will support this functionality. See the plugin's API page for more information on support and formatting for this parameter. @include 'db-secrets-credential-types.mdx'",
        ),
        username: z.string().optional().describe(
          "Documented as required. Specifies the database username that this OpenBao role corresponds to.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeStaticRoles",
        "verb": "POST",
        "path": "{mount}/static-roles/{name}",
        "mount": "database",
        "body": [
          "credential_config",
          "credential_type",
          "db_name",
          "rotation_period",
          "rotation_statements",
          "username",
        ],
        "open": [],
        "hidden": ["credential_config"],
      }),
    },
    readStaticRoles: {
      description: "Read static role: GET /database/static-roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the static role to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readStaticRoles",
        "verb": "GET",
        "path": "{mount}/static-roles/{name}",
        "mount": "database",
      }),
    },
    listStaticRoles: {
      description: "List static roles: LIST /database/static-roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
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
        "name": "listStaticRoles",
        "verb": "LIST",
        "path": "{mount}/static-roles",
        "mount": "database",
        "query": ["after", "limit"],
      }),
    },
    deleteStaticRoles: {
      description:
        "Delete static role: DELETE /database/static-roles/:name. Only OpenBao knows the password of its account, and this deletes it: read it first if you still need it.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the static role to delete. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteStaticRoles",
        "verb": "DELETE",
        "path": "{mount}/static-roles/{name}",
        "mount": "database",
        "open": [],
      }),
    },
    readStaticCreds: {
      description: "Get static credentials: GET /database/static-creds/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the static role to get credentials for. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readStaticCreds",
        "verb": "GET",
        "path": "{mount}/static-creds/{name}",
        "mount": "database",
        "open": [
          "username",
          "ttl",
          "last_vault_rotation",
          "rotation_period",
          "rotation_schedule",
        ],
        "acts": true,
      }),
    },
    rotateRole: {
      description:
        "Rotate static role credentials: POST /database/rotate-role/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("database").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the Static Role to trigger the password rotation for. The name is specified as part of the URL.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rotateRole",
        "verb": "POST",
        "path": "{mount}/rotate-role/{name}",
        "mount": "database",
        "body": [],
        "open": [],
      }),
    },
  },
};
