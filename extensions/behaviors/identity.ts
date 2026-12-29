/**
 * `@mimor/openbao/identity` works on entities, groups, their aliases, MFA, identity tokens and the OIDC provider.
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

/** Behavior definition of `@mimor/openbao/identity`. */
export const behavior = {
  type: "@mimor/openbao/identity",
  version: "2026.12.28.8",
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listEntityAliasId",
        "verb": "LIST",
        "path": "identity/entity-alias/id",
      }),
    },
    listEntityAliasIdViaGet: {
      description: "List entity aliases by ID: GET /identity/entity-alias/id.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listEntityId",
        "verb": "LIST",
        "path": "identity/entity/id",
      }),
    },
    listEntityIdViaGet: {
      description: "List entities by ID: GET /identity/entity/id.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listEntityName",
        "verb": "LIST",
        "path": "identity/entity/name",
      }),
    },
    listEntityNameViaGet: {
      description: "List entities by name: GET /identity/entity/name.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listGroupAliasId",
        "verb": "LIST",
        "path": "identity/group-alias/id",
      }),
    },
    listGroupAliasIdViaGet: {
      description: "List group alias by ID: GET /identity/group-alias/id.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listGroupId",
        "verb": "LIST",
        "path": "identity/group/id",
      }),
    },
    listGroupIdViaGet: {
      description: "List groups by ID: GET /identity/group/id.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listGroupName",
        "verb": "LIST",
        "path": "identity/group/name",
      }),
    },
    listGroupNameViaGet: {
      description: "List groups by name: GET /identity/group/name.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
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
    writeMfaMethodDuo: {
      description:
        "Configure Duo MFA method: POST /identity/mfa/method/duo/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        api_hostname: z.string().optional().describe(
          "Documented as required. API hostname for Duo.",
        ),
        integration_key: z.string().meta({ sensitive: true }).optional()
          .describe("Documented as required. Integration key for Duo."),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        push_info: z.string().optional().describe("Push information for Duo."),
        secret_key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Secret key for Duo.",
        ),
        use_passcode: z.boolean().optional().describe(
          "If true, the user is reminded to use the passcode upon MFA validation.",
        ),
        username_format: z.string().optional().describe(
          'A template string for mapping Identity names to MFA methods. Values to substitute should be placed in {{}}. For example, "{{identity.entity.name}}". If blank, the Entity\'s Name field is used as-is.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMfaMethodDuo",
        "verb": "POST",
        "path": "identity/mfa/method/duo/{method_id}?",
        "body": [
          "api_hostname",
          "integration_key",
          "method_name",
          "push_info",
          "secret_key",
          "use_passcode",
          "username_format",
        ],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "hidden": ["integration_key", "secret_key"],
      }),
    },
    readMfaMethodDuo: {
      description: "Read Duo MFA method: GET /identity/mfa/method/duo/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMfaMethodDuo",
        "verb": "GET",
        "path": "identity/mfa/method/duo/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMfaMethodDuo: {
      description:
        "Delete Duo MFA method: DELETE /identity/mfa/method/duo/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "deleteMfaMethodDuo",
        "verb": "DELETE",
        "path": "identity/mfa/method/duo/{id}",
        "open": [],
      }),
    },
    listMfaMethodDuo: {
      description: "List Duo MFA methods: LIST /identity/mfa/method/duo.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listMfaMethodDuo",
        "verb": "LIST",
        "path": "identity/mfa/method/duo",
      }),
    },
    writeMfaLoginEnforcement: {
      description:
        "Create a login enforcement: POST /identity/mfa/login-enforcement/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "Name for this login enforcement configuration.",
        ),
        auth_method_accessors: z.array(z.string()).optional().describe(
          "Array of auth mount accessor IDs. If present, only auth methods corresponding to the given accessors are checked during login.",
        ),
        auth_method_types: z.array(z.string()).optional().describe(
          "Array of auth method types. If present, only auth methods corresponding to the given types are checked during login.",
        ),
        identity_entity_ids: z.array(z.string()).optional().describe(
          "Array of identity entity IDs. If present, only entities with the given IDs are checked during login.",
        ),
        identity_group_ids: z.array(z.string()).optional().describe(
          "Array of identity group IDs. If present, only entities belonging to one of the given groups are checked during login.",
        ),
        mfa_method_ids: z.array(z.string()).optional().describe(
          "Documented as required. Array of MFA method UUIDs to use. These will be ORed together, meaning if several IDs are specified, any one of them is sufficient to login.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMfaLoginEnforcement",
        "verb": "POST",
        "path": "identity/mfa/login-enforcement/{name}",
        "body": [
          "auth_method_accessors",
          "auth_method_types",
          "identity_entity_ids",
          "identity_group_ids",
          "mfa_method_ids",
        ],
        "open": [],
      }),
    },
    readMfaLoginEnforcement: {
      description:
        "Read login enforcement: GET /identity/mfa/login-enforcement/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the login enforcement."),
        ...common,
      }),
      execute: run({
        "name": "readMfaLoginEnforcement",
        "verb": "GET",
        "path": "identity/mfa/login-enforcement/{name}",
      }),
    },
    deleteMfaLoginEnforcement: {
      description:
        "Delete login enforcement: DELETE /identity/mfa/login-enforcement/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the login enforcement."),
        ...common,
      }),
      execute: run({
        "name": "deleteMfaLoginEnforcement",
        "verb": "DELETE",
        "path": "identity/mfa/login-enforcement/{name}",
        "open": [],
      }),
    },
    listMfaLoginEnforcement: {
      description:
        "List login enforcements: LIST /identity/mfa/login-enforcement.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listMfaLoginEnforcement",
        "verb": "LIST",
        "path": "identity/mfa/login-enforcement",
      }),
    },
    writeMfaMethodOkta: {
      description:
        "Configure okta MFA method: POST /identity/mfa/method/okta/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        api_token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Okta API key.",
        ),
        base_url: z.string().optional().describe(
          "If set, will be used as the base domain for API requests. Examples are okta.com, oktapreview.com, and okta-emea.com.",
        ),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        org_name: z.string().optional().describe(
          "Documented as required. Name of the organization to be used in the Okta API.",
        ),
        primary_email: z.boolean().optional().describe(
          "If set, the username will only match the primary email for the account.",
        ),
        production: z.boolean().optional().describe(
          "(DEPRECATED) Use base_url instead.",
        ),
        username_format: z.string().optional().describe(
          'A format string for mapping Identity names to MFA method names. Values to substitute should be placed in {{}}. For example, "{{identity.entity.name}}@example.com". If blank, the Entity\'s Name field is used as-is.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMfaMethodOkta",
        "verb": "POST",
        "path": "identity/mfa/method/okta/{method_id}?",
        "body": [
          "api_token",
          "base_url",
          "method_name",
          "org_name",
          "primary_email",
          "production",
          "username_format",
        ],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "hidden": ["api_token"],
      }),
    },
    readMfaMethodOkta: {
      description: "Read okta MFA method: GET /identity/mfa/method/okta/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMfaMethodOkta",
        "verb": "GET",
        "path": "identity/mfa/method/okta/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMfaMethodOkta: {
      description:
        "Delete okta MFA method: DELETE /identity/mfa/method/okta/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "deleteMfaMethodOkta",
        "verb": "DELETE",
        "path": "identity/mfa/method/okta/{id}",
        "open": [],
      }),
    },
    listMfaMethodOkta: {
      description: "List okta MFA methods: LIST /identity/mfa/method/okta.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listMfaMethodOkta",
        "verb": "LIST",
        "path": "identity/mfa/method/okta",
      }),
    },
    writeMfaMethodPingid: {
      description:
        "Configure PingID MFA method: POST /identity/mfa/method/pingid/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        settings_file_base64: z.string().meta({ sensitive: true }).optional()
          .describe(
            "Documented as required. A base64-encoded third-party settings file retrieved from PingID's configuration page.",
          ),
        username_format: z.string().optional().describe(
          'A template string for mapping Identity names to MFA method names. Values to substitute should be placed in {{}}. For example, "{{identity.entity.name}}@example.com". If blank, the Entity\'s Name field is used as-is.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMfaMethodPingid",
        "verb": "POST",
        "path": "identity/mfa/method/pingid/{method_id}?",
        "body": ["method_name", "settings_file_base64", "username_format"],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "hidden": ["settings_file_base64"],
      }),
    },
    readMfaMethodPingid: {
      description:
        "Read PingID MFA method: GET /identity/mfa/method/pingid/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMfaMethodPingid",
        "verb": "GET",
        "path": "identity/mfa/method/pingid/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMfaMethodPingid: {
      description:
        "Delete PingID MFA method: DELETE /identity/mfa/method/pingid/:id.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "deleteMfaMethodPingid",
        "verb": "DELETE",
        "path": "identity/mfa/method/pingid/{id}",
        "open": [],
      }),
    },
    listMfaMethodPingid: {
      description: "List PingID MFA methods: LIST /identity/mfa/method/pingid.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listMfaMethodPingid",
        "verb": "LIST",
        "path": "identity/mfa/method/pingid",
      }),
    },
    writeMfaMethodTotp: {
      description:
        "Configure TOTP MFA method: POST /identity/mfa/method/totp/:method_id. What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Optional UUID to specify if updating an existing method.",
        ),
        algorithm: z.string().optional().describe(
          'Specifies the hashing algorithm used to generate the TOTP code. Options include "SHA1", "SHA256" and "SHA512".',
        ),
        digits: z.number().int().optional().describe(
          "The number of digits in the generated TOTP token. This value can either be 6 or 8.",
        ),
        issuer: z.string().optional().describe(
          "Documented as required. The name of the key's issuing organization.",
        ),
        key_size: z.number().int().optional().describe(
          "Specifies the size in bytes of the generated key.",
        ),
        max_validation_attempts: z.number().int().optional().describe(
          "The maximum number of consecutive failed validation attempts.",
        ),
        method_name: z.string().optional().describe(
          "The unique name identifier for this MFA method.",
        ),
        period: z.union([z.string(), z.number()]).optional().describe(
          "The length of time used to generate a counter for the TOTP token calculation.",
        ),
        qr_size: z.number().int().optional().describe(
          "The pixel size of the generated square QR code.",
        ),
        skew: z.number().int().optional().describe(
          "The number of delay periods that are allowed when validating a TOTP token. This value can either be 0 or 1.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeMfaMethodTotp",
        "verb": "POST",
        "path": "identity/mfa/method/totp/{method_id}?",
        "body": [
          "algorithm",
          "digits",
          "issuer",
          "key_size",
          "max_validation_attempts",
          "method_name",
          "period",
          "qr_size",
          "skew",
        ],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    readMfaMethodTotp: {
      description: "Read TOTP MFA method: GET /identity/mfa/method/totp/:id.",
      kind: "read" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        ...common,
      }),
      execute: run({
        "name": "readMfaMethodTotp",
        "verb": "GET",
        "path": "identity/mfa/method/totp/{id}",
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
      }),
    },
    deleteMfaMethodTotp: {
      description:
        "Delete TOTP MFA method: DELETE /identity/mfa/method/totp/:id. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        id: z.string().describe("UUID of the MFA method."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteMfaMethodTotp",
        "verb": "DELETE",
        "path": "identity/mfa/method/totp/{id}",
        "open": [],
        "confirm": "id",
      }),
    },
    listMfaMethodTotp: {
      description: "List TOTP MFA methods: LIST /identity/mfa/method/totp.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listMfaMethodTotp",
        "verb": "LIST",
        "path": "identity/mfa/method/totp",
      }),
    },
    mfaMethodTotpGenerate: {
      description:
        "Generate a TOTP MFA secret: POST /identity/mfa/method/totp/generate.",
      kind: "action" as const,
      arguments: z.object({
        method_id: z.string().optional().describe(
          "Documented as required. UUID of the MFA method.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "mfaMethodTotpGenerate",
        "verb": "POST",
        "path": "identity/mfa/method/totp/generate",
        "body": ["method_id"],
        "closed": ["barcode", "url"],
        "once": true,
      }),
    },
    mfaMethodTotpAdminGenerate: {
      description:
        "Administratively generate a TOTP MFA secret: POST /identity/mfa/method/totp/admin-generate.",
      kind: "action" as const,
      arguments: z.object({
        entity_id: z.string().optional().describe(
          "Documented as required. Entity ID on which the generated secret needs to get stored.",
        ),
        method_id: z.string().optional().describe(
          "Documented as required. UUID of the MFA method.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "mfaMethodTotpAdminGenerate",
        "verb": "POST",
        "path": "identity/mfa/method/totp/admin-generate",
        "body": ["entity_id", "method_id"],
        "closed": ["barcode", "url"],
        "once": true,
      }),
    },
    mfaMethodTotpAdminDestroy: {
      description:
        "Administratively destroy TOTP MFA secret: POST /identity/mfa/method/totp/admin-destroy. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        entity_id: z.string().optional().describe(
          "Documented as required. Entity ID from which the MFA secret should be removed.",
        ),
        method_id: z.string().optional().describe(
          "Documented as required. UUID of the MFA method.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat entity_id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "mfaMethodTotpAdminDestroy",
        "verb": "POST",
        "path": "identity/mfa/method/totp/admin-destroy",
        "body": ["entity_id", "method_id"],
        "closed": [
          "integration_key",
          "secret_key",
          "api_token",
          "use_base64_key",
        ],
        "confirm": "entity_id",
      }),
    },
    writeOidcProvider: {
      description:
        "Create or update a provider: POST /identity/oidc/provider/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        allowed_client_ids: z.array(z.string()).optional().describe(
          '<a name="allowed_client_ids"></a> – The client IDs that are permitted to use the provider. If empty, no clients are allowed. If "*" is provided, all clients are allowed.',
        ),
        issuer: z.string().optional().describe(
          "Specifies what will be used as the scheme://host:port component for the iss claim of ID tokens. This defaults to a URL with OpenBao's api_addr as the scheme://host:port component and /v1/identity/oidc/provider/:name as the path component.",
        ),
        scopes_supported: z.array(z.string()).optional().describe(
          "The scopes available for requesting on the provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcProvider",
        "verb": "POST",
        "path": "identity/oidc/provider/{name}",
        "body": ["allowed_client_ids", "issuer", "scopes_supported"],
        "open": [],
      }),
    },
    readOidcProvider: {
      description: "Read provider by name: GET /identity/oidc/provider/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the provider."),
        ...common,
      }),
      execute: run({
        "name": "readOidcProvider",
        "verb": "GET",
        "path": "identity/oidc/provider/{name}",
      }),
    },
    listOidcProvider: {
      description: "List providers: LIST /identity/oidc/provider.",
      kind: "list" as const,
      arguments: z.object({
        allowed_client_id: z.string().optional().describe(
          "Filters the list of OIDC providers to those that allow the given client ID in their set of allowed_client_ids.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listOidcProvider",
        "verb": "LIST",
        "path": "identity/oidc/provider",
        "query": ["allowed_client_id"],
      }),
    },
    deleteOidcProvider: {
      description:
        "Delete provider by name: DELETE /identity/oidc/provider/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the provider."),
        ...common,
      }),
      execute: run({
        "name": "deleteOidcProvider",
        "verb": "DELETE",
        "path": "identity/oidc/provider/{name}",
        "open": [],
      }),
    },
    writeOidcScope: {
      description: "Create or update a scope: POST /identity/oidc/scope/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the scope. This parameter is specified as part of the URL. The openid scope name is reserved.",
        ),
        description: z.string().optional().describe(
          "A description of the scope.",
        ),
        template: z.string().optional().describe(
          "The JSON template string for the scope. This may be provided as escaped JSON or base64 encoded JSON.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcScope",
        "verb": "POST",
        "path": "identity/oidc/scope/{name}",
        "body": ["description", "template"],
        "open": [],
      }),
    },
    readOidcScope: {
      description: "Read scope by name: GET /identity/oidc/scope/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the scope."),
        ...common,
      }),
      execute: run({
        "name": "readOidcScope",
        "verb": "GET",
        "path": "identity/oidc/scope/{name}",
      }),
    },
    listOidcScope: {
      description: "List scopes: LIST /identity/oidc/scope.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listOidcScope",
        "verb": "LIST",
        "path": "identity/oidc/scope",
      }),
    },
    deleteOidcScope: {
      description: "Delete scope by name: DELETE /identity/oidc/scope/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the scope."),
        ...common,
      }),
      execute: run({
        "name": "deleteOidcScope",
        "verb": "DELETE",
        "path": "identity/oidc/scope/{name}",
        "open": [],
      }),
    },
    writeOidcClient: {
      description:
        "Create or update a client: POST /identity/oidc/client/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the client. This parameter is specified as part of the URL.",
        ),
        access_token_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The time-to-live for access tokens obtained by the client. Accepts duration format strings.",
        ),
        assignments: z.array(z.string()).optional().describe(
          "A list of assignment resources associated with the client. Client assignments limit the OpenBao entities and groups that are allowed to authenticate through the client. By default, no OpenBao entities are allowed.",
        ),
        authorization_code: z.boolean().optional().describe(
          "Whether or not to authorization code flow is allowed in this provider",
        ),
        client_credentials: z.boolean().optional().describe(
          "Whether or not to client credentials flow is allowed in this provider",
        ),
        client_type: z.string().optional().describe(
          "The client type based on its ability to maintain confidentiality of credentials. This cannot be modified after creation. The following list details the differences between confidential and public clients in OpenBao:",
        ),
        id_token_ttl: z.union([z.string(), z.number()]).optional().describe(
          "The time-to-live for ID tokens obtained by the client. Accepts duration format strings. The value should be less than the verification_ttl on the key.",
        ),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "A reference to a named key resource. This key will be used to sign ID tokens for the client. This cannot be modified after creation. If not supplied, defaults to the built-in default key.",
        ),
        redirect_uris: z.array(z.string()).optional().describe(
          "Redirection URI values used by the client. One of these values must exactly match the redirect_uri parameter value used in each authentication request.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcClient",
        "verb": "POST",
        "path": "identity/oidc/client/{name}",
        "body": [
          "access_token_ttl",
          "assignments",
          "authorization_code",
          "client_credentials",
          "client_type",
          "id_token_ttl",
          "key",
          "redirect_uris",
        ],
        "open": [],
        "hidden": ["key"],
      }),
    },
    readOidcClient: {
      description: "Read client by name: GET /identity/oidc/client/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the client."),
        ...common,
      }),
      execute: run({
        "name": "readOidcClient",
        "verb": "GET",
        "path": "identity/oidc/client/{name}",
      }),
    },
    listOidcClient: {
      description: "List clients: LIST /identity/oidc/client.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listOidcClient",
        "verb": "LIST",
        "path": "identity/oidc/client",
      }),
    },
    deleteOidcClient: {
      description:
        "Delete client by name: DELETE /identity/oidc/client/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the client."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteOidcClient",
        "verb": "DELETE",
        "path": "identity/oidc/client/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    writeOidcAssignment: {
      description:
        "Create or update an assignment: POST /identity/oidc/assignment/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the assignment. This parameter is specified as part of the URL.",
        ),
        entity_ids: z.array(z.string()).optional().describe(
          "A list of OpenBao entity IDs.",
        ),
        group_ids: z.array(z.string()).optional().describe(
          "A list of OpenBao group IDs.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcAssignment",
        "verb": "POST",
        "path": "identity/oidc/assignment/{name}",
        "body": ["entity_ids", "group_ids"],
        "open": [],
      }),
    },
    readOidcAssignment: {
      description:
        "Read assignment by name: GET /identity/oidc/assignment/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the assignment."),
        ...common,
      }),
      execute: run({
        "name": "readOidcAssignment",
        "verb": "GET",
        "path": "identity/oidc/assignment/{name}",
      }),
    },
    listOidcAssignment: {
      description: "List assignments: LIST /identity/oidc/assignment.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listOidcAssignment",
        "verb": "LIST",
        "path": "identity/oidc/assignment",
      }),
    },
    deleteOidcAssignment: {
      description:
        "Delete assignment by name: DELETE /identity/oidc/assignment/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the assignment."),
        ...common,
      }),
      execute: run({
        "name": "deleteOidcAssignment",
        "verb": "DELETE",
        "path": "identity/oidc/assignment/{name}",
        "open": [],
      }),
    },
    readOidcProviderWellKnownOpenidConfiguration: {
      description:
        "Read provider OpenID configuration: GET /identity/oidc/provider/:name/.well-known/openid-configuration.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readOidcProviderWellKnownOpenidConfiguration",
        "verb": "GET",
        "path":
          "identity/oidc/provider/{name}/.well-known/openid-configuration",
        "anonymous": true,
      }),
    },
    readOidcProviderWellKnownKeys: {
      description:
        "Read provider public keys: GET /identity/oidc/provider/:name/.well-known/keys.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readOidcProviderWellKnownKeys",
        "verb": "GET",
        "path": "identity/oidc/provider/{name}/.well-known/keys",
        "anonymous": true,
      }),
    },
    readOidcProviderAuthorize: {
      description:
        "Authorization endpoint: GET /identity/oidc/provider/:name/authorize.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        scope: z.string().optional().describe(
          "Documented as required. A space-delimited list of scopes to be requested. The openid scope is required.",
        ),
        response_type: z.string().optional().describe(
          "Documented as required. The OIDC authentication flow to be used. The following response types are supported: code.",
        ),
        client_id: z.string().optional().describe(
          "Documented as required. The ID of the requesting client.",
        ),
        redirect_uri: z.string().optional().describe(
          "Documented as required. The redirection URI to which the response will be sent.",
        ),
        state: z.string().optional().describe(
          "A value used to maintain state between the authentication request and client.",
        ),
        nonce: z.string().optional().describe(
          "A value that is returned in the ID token nonce claim. It is used to mitigate replay attacks, so we *strongly encourage* providing this optional parameter.",
        ),
        max_age: z.union([z.string(), z.number()]).optional().describe(
          "The allowable elapsed time in seconds since the last time the end-user was actively authenticated.",
        ),
        code_challenge: z.string().optional().describe(
          "The PKCE code challenge derived from the client's code verifier. Optional for confidential clients. Required for public clients.",
        ),
        code_challenge_method: z.string().optional().describe(
          "The method that was used to derive the PKCE code challenge. The following methods are supported: S256, plain.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readOidcProviderAuthorize",
        "verb": "GET",
        "path": "identity/oidc/provider/{name}/authorize",
        "query": [
          "scope",
          "response_type",
          "client_id",
          "redirect_uri",
          "state",
          "nonce",
          "max_age",
          "code_challenge",
          "code_challenge_method",
        ],
        "closed": ["code"],
      }),
    },
    oidcProviderAuthorize: {
      description:
        "Authorization endpoint: POST /identity/oidc/provider/:name/authorize.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        client_id: z.string().optional().describe(
          "Documented as required. The ID of the requesting client.",
        ),
        code_challenge: z.string().optional().describe(
          "The PKCE code challenge derived from the client's code verifier. Optional for confidential clients. Required for public clients.",
        ),
        code_challenge_method: z.string().optional().describe(
          "The method that was used to derive the PKCE code challenge. The following methods are supported: S256, plain.",
        ),
        max_age: z.number().int().optional().describe(
          "The allowable elapsed time in seconds since the last time the end-user was actively authenticated.",
        ),
        nonce: z.string().optional().describe(
          "A value that is returned in the ID token nonce claim. It is used to mitigate replay attacks, so we *strongly encourage* providing this optional parameter.",
        ),
        redirect_uri: z.string().optional().describe(
          "Documented as required. The redirection URI to which the response will be sent.",
        ),
        response_type: z.string().optional().describe(
          "Documented as required. The OIDC authentication flow to be used. The following response types are supported: code.",
        ),
        scope: z.string().optional().describe(
          "Documented as required. A space-delimited list of scopes to be requested. The openid scope is required.",
        ),
        state: z.string().optional().describe(
          "A value used to maintain state between the authentication request and client.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "oidcProviderAuthorize",
        "verb": "POST",
        "path": "identity/oidc/provider/{name}/authorize",
        "body": [
          "client_id",
          "code_challenge",
          "code_challenge_method",
          "max_age",
          "nonce",
          "redirect_uri",
          "response_type",
          "scope",
          "state",
        ],
        "closed": ["code"],
      }),
    },
    writeOidcProviderToken: {
      description: "Token endpoint: POST /identity/oidc/provider/:name/token.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        client_id: z.string().optional().describe(
          "The ID of the requesting client. This parameter is required for public clients which do not have a client secret or confidential clients using the client_secret_post client authentication method.",
        ),
        client_secret: z.string().meta({ sensitive: true }).optional().describe(
          "The secret of the requesting client. This parameter is required for confidential clients using the client_secret_post client authentication method.",
        ),
        code: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. The authorization code received from the provider's authorization endpoint. Required when using the authorization_code grant type.",
        ),
        code_verifier: z.string().meta({ sensitive: true }).optional().describe(
          "The code verifier associated with the given code. Required for authorization codes that were granted using PKCE. Required for public clients.",
        ),
        grant_type: z.string().optional().describe(
          "Documented as required. The authorization grant type. The following grant types are supported: authorization_code, client_credentials.",
        ),
        redirect_uri: z.string().optional().describe(
          "Documented as required. The callback location where the authorization request was sent. This must match the redirect_uri used when the original authorization code was generated. Required when using the authorization_code grant type.",
        ),
        scope: z.string().optional().describe(
          "Documented as required. A space-delimited list of scopes to be requested. The openid scope is required when using the client_credentials grant type.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcProviderToken",
        "verb": "POST",
        "path": "identity/oidc/provider/{name}/token",
        "body": [
          "client_id",
          "client_secret",
          "code",
          "code_verifier",
          "grant_type",
          "redirect_uri",
          "scope",
        ],
        "hidden": ["client_secret", "code", "code_verifier"],
        "anonymous": true,
      }),
    },
    oidcProviderUserinfo: {
      description:
        "UserInfo endpoint: POST /identity/oidc/provider/:name/userinfo.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        access_token: z.string().meta({ sensitive: true }).describe(
          "The access token that writeOidcProviderToken gave. It goes in place of the token of the connection.",
        ),
        ...common,
      }),
      execute: run({
        "name": "oidcProviderUserinfo",
        "verb": "POST",
        "path": "identity/oidc/provider/{name}/userinfo",
        "bearer": "access_token",
        "hidden": ["access_token"],
      }),
    },
    writeOidcConfig: {
      description:
        "Configure the identity tokens backend: POST /identity/oidc/config.",
      kind: "action" as const,
      arguments: z.object({
        issuer: z.string().optional().describe(
          '<a name="issuer"></a> – Issuer URL to be used in the iss claim of the token. If not set, OpenBao\'s api_addr will be used. The issuer is a case sensitive URL using the https scheme that contains scheme, host, and an optional port number.',
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcConfig",
        "verb": "POST",
        "path": "identity/oidc/config",
        "body": ["issuer"],
      }),
    },
    readOidcConfig: {
      description:
        "Read configurations for the identity tokens backend: GET /identity/oidc/config.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readOidcConfig",
        "verb": "GET",
        "path": "identity/oidc/config",
      }),
    },
    writeOidcKey: {
      description: "Create a named key: POST /identity/oidc/key/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the named key."),
        algorithm: z.string().optional().describe(
          "Signing algorithm to use. Allowed values are: RS256 (default), RS384, RS512, ES256, ES384, ES512, EdDSA.",
        ),
        allowed_client_ids: z.array(z.string()).optional().describe(
          'Array of role client ids allowed to use this key for signing. If empty, no roles are allowed. If "\\*", all roles are allowed.',
        ),
        rotation_period: z.union([z.string(), z.number()]).optional().describe(
          "How often to generate a new signing key. Uses duration format strings.",
        ),
        verification_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Controls how long the public portion of a signing key will be available for verification after being rotated. Uses duration format strings.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcKey",
        "verb": "POST",
        "path": "identity/oidc/key/{name}",
        "body": [
          "algorithm",
          "allowed_client_ids",
          "rotation_period",
          "verification_ttl",
        ],
        "open": [],
      }),
    },
    readOidcKey: {
      description: "Read a named key: GET /identity/oidc/key/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the key."),
        ...common,
      }),
      execute: run({
        "name": "readOidcKey",
        "verb": "GET",
        "path": "identity/oidc/key/{name}",
      }),
    },
    deleteOidcKey: {
      description:
        "Delete a named key: DELETE /identity/oidc/key/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the key."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteOidcKey",
        "verb": "DELETE",
        "path": "identity/oidc/key/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    listOidcKey: {
      description: "List named keys: LIST /identity/oidc/key.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listOidcKey",
        "verb": "LIST",
        "path": "identity/oidc/key",
      }),
    },
    oidcKeyRotate: {
      description: "Rotate a named key: POST /identity/oidc/key/:name/rotate.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the key to be rotated."),
        verification_ttl: z.union([z.string(), z.number()]).optional().describe(
          "Controls how long the public portion of the key will be available for verification after being rotated. Setting verification_ttl here will override the verification_ttl set on the key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "oidcKeyRotate",
        "verb": "POST",
        "path": "identity/oidc/key/{name}/rotate",
        "body": ["verification_ttl"],
        "open": [],
      }),
    },
    writeOidcRole: {
      description: "Create or update a role: POST /identity/oidc/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the role."),
        client_id: z.string().optional().describe(
          "Optional client ID. A random ID will be generated if left unset.",
        ),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "A configured named key, the key must already exist.",
        ),
        template: z.string().optional().describe(
          '<a name="template"></a> - The template string to use for generating tokens. This may be in stringified JSON or base64 format.',
        ),
        ttl: z.union([z.string(), z.number()]).optional().describe(
          "TTL of the tokens generated against the role. Uses duration format strings.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeOidcRole",
        "verb": "POST",
        "path": "identity/oidc/role/{name}",
        "body": ["client_id", "key", "template", "ttl"],
        "open": [],
        "hidden": ["key"],
      }),
    },
    readOidcRole: {
      description: "Read a role: GET /identity/oidc/role/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "readOidcRole",
        "verb": "GET",
        "path": "identity/oidc/role/{name}",
      }),
    },
    deleteOidcRole: {
      description: "Delete a role: DELETE /identity/oidc/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "deleteOidcRole",
        "verb": "DELETE",
        "path": "identity/oidc/role/{name}",
        "open": [],
      }),
    },
    listOidcRole: {
      description: "List roles: LIST /identity/oidc/role.",
      kind: "list" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "listOidcRole",
        "verb": "LIST",
        "path": "identity/oidc/role",
      }),
    },
    readOidcToken: {
      description:
        "Generate a signed ID token: GET /identity/oidc/token/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the role against which to generate a signed ID token",
        ),
        ...common,
      }),
      execute: run({
        "name": "readOidcToken",
        "verb": "GET",
        "path": "identity/oidc/token/{name}",
        "acts": true,
      }),
    },
    oidcIntrospect: {
      description:
        "Introspect a signed ID token: POST /identity/oidc/introspect.",
      kind: "action" as const,
      arguments: z.object({
        client_id: z.string().optional().describe(
          "Specifying the client ID additionally requires the token to contain a matching aud claim",
        ),
        token: z.string().meta({ sensitive: true }).optional().describe(
          "A signed OIDC compliant ID token",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "oidcIntrospect",
        "verb": "POST",
        "path": "identity/oidc/introspect",
        "body": ["client_id", "token"],
        "hidden": ["token"],
      }),
    },
    readOidcWellKnownOpenidConfiguration: {
      description:
        "Read .well-known configurations: GET /identity/oidc/.well-known/openid-configuration.",
      kind: "read" as const,
      arguments: z.object({ ...common }),
      execute: run({
        "name": "readOidcWellKnownOpenidConfiguration",
        "verb": "GET",
        "path": "identity/oidc/.well-known/openid-configuration",
        "anonymous": true,
      }),
    },
  },
};
