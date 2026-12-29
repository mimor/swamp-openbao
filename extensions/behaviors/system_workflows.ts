/**
 * `@mimor/openbao/system/workflows` works on workflows, which run several requests as one.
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

/** Behavior definition of `@mimor/openbao/system/workflows`. */
export const behavior = {
  type: "@mimor/openbao/system/workflows",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    listManage: {
      description: "List workflows: LIST /sys/workflows/manage.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listManage",
        "verb": "LIST",
        "path": "sys/workflows/manage",
      }),
    },
    listManageByPrefix: {
      description: "List workflows: LIST /sys/workflows/manage/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(" By default the top."),
        ...common,
      }),
      execute: run({
        "name": "listManageByPrefix",
        "verb": "LIST",
        "path": "sys/workflows/manage/{prefix...}?",
      }),
    },
    readManage: {
      description: "Read workflow: GET /sys/workflows/manage/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to retrieve. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readManage",
        "verb": "GET",
        "path": "sys/workflows/manage/{path...}",
      }),
    },
    writeManage: {
      description:
        "Create/Update workflow: POST /sys/workflows/manage/:path. Replaces the whole of it: what is left out goes back to its default.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL.",
        ),
        allow_unauthenticated: z.boolean().optional().describe(
          "Specifies if this workflow is allowed to be executed by unauthenticated users. Requires setting the allow_unauthenticated_workflows configuration option.",
        ),
        cas: z.number().int().optional().describe(
          "Last version number for modifications. Set to -1 for creation of a new workflow. cas is required if cas_required=true is set.",
        ),
        cas_required: z.boolean().optional().describe(
          "Whether check-and-set semantics are required to update this workflow.",
        ),
        description: z.string().optional().describe(
          "Textual description of this workflow for operators.",
        ),
        workflow: z.string().optional().describe(
          "Documented as required. Specifies the workflow document. Like all HCL documents, this can be alternatively JSON encoded.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeManage",
        "verb": "POST",
        "path": "sys/workflows/manage/{path...}",
        "body": [
          "allow_unauthenticated",
          "cas",
          "cas_required",
          "description",
          "workflow",
        ],
      }),
    },
    deleteManage: {
      description: "Delete workflow: DELETE /sys/workflows/manage/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to delete. This is specified as part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteManage",
        "verb": "DELETE",
        "path": "sys/workflows/manage/{path...}",
        "open": [],
      }),
    },
    execute: {
      description: "Execute workflows: POST /sys/workflows/execute/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL. Other workflows parameters are defined by the author.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The input of the workflow."),
        ...common,
      }),
      execute: run({
        "name": "execute",
        "verb": "POST",
        "path": "sys/workflows/execute/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
      }),
    },
    unauthedExecute: {
      description:
        "Execute workflows: POST /sys/workflows/unauthed-execute/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL. Other workflows parameters are defined by the author.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The input of the workflow."),
        ...common,
      }),
      execute: run({
        "name": "unauthedExecute",
        "verb": "POST",
        "path": "sys/workflows/unauthed-execute/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
        "anonymous": true,
      }),
    },
    trace: {
      description: "Execute workflows: POST /sys/workflows/trace/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the workflow to create. This is specified as part of the request URL. Other workflows parameters are defined by the author.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The input of the workflow."),
        ...common,
      }),
      execute: run({
        "name": "trace",
        "verb": "POST",
        "path": "sys/workflows/trace/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
      }),
    },
  },
};
