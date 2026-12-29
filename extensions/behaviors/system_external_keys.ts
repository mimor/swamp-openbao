/**
 * `@mimor/openbao/system/external-keys` works on keys that another system holds, and who may use them.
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

/** Behavior definition of `@mimor/openbao/system/external-keys`. */
export const behavior = {
  type: "@mimor/openbao/system/external-keys",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    listConfigs: {
      description: "List configs: LIST /sys/external-keys/configs.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listConfigs",
        "verb": "LIST",
        "path": "sys/external-keys/configs",
      }),
    },
    writeConfigs: {
      description:
        "Create/Update/Patch config: POST /sys/external-keys/configs/:name. Replaces the whole of it: what is left out goes back to its default. See patchConfigs.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the config. This is specified as part of the request URL.",
        ),
        plugin: z.string().optional().describe(
          'Documented as required. Specifies the name of the KMS plugin to use, e.g., "transit" or "pkcs11". This corresponds to the name the plugin is declared under within the server configuration, or some constant identifier if the plugin is built-in.',
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigs",
        "verb": "POST",
        "path": "sys/external-keys/configs/{name}",
        "body": ["plugin", "verify"],
        "open": ["plugin"],
      }),
    },
    putConfigs: {
      description:
        "Create/Update/Patch config: PUT /sys/external-keys/configs/:name. Replaces the whole of it: what is left out goes back to its default. See patchConfigs.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the config. This is specified as part of the request URL.",
        ),
        plugin: z.string().optional().describe(
          'Documented as required. Specifies the name of the KMS plugin to use, e.g., "transit" or "pkcs11". This corresponds to the name the plugin is declared under within the server configuration, or some constant identifier if the plugin is built-in.',
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "putConfigs",
        "verb": "PUT",
        "path": "sys/external-keys/configs/{name}",
        "body": ["plugin", "verify"],
        "open": ["plugin"],
      }),
    },
    patchConfigs: {
      description:
        "Create/Update/Patch config: PATCH /sys/external-keys/configs/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Specifies the name of the config. This is specified as part of the request URL.",
        ),
        plugin: z.string().optional().describe(
          'Documented as required. Specifies the name of the KMS plugin to use, e.g., "transit" or "pkcs11". This corresponds to the name the plugin is declared under within the server configuration, or some constant identifier if the plugin is built-in.',
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchConfigs",
        "verb": "PATCH",
        "path": "sys/external-keys/configs/{name}",
        "body": ["plugin", "verify"],
        "open": ["plugin"],
      }),
    },
    readConfigs: {
      description: "Read config: GET /sys/external-keys/configs/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        ...common,
      }),
      execute: run({
        "name": "readConfigs",
        "verb": "GET",
        "path": "sys/external-keys/configs/{name}",
        "open": ["plugin"],
      }),
    },
    deleteConfigs: {
      description:
        "Delete config: DELETE /sys/external-keys/configs/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigs",
        "verb": "DELETE",
        "path": "sys/external-keys/configs/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    listConfigsKeys: {
      description:
        "List keys: LIST /sys/external-keys/configs/:config_name/keys.",
      kind: "list" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        ...common,
      }),
      execute: run({
        "name": "listConfigsKeys",
        "verb": "LIST",
        "path": "sys/external-keys/configs/{config_name}/keys",
      }),
    },
    writeConfigsKeys: {
      description:
        "Create/Update/Patch key: POST /sys/external-keys/configs/:config_name/keys/:key_name. Replaces the whole of it: what is left out goes back to its default. See patchConfigsKeys.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe(
          "Specifies the name of the containing config. This is specified as part of the request URL.",
        ),
        key_name: z.string().describe(
          "Specifies the name of the key. This is specified as part of the request URL.",
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigsKeys",
        "verb": "POST",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "body": ["verify"],
        "open": [],
      }),
    },
    putConfigsKeys: {
      description:
        "Create/Update/Patch key: PUT /sys/external-keys/configs/:config_name/keys/:key_name. Replaces the whole of it: what is left out goes back to its default. See patchConfigsKeys.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe(
          "Specifies the name of the containing config. This is specified as part of the request URL.",
        ),
        key_name: z.string().describe(
          "Specifies the name of the key. This is specified as part of the request URL.",
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "putConfigsKeys",
        "verb": "PUT",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "body": ["verify"],
        "open": [],
      }),
    },
    patchConfigsKeys: {
      description:
        "Create/Update/Patch key: PATCH /sys/external-keys/configs/:config_name/keys/:key_name.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe(
          "Specifies the name of the containing config. This is specified as part of the request URL.",
        ),
        key_name: z.string().describe(
          "Specifies the name of the key. This is specified as part of the request URL.",
        ),
        verify: z.boolean().optional().describe(
          "Verify that the configured plugin is available and validate the given parameters against it before writing the update. The exact checks performed depend on the plugin. This parameter is not persisted and applies on a per-request basis.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchConfigsKeys",
        "verb": "PATCH",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "body": ["verify"],
        "open": [],
      }),
    },
    readConfigsKeys: {
      description:
        "Read key: GET /sys/external-keys/configs/:config_name/keys/:key_name.",
      kind: "read" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        ...common,
      }),
      execute: run({
        "name": "readConfigsKeys",
        "verb": "GET",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
      }),
    },
    deleteConfigsKeys: {
      description:
        "Delete key: DELETE /sys/external-keys/configs/:config_name/keys/:key_name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat key_name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigsKeys",
        "verb": "DELETE",
        "path": "sys/external-keys/configs/{config_name}/keys/{key_name}",
        "open": [],
        "confirm": "key_name",
      }),
    },
    listConfigsKeysGrants: {
      description:
        "List grants: LIST /sys/external-keys/configs/:config_name/keys/:key_name/grants.",
      kind: "list" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        ...common,
      }),
      execute: run({
        "name": "listConfigsKeysGrants",
        "verb": "LIST",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants",
      }),
    },
    writeConfigsKeysGrants: {
      description:
        "Create grant: POST /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        "mount-path": z.string().describe("The mount path."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigsKeysGrants",
        "verb": "POST",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants/{mount-path...}",
        "body": [],
        "open": [],
      }),
    },
    putConfigsKeysGrants: {
      description:
        "Create grant: PUT /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        "mount-path": z.string().describe("The mount path."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "putConfigsKeysGrants",
        "verb": "PUT",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants/{mount-path...}",
        "body": [],
        "open": [],
      }),
    },
    deleteConfigsKeysGrants: {
      description:
        "Delete grant: DELETE /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path.",
      kind: "action" as const,
      arguments: z.object({
        config_name: z.string().describe("The config name."),
        key_name: z.string().describe("The key name."),
        "mount-path": z.string().describe("The mount path."),
        ...common,
      }),
      execute: run({
        "name": "deleteConfigsKeysGrants",
        "verb": "DELETE",
        "path":
          "sys/external-keys/configs/{config_name}/keys/{key_name}/grants/{mount-path...}",
        "open": [],
      }),
    },
  },
};
