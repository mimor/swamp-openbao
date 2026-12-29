/**
 * `@mimor/openbao/cubbyhole` works on the private store of one token.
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

/** Behavior definition of `@mimor/openbao/cubbyhole`. */
export const behavior = {
  type: "@mimor/openbao/cubbyhole",
  version: "2026.12.28.8",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    readSecret: {
      description: "Read secret: GET /cubbyhole/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the secret to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readSecret",
        "verb": "GET",
        "path": "cubbyhole/{path...}",
        "open": [],
      }),
    },
    listSecret: {
      description: "List secrets: LIST /cubbyhole/:path.",
      kind: "list" as const,
      arguments: z.object({
        path: z.string().optional().describe(
          "Specifies the path of the secrets to list. This is specified as part of the URL. By default the top.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listSecret",
        "verb": "LIST",
        "path": "cubbyhole/{path...}?",
      }),
    },
    writeSecret: {
      description: "Create/Update secret: POST /cubbyhole/:path.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the secrets to create/update. This is specified as part of the URL.",
        ),
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("The secret: its fields and their values."),
        ...common,
      }),
      execute: run({
        "name": "writeSecret",
        "verb": "POST",
        "path": "cubbyhole/{path...}",
        "whole": "data",
        "open": [],
        "hidden": ["data"],
      }),
    },
    deleteSecret: {
      description: "Delete secret: DELETE /cubbyhole/:path. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        path: z.string().describe(
          "Specifies the path of the secret to delete. This is specified as part of the URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat path.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteSecret",
        "verb": "DELETE",
        "path": "cubbyhole/{path...}",
        "open": [],
        "confirm": "path",
      }),
    },
  },
};
