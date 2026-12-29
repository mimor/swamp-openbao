/**
 * `@mimor/openbao/identity/entities` works on entities, groups and their aliases.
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

/** Behavior definition of `@mimor/openbao/identity/entities`. */
export const behavior = {
  type: "@mimor/openbao/identity/entities",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeEntityAlias: {
      description: "Create an entity alias: POST /identity/entity-alias.",
      kind: "action" as const,
      arguments: z.object({
        canonical_id: z.string().optional().describe(
          "Documented as required. Entity ID to which this alias belongs to.",
        ),
        custom_metadata: z.record(z.string(), z.unknown()).optional().describe(
          "A map of arbitrary string to string valued user-provided metadata meant to describe the alias.",
        ),
        entity_id: z.string().optional().describe(
          "Entity ID to which this alias belongs. This field is deprecated, use canonical_id.",
        ),
        id: z.string().optional().describe(
          "ID of the entity alias. If set, updates the corresponding entity alias.",
        ),
        mount_accessor: z.string().optional().describe(
          "Documented as required. Accessor of the mount to which the alias should belong to.",
        ),
        name: z.string().optional().describe(
          "Documented as required. Name of the alias. Name should be the identifier of the client in the authentication source. For example, if the alias belongs to userpass backend, the name should be a valid username within userpass auth method. If the alias belongs to GitHub, it should be the GitHub username.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeEntityAlias",
        "verb": "POST",
        "path": "identity/entity-alias",
        "body": [
          "canonical_id",
          "custom_metadata",
          "entity_id",
          "id",
          "mount_accessor",
          "name",
        ],
      }),
    },
    readEntityAliasId: {
      description:
        "Read entity alias by ID: GET /identity/entity-alias/id/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of entity alias."),
        ...common,
      }),
      execute: run({
        "name": "readEntityAliasId",
        "verb": "GET",
        "path": "identity/entity-alias/id/{id}",
      }),
    },
    writeEntityAliasId: {
      description:
        "Update entity alias by ID: POST /identity/entity-alias/id/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the entity alias."),
        canonical_id: z.string().optional().describe(
          "Entity ID to which this alias belongs to.",
        ),
        custom_metadata: z.record(z.string(), z.unknown()).optional().describe(
          "A map of arbitrary string to string valued user-provided metadata meant to describe the alias.",
        ),
        entity_id: z.string().optional().describe(
          "Entity ID to which this alias belongs to. This field is deprecated, use canonical_id.",
        ),
        mount_accessor: z.string().optional().describe(
          "Accessor of the mount to which the alias should belong to.",
        ),
        name: z.string().optional().describe(
          "Name of the alias. Name should be the identifier of the client in the authentication source. For example, if the alias belongs to userpass backend, the name should be a valid username within userpass backend. If alias belongs to GitHub, it should be the GitHub username.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeEntityAliasId",
        "verb": "POST",
        "path": "identity/entity-alias/id/{id}",
        "body": [
          "canonical_id",
          "custom_metadata",
          "entity_id",
          "mount_accessor",
          "name",
        ],
      }),
    },
    deleteEntityAliasId: {
      description:
        "Delete entity alias by ID: DELETE /identity/entity-alias/id/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the entity alias."),
        ...common,
      }),
      execute: run({
        "name": "deleteEntityAliasId",
        "verb": "DELETE",
        "path": "identity/entity-alias/id/{id}",
        "open": [],
      }),
    },
    listEntityAliasId: {
      description: "List entity aliases by ID: LIST /identity/entity-alias/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listEntityAliasId",
        "verb": "LIST",
        "path": "identity/entity-alias/id",
      }),
    },
    listEntityAliasIdViaGet: {
      description: "List entity aliases by ID: GET /identity/entity-alias/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listEntityAliasIdViaGet",
        "verb": "GET",
        "path": "identity/entity-alias/id",
        "always": { "list": "true" },
      }),
    },
    writeEntity: {
      description: "Create an entity: POST /identity/entity.",
      kind: "action" as const,
      arguments: z.object({
        disabled: z.boolean().optional().describe(
          "Whether the entity is disabled. Disabled entities' associated tokens cannot be used, but are not revoked.",
        ),
        id: z.string().optional().describe(
          "ID of the entity. If set, updates the corresponding existing entity.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "Metadata to be associated with the entity.",
        ),
        name: z.string().optional().describe("Name of the entity."),
        policies: z.array(z.string()).optional().describe(
          "Policies to be tied to the entity.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeEntity",
        "verb": "POST",
        "path": "identity/entity",
        "body": ["disabled", "id", "metadata", "name", "policies"],
      }),
    },
    readEntityId: {
      description: "Read entity by ID: GET /identity/entity/id/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the entity."),
        ...common,
      }),
      execute: run({
        "name": "readEntityId",
        "verb": "GET",
        "path": "identity/entity/id/{id}",
      }),
    },
    writeEntityId: {
      description: "Update entity by ID: POST /identity/entity/id/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the entity."),
        disabled: z.boolean().optional().describe(
          "Whether the entity is disabled. Disabled entities' associated tokens cannot be used, but are not revoked.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "Metadata to be associated with the entity.",
        ),
        name: z.string().optional().describe("Name of the entity."),
        policies: z.array(z.string()).optional().describe(
          "Policies to be tied to the entity.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeEntityId",
        "verb": "POST",
        "path": "identity/entity/id/{id}",
        "body": ["disabled", "metadata", "name", "policies"],
      }),
    },
    deleteEntityId: {
      description:
        "Delete entity by ID: DELETE /identity/entity/id/:id. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the entity."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteEntityId",
        "verb": "DELETE",
        "path": "identity/entity/id/{id}",
        "open": [],
        "confirm": "id",
      }),
    },
    entityBatchDelete: {
      description:
        "Batch delete entities: POST /identity/entity/batch-delete. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        entity_ids: z.array(z.string()).optional().describe(
          "Documented as required. List of entity identifiers to delete.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, entityBatchDelete.",
        ),
        ...common,
      }),
      execute: run({
        "name": "entityBatchDelete",
        "verb": "POST",
        "path": "identity/entity/batch-delete",
        "body": ["entity_ids"],
        "open": [],
        "confirm": "",
      }),
    },
    listEntityId: {
      description: "List entities by ID: LIST /identity/entity/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listEntityId",
        "verb": "LIST",
        "path": "identity/entity/id",
      }),
    },
    listEntityIdViaGet: {
      description: "List entities by ID: GET /identity/entity/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listEntityIdViaGet",
        "verb": "GET",
        "path": "identity/entity/id",
        "always": { "list": "true" },
      }),
    },
    writeEntityName: {
      description:
        "Create/Update entity by name: POST /identity/entity/name/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the entity."),
        disabled: z.boolean().optional().describe(
          "Whether the entity is disabled. Disabled entities' associated tokens cannot be used, but are not revoked.",
        ),
        id: z.string().optional().describe(
          "ID of the entity. If set, updates the corresponding existing entity.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "Metadata to be associated with the entity.",
        ),
        policies: z.array(z.string()).optional().describe(
          "Policies to be tied to the entity.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeEntityName",
        "verb": "POST",
        "path": "identity/entity/name/{name}",
        "body": ["disabled", "id", "metadata", "policies"],
      }),
    },
    readEntityName: {
      description: "Read entity by name: GET /identity/entity/name/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the entity."),
        ...common,
      }),
      execute: run({
        "name": "readEntityName",
        "verb": "GET",
        "path": "identity/entity/name/{name}",
      }),
    },
    deleteEntityName: {
      description:
        "Delete entity by name: DELETE /identity/entity/name/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the entity."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteEntityName",
        "verb": "DELETE",
        "path": "identity/entity/name/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    listEntityName: {
      description: "List entities by name: LIST /identity/entity/name.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listEntityName",
        "verb": "LIST",
        "path": "identity/entity/name",
      }),
    },
    listEntityNameViaGet: {
      description: "List entities by name: GET /identity/entity/name.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listEntityNameViaGet",
        "verb": "GET",
        "path": "identity/entity/name",
        "always": { "list": "true" },
      }),
    },
    entityMerge: {
      description:
        "Merge entities: POST /identity/entity/merge. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        conflicting_alias_ids_to_keep: z.array(z.string()).optional().describe(
          "A list of entity aliases to keep in the case where the to-Entity and from-Entity have aliases with the same mount accessor. In the case where alias share mount accessors, the alias ID given in this list will be kept or merged, and the other alias will be deleted.",
        ),
        force: z.boolean().optional().describe(
          "Setting this will follow the 'mine' strategy for merging MFA secrets. If there are secrets of the same type both in entities that are merged from and in entity into which all others are getting merged, secrets in the destination will be unaltered.",
        ),
        from_entity_ids: z.array(z.string()).optional().describe(
          "Documented as required. Entity IDs which need to get merged.",
        ),
        to_entity_id: z.string().optional().describe(
          "Documented as required. Entity ID into which all the other entities need to get merged.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, entityMerge.",
        ),
        ...common,
      }),
      execute: run({
        "name": "entityMerge",
        "verb": "POST",
        "path": "identity/entity/merge",
        "body": [
          "conflicting_alias_ids_to_keep",
          "force",
          "from_entity_ids",
          "to_entity_id",
        ],
        "open": [],
        "confirm": "",
      }),
    },
    writeGroupAlias: {
      description: "Create a group alias: POST /identity/group-alias.",
      kind: "action" as const,
      arguments: z.object({
        canonical_id: z.string().optional().describe(
          "ID of the group to which this is an alias.",
        ),
        id: z.string().optional().describe(
          "ID of the group alias. If set, updates the corresponding existing group alias.",
        ),
        mount_accessor: z.string().optional().describe(
          "Mount accessor which this alias belongs to.",
        ),
        name: z.string().optional().describe("Name of the group alias."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGroupAlias",
        "verb": "POST",
        "path": "identity/group-alias",
        "body": ["canonical_id", "id", "mount_accessor", "name"],
      }),
    },
    writeGroupAliasId: {
      description:
        "Update group alias by ID: POST /identity/group-alias/id/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("ID of the group alias."),
        canonical_id: z.string().optional().describe(
          "ID of the group to which this is an alias.",
        ),
        mount_accessor: z.string().optional().describe(
          "Mount accessor which this alias belongs to.",
        ),
        name: z.string().optional().describe("Name of the group alias."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGroupAliasId",
        "verb": "POST",
        "path": "identity/group-alias/id/{id}",
        "body": ["canonical_id", "mount_accessor", "name"],
      }),
    },
    readGroupAliasId: {
      description: "Read group alias by ID: GET /identity/group-alias/id/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("ID of the group alias."),
        ...common,
      }),
      execute: run({
        "name": "readGroupAliasId",
        "verb": "GET",
        "path": "identity/group-alias/id/{id}",
      }),
    },
    deleteGroupAliasId: {
      description:
        "Delete group alias by ID: DELETE /identity/group-alias/id/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("ID of the group alias."),
        ...common,
      }),
      execute: run({
        "name": "deleteGroupAliasId",
        "verb": "DELETE",
        "path": "identity/group-alias/id/{id}",
        "open": [],
      }),
    },
    listGroupAliasId: {
      description: "List group alias by ID: LIST /identity/group-alias/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listGroupAliasId",
        "verb": "LIST",
        "path": "identity/group-alias/id",
      }),
    },
    listGroupAliasIdViaGet: {
      description: "List group alias by ID: GET /identity/group-alias/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listGroupAliasIdViaGet",
        "verb": "GET",
        "path": "identity/group-alias/id",
        "always": { "list": "true" },
      }),
    },
    writeGroup: {
      description: "Create a group: POST /identity/group.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().optional().describe(
          "ID of the group. If set, updates the corresponding existing group.",
        ),
        member_entity_ids: z.array(z.string()).optional().describe(
          "Entity IDs to be assigned as group members.",
        ),
        member_group_ids: z.array(z.string()).optional().describe(
          "Group IDs to be assigned as group members.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "Metadata to be associated with the group.",
        ),
        name: z.string().optional().describe(
          "Name of the group. If set (and ID is not set), updates the corresponding existing group.",
        ),
        policies: z.array(z.string()).optional().describe(
          "Policies to be tied to the group.",
        ),
        type: z.string().optional().describe(
          "Type of the group, internal or external. Defaults to internal.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGroup",
        "verb": "POST",
        "path": "identity/group",
        "body": [
          "id",
          "member_entity_ids",
          "member_group_ids",
          "metadata",
          "name",
          "policies",
          "type",
        ],
      }),
    },
    readGroupId: {
      description: "Read group by ID: GET /identity/group/id/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the group."),
        ...common,
      }),
      execute: run({
        "name": "readGroupId",
        "verb": "GET",
        "path": "identity/group/id/{id}",
      }),
    },
    writeGroupId: {
      description: "Update group by ID: POST /identity/group/id/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("Identifier of the entity."),
        member_entity_ids: z.array(z.string()).optional().describe(
          "Entity IDs to be assigned as group members.",
        ),
        member_group_ids: z.array(z.string()).optional().describe(
          "Group IDs to be assigned as group members.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "Metadata to be associated with the group.",
        ),
        name: z.string().optional().describe("Name of the group."),
        policies: z.array(z.string()).optional().describe(
          "Policies to be tied to the group.",
        ),
        type: z.string().optional().describe(
          "Type of the group, internal or external. Defaults to internal.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGroupId",
        "verb": "POST",
        "path": "identity/group/id/{id}",
        "body": [
          "member_entity_ids",
          "member_group_ids",
          "metadata",
          "name",
          "policies",
          "type",
        ],
      }),
    },
    deleteGroupId: {
      description:
        "Delete group by ID: DELETE /identity/group/id/:id. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe(
          "ID of the group. If set, updates the corresponding existing group.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteGroupId",
        "verb": "DELETE",
        "path": "identity/group/id/{id}",
        "open": [],
        "confirm": "id",
      }),
    },
    listGroupId: {
      description: "List groups by ID: LIST /identity/group/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listGroupId",
        "verb": "LIST",
        "path": "identity/group/id",
      }),
    },
    listGroupIdViaGet: {
      description: "List groups by ID: GET /identity/group/id.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listGroupIdViaGet",
        "verb": "GET",
        "path": "identity/group/id",
        "always": { "list": "true" },
      }),
    },
    writeGroupName: {
      description:
        "Create/Update group by name: POST /identity/group/name/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the group."),
        member_entity_ids: z.array(z.string()).optional().describe(
          "Entity IDs to be assigned as group members.",
        ),
        member_group_ids: z.array(z.string()).optional().describe(
          "Group IDs to be assigned as group members.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "Metadata to be associated with the group.",
        ),
        policies: z.array(z.string()).optional().describe(
          "Policies to be tied to the group.",
        ),
        type: z.string().optional().describe(
          "Type of the group, internal or external. Defaults to internal.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGroupName",
        "verb": "POST",
        "path": "identity/group/name/{name}",
        "body": [
          "member_entity_ids",
          "member_group_ids",
          "metadata",
          "policies",
          "type",
        ],
      }),
    },
    readGroupName: {
      description: "Read group by name: GET /identity/group/name/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the group."),
        ...common,
      }),
      execute: run({
        "name": "readGroupName",
        "verb": "GET",
        "path": "identity/group/name/{name}",
      }),
    },
    deleteGroupName: {
      description:
        "Delete group by name: DELETE /identity/group/name/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the group."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteGroupName",
        "verb": "DELETE",
        "path": "identity/group/name/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    listGroupName: {
      description: "List groups by name: LIST /identity/group/name.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listGroupName",
        "verb": "LIST",
        "path": "identity/group/name",
      }),
    },
    listGroupNameViaGet: {
      description: "List groups by name: GET /identity/group/name.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listGroupNameViaGet",
        "verb": "GET",
        "path": "identity/group/name",
        "always": { "list": "true" },
      }),
    },
    writeLookupEntity: {
      description: "Lookup an entity: POST /identity/lookup/entity.",
      kind: "action" as const,
      arguments: z.object({
        alias_id: z.string().optional().describe("ID of the alias."),
        alias_mount_accessor: z.string().optional().describe(
          "Accessor of the mount to which the alias belongs to. This should be supplied in conjunction with alias_name.",
        ),
        alias_name: z.string().optional().describe(
          "Name of the alias. This should be supplied in conjunction with alias_mount_accessor.",
        ),
        id: z.string().optional().describe("ID of the entity."),
        name: z.string().optional().describe("Name of the entity."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLookupEntity",
        "verb": "POST",
        "path": "identity/lookup/entity",
        "body": [
          "alias_id",
          "alias_mount_accessor",
          "alias_name",
          "id",
          "name",
        ],
      }),
    },
    writeLookupGroup: {
      description: "Lookup a group: POST /identity/lookup/group.",
      kind: "action" as const,
      arguments: z.object({
        alias_id: z.string().optional().describe("ID of the alias."),
        alias_mount_accessor: z.string().optional().describe(
          "Accessor of the mount to which the alias belongs to. This should be supplied in conjunction with alias_name.",
        ),
        alias_name: z.string().optional().describe(
          "Name of the alias. This should be supplied in conjunction with alias_mount_accessor.",
        ),
        id: z.string().optional().describe("ID of the group."),
        name: z.string().optional().describe("Name of the group."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeLookupGroup",
        "verb": "POST",
        "path": "identity/lookup/group",
        "body": [
          "alias_id",
          "alias_mount_accessor",
          "alias_name",
          "id",
          "name",
        ],
      }),
    },
  },
};
