/**
 * `@mimor/openbao/rabbitmq` works on RabbitMQ credentials and the roles for them.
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

/** Behavior definition of `@mimor/openbao/rabbitmq`. */
export const behavior = {
  type: "@mimor/openbao/rabbitmq",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeConfigConnection: {
      description:
        "Configure connection: POST /rabbitmq/config/connection. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
          "Where the engine is mounted.",
        ),
        connection_uri: z.string().optional().describe(
          "Documented as required. Specifies the RabbitMQ connection URI.",
        ),
        password: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the RabbitMQ management administrator password.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: the name of a policy
        password_policy: z.string().optional().describe(
          "Specifies a password policy to use when creating dynamic credentials. Defaults to generating an alphanumeric password if not set.",
        ),
        username: z.string().optional().describe(
          "Documented as required. Specifies the RabbitMQ management administrator username.",
        ),
        username_template: z.string().optional().describe(
          "Template describing how dynamic usernames are generated.",
        ),
        verify_connection: z.boolean().optional().describe(
          "Specifies whether to verify connection URI, username, and password.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigConnection",
        "verb": "POST",
        "path": "{mount}/config/connection",
        "mount": "rabbitmq",
        "body": [
          "connection_uri",
          "password",
          "password_policy",
          "username",
          "username_template",
          "verify_connection",
        ],
        "open": [],
        "hidden": ["password"],
      }),
    },
    writeConfigLease: {
      description:
        "Configure lease: POST /rabbitmq/config/lease. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
          "Where the engine is mounted.",
        ),
        max_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the maximum ttl provided in seconds.",
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the lease ttl provided in seconds.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigLease",
        "verb": "POST",
        "path": "{mount}/config/lease",
        "mount": "rabbitmq",
        "body": ["max_ttl", "ttl"],
        "open": [],
      }),
    },
    listRoles: {
      description: "List role: LIST /rabbitmq/roles.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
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
        "mount": "rabbitmq",
        "query": ["after", "limit"],
      }),
    },
    writeRoles: {
      description:
        "Create role: POST /rabbitmq/roles/:name. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the role to create. This is specified as part of the URL.",
        ),
        tags: z.string().optional().describe(
          "Specifies a comma-separated RabbitMQ management tags.",
        ),
        vhost_topics: z.string().optional().describe(
          "Specifies a map of virtual hosts and exchanges to topic permissions. This option requires RabbitMQ 3.7.0 or later.",
        ),
        vhosts: z.string().optional().describe(
          "Specifies a map of virtual hosts to permissions.",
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
        "mount": "rabbitmq",
        "body": ["tags", "vhost_topics", "vhosts"],
        "open": [],
      }),
    },
    readRoles: {
      description: "Read role: GET /rabbitmq/roles/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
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
        "mount": "rabbitmq",
      }),
    },
    deleteRoles: {
      description: "Delete role: DELETE /rabbitmq/roles/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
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
        "mount": "rabbitmq",
        "open": [],
      }),
    },
    readCreds: {
      description: "Generate credentials: GET /rabbitmq/creds/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("rabbitmq").describe(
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
        "mount": "rabbitmq",
        "open": ["username"],
        "acts": true,
      }),
    },
  },
};
