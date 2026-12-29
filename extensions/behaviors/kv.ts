/**
 * `@mimor/openbao/kv` works on key-value stores of version 1 and 2.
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

/** Behavior definition of `@mimor/openbao/kv`. */
export const behavior = {
  type: "@mimor/openbao/kv",
  version: "2026.12.28.8",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    readV1: {
      description: "Read secret: GET /secret/:path.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readV1",
        "verb": "GET",
        "path": "{mount}/{path...}",
        "mount": "secret",
        "open": [],
      }),
    },
    listV1: {
      description: "List secrets: LIST /secret/:path.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listV1",
        "verb": "LIST",
        "path": "{mount}/{path...}?",
        "mount": "secret",
      }),
    },
    scanV1: {
      description: "List secrets: SCAN /secret/:path.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
        ),
        ...common,
      }),
      execute: run({
        "name": "scanV1",
        "verb": "SCAN",
        "path": "{mount}/{path...}?",
        "mount": "secret",
      }),
    },
    writeV1: {
      description:
        "Create/Update secret: POST /secret/:path. For a store of version 1: on one of version 2 the path reaches its own operations, such as destroy, without their confirm.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secrets to create/update. This is specified as part of the URL.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The secret: its fields and their values."),
        ...common,
      }),
      execute: run({
        "name": "writeV1",
        "verb": "POST",
        "path": "{mount}/{path...}",
        "mount": "secret",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
      }),
    },
    deleteV1: {
      description: "Delete secret: DELETE /secret/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to delete. This is specified as part of the URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteV1",
        "verb": "DELETE",
        "path": "{mount}/{path...}",
        "mount": "secret",
        "open": [],
        "confirm": "path",
      }),
    },
    writeConfig: {
      description: "Configure the KV engine: POST /:secret-mount-path/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        cas_required: z.boolean().optional().describe(
          "If true all keys will require the cas parameter to be set on all write requests.",
        ),
        delete_version_after: z.union([z.string(), z.number()]).optional()
          .describe(
            "If set, specifies the length of time before a version is deleted. Accepts duration format strings.",
          ),
        max_versions: z.number().int().optional().describe(
          "The number of versions to keep per key. This value applies to all keys, but a key's metadata setting can overwrite this value. Once a key has more than the configured allowed versions, the oldest version will be permanently deleted.",
        ),
        metadata_cas_required: z.boolean().optional().describe(
          "If true, the backend will require the metadata_cas parameter to be set for each metadata update",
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
        "mount": "secret",
        "body": [
          "cas_required",
          "delete_version_after",
          "max_versions",
          "metadata_cas_required",
        ],
        "open": [],
      }),
    },
    readConfig: {
      description:
        "Read KV engine configuration: GET /:secret-mount-path/config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "{mount}/config",
        "mount": "secret",
      }),
    },
    readData: {
      description: "Read secret version: GET /:secret-mount-path/data/:path.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to read. This is specified as part of the URL.",
        ),
        version: z.number().int().optional().describe(
          "Specifies the version to return. If not set the latest version is returned.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readData",
        "verb": "GET",
        "path": "{mount}/data/{path...}",
        "mount": "secret",
        "query": ["version"],
        "open": ["metadata"],
        "unfold": "data",
      }),
    },
    writeData: {
      description: "Create/Update secret: POST /:secret-mount-path/data/:path.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to update. This is specified as part of the URL.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Documented as required. The contents of the data map will be stored and returned on read.",
          ),
        options: z.record(z.string(), z.unknown()).optional().describe(
          "An object that holds option settings. Its fields: cas (This flag is required if cas_required is set to true on either the secret or the engine's config. If not set the write will be allowed. In order for a write to be successful, cas must be set to the current version of the secret).",
        ),
        version: z.number().int().optional().describe(
          "If provided during a read, the value at the version number will be returned",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeData",
        "verb": "POST",
        "path": "{mount}/data/{path...}",
        "mount": "secret",
        "body": ["data", "options", "version"],
        "hidden": ["data"],
      }),
    },
    patchData: {
      description: "Patch secret: PATCH /:secret-mount-path/data/:path.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to patch. This is specified as part of the URL.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Documented as required. The contents of the data map will be applied as a partial update to the existing entry via a JSON merge patch to the existing entry.",
          ),
        options: z.record(z.string(), z.unknown()).optional().describe(
          "An object that holds option settings. Its fields: cas (This flag is required if cas_required is set to true on either the secret or the engine's config. In order for a write to be successful, cas must be set to the current version of the secret. A patch operation must be attempted on an existing key, thus the provided cas value must be greater than 0).",
        ),
        version: z.number().int().optional().describe(
          "If provided during a read, the value at the version number will be returned",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchData",
        "verb": "PATCH",
        "path": "{mount}/data/{path...}",
        "mount": "secret",
        "body": ["data", "options", "version"],
        "hidden": ["data"],
      }),
    },
    readSubkeys: {
      description:
        "Read secret subkeys: GET /:secret-mount-path/subkeys/:path.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to read. This is specified as part of the URL.",
        ),
        version: z.number().int().optional().describe(
          "Specifies the version to return. If not set the latest version is returned.",
        ),
        depth: z.number().int().optional().describe(
          "Specifies the deepest nesting level to provide in the output. The default value 0 will not impose any limit. If non-zero, keys that reside at the specified depth value will be artificially treated as leaves and will thus be null even if further underlying subkeys exist.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readSubkeys",
        "verb": "GET",
        "path": "{mount}/subkeys/{path...}",
        "mount": "secret",
        "query": ["version", "depth"],
      }),
    },
    deleteData: {
      description:
        "Delete latest version of secret: DELETE /:secret-mount-path/data/:path.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to delete. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteData",
        "verb": "DELETE",
        "path": "{mount}/data/{path...}",
        "mount": "secret",
        "open": [],
      }),
    },
    delete: {
      description:
        "Delete secret versions: POST /:secret-mount-path/delete/:path. OpenBao answers the same when there is nothing of that name: read it afterwards to be sure.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to delete. This is specified as part of the URL.",
        ),
        versions: z.array(z.number()).optional().describe(
          "Documented as required. The versions to be deleted. The versioned data will not be deleted, but it will no longer be returned in normal get requests.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "delete",
        "verb": "POST",
        "path": "{mount}/delete/{path...}",
        "mount": "secret",
        "body": ["versions"],
        "open": [],
      }),
    },
    undelete: {
      description:
        "Undelete secret versions: POST /:secret-mount-path/undelete/:path. OpenBao answers the same when there is nothing of that name: read it afterwards to be sure.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to undelete. This is specified as part of the URL.",
        ),
        versions: z.array(z.number()).optional().describe(
          "Documented as required. The versions to undelete. The versions will be restored and their data will be returned on normal get requests.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "undelete",
        "verb": "POST",
        "path": "{mount}/undelete/{path...}",
        "mount": "secret",
        "body": ["versions"],
        "open": [],
      }),
    },
    destroy: {
      description:
        "Destroy secret versions: PUT /:secret-mount-path/destroy/:path. Cannot be undone. OpenBao answers the same when there is nothing of that name: read it afterwards to be sure.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to destroy. This is specified as part of the URL.",
        ),
        versions: z.array(z.number()).optional().describe(
          "Documented as required. The versions to destroy. Their data will be permanently deleted.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "destroy",
        "verb": "PUT",
        "path": "{mount}/destroy/{path...}",
        "mount": "secret",
        "body": ["versions"],
        "open": [],
        "confirm": "path",
      }),
    },
    listMetadata: {
      description: "List secrets: LIST /:secret-mount-path/metadata/:path.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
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
        "name": "listMetadata",
        "verb": "LIST",
        "path": "{mount}/metadata/{path...}?",
        "mount": "secret",
        "query": ["after", "limit"],
      }),
    },
    scanMetadata: {
      description: "List secrets: SCAN /:secret-mount-path/metadata/:path.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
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
        "name": "scanMetadata",
        "verb": "SCAN",
        "path": "{mount}/metadata/{path...}?",
        "mount": "secret",
        "query": ["after", "limit"],
      }),
    },
    listDetailedMetadata: {
      description:
        "List secrets: LIST /:secret-mount-path/detailed-metadata/:path.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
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
        "name": "listDetailedMetadata",
        "verb": "LIST",
        "path": "{mount}/detailed-metadata/{path...}?",
        "mount": "secret",
        "query": ["after", "limit"],
      }),
    },
    scanDetailedMetadata: {
      description:
        "List secrets: SCAN /:secret-mount-path/detailed-metadata/:path.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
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
        "name": "scanDetailedMetadata",
        "verb": "SCAN",
        "path": "{mount}/detailed-metadata/{path...}?",
        "mount": "secret",
        "query": ["after", "limit"],
      }),
    },
    readMetadata: {
      description:
        "Read secret metadata: GET /:secret-mount-path/metadata/:path.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readMetadata",
        "verb": "GET",
        "path": "{mount}/metadata/{path...}",
        "mount": "secret",
      }),
    },
    writeMetadata: {
      description:
        "Create/Update metadata: POST /:secret-mount-path/metadata/:path.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to update. This is specified as part of the URL.",
        ),
        cas_required: z.boolean().optional().describe(
          "If true, the key will require the cas parameter to be set on all write requests. If false, the backend’s configuration will be used.",
        ),
        custom_metadata: z.record(z.string(), z.unknown()).optional().describe(
          "A map of arbitrary string to string valued user-provided metadata meant to describe the secret.",
        ),
        delete_version_after: z.union([z.string(), z.number()]).optional()
          .describe(
            "Set the delete_version_after value to a duration to specify the deletion_time for all new versions written to this key. If not set, the backend's delete_version_after will be used. If the value is greater than the backend's delete_version_after, the backend's delete_version_after will be used.",
          ),
        max_versions: z.number().int().optional().describe(
          "The number of versions to keep per key. If not set, the backend’s configured max version is used. Once a key has more than the configured allowed versions, the oldest version will be permanently deleted.",
        ),
        metadata_cas: z.number().int().optional().describe(
          "Check-and-set parameter for metadata updates. Must match the current metadata version for the update to succeed. Set to 0 for initial metadata creation.",
        ),
        metadata_cas_required: z.boolean().optional().describe(
          "If true the key will require the cas parameter to be set on all metadata update requests. If false, the backend's configuration will be used.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMetadata",
        "verb": "POST",
        "path": "{mount}/metadata/{path...}",
        "mount": "secret",
        "body": [
          "cas_required",
          "custom_metadata",
          "delete_version_after",
          "max_versions",
          "metadata_cas",
          "metadata_cas_required",
        ],
        "open": [],
      }),
    },
    patchMetadata: {
      description: "Patch metadata: PATCH /:secret-mount-path/metadata/:path.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to patch. This is specified as part of the URL.",
        ),
        cas_required: z.boolean().optional().describe(
          "If true, the key will require the cas parameter to be set on all write requests. If false, the backend’s configuration will be used.",
        ),
        custom_metadata: z.record(z.string(), z.unknown()).optional().describe(
          "A map of arbitrary string to string valued user-provided metadata meant to describe the secret.",
        ),
        delete_version_after: z.union([z.string(), z.number()]).optional()
          .describe(
            "Set the delete_version_after value to a duration to specify the deletion_time for all new versions written to this key. If not set, the backend's delete_version_after will be used. If the value is greater than the backend's delete_version_after, the backend's delete_version_after will be used.",
          ),
        max_versions: z.number().int().optional().describe(
          "The number of versions to keep per key. If not set, the backend’s configured max version is used. Once a key has more than the configured allowed versions, the oldest version will be permanently deleted.",
        ),
        metadata_cas: z.number().int().optional().describe(
          "Check-and-set parameter for metadata updates. Must match the current metadata version for the update to succeed. Set to 0 for initial metadata creation.",
        ),
        metadata_cas_required: z.boolean().optional().describe(
          "If true the key will require the cas parameter to be set on all metadata update requests. If false, the backend's configuration will be used.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "patchMetadata",
        "verb": "PATCH",
        "path": "{mount}/metadata/{path...}",
        "mount": "secret",
        "body": [
          "cas_required",
          "custom_metadata",
          "delete_version_after",
          "max_versions",
          "metadata_cas",
          "metadata_cas_required",
        ],
        "open": [],
      }),
    },
    deleteMetadata: {
      description:
        "Delete metadata and all versions: DELETE /:secret-mount-path/metadata/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("secret").describe(
          "Where the store is mounted.",
        ),
        path: z.string().describe(
          "Specifies the path of the secret to delete. This is specified as part of the URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteMetadata",
        "verb": "DELETE",
        "path": "{mount}/metadata/{path...}",
        "mount": "secret",
        "open": [],
        "confirm": "path",
      }),
    },
  },
};
