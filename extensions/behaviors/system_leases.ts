/**
 * `@mimor/openbao/system/leases` works on leases and wrapped answers.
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

/** Behavior definition of `@mimor/openbao/system/leases`. */
export const behavior = {
  type: "@mimor/openbao/system/leases",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    leasesLookup: {
      description: "Read lease: POST /sys/leases/lookup.",
      kind: "action" as const,
      arguments: z.object({
        lease_id: z.string().optional().describe(
          "Documented as required. Specifies the ID of the lease to lookup.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesLookup",
        "verb": "POST",
        "path": "sys/leases/lookup",
        "body": ["lease_id"],
      }),
    },
    listLeasesLookup: {
      description: "List leases: LIST /sys/leases/lookup/:prefix.",
      kind: "list" as const,
      arguments: z.object({
        prefix: z.string().optional().describe(
          'The path to list leases under. Example: "aws/creds/deploy" By default the top.',
        ),
        ...common,
      }),
      execute: run({
        "name": "listLeasesLookup",
        "verb": "LIST",
        "path": "sys/leases/lookup/{prefix...}?",
      }),
    },
    leasesRenew: {
      description: "Renew lease: POST /sys/leases/renew.",
      kind: "action" as const,
      arguments: z.object({
        increment: z.union([z.string(), z.number()]).optional().describe(
          "Specifies the requested amount of time (in seconds) to extend the lease.",
        ),
        lease_id: z.string().optional().describe(
          "Documented as required. Specifies the ID of the lease to extend. This parameter can either be specified in a json request, as shown below, or provided as a path parameter to the endpoint, like /sys/leases/revoke/:lease_id. If both are provided, the leaseID in the request json takes precedence.",
        ),
        url_lease_id: z.string().optional().describe(
          "The lease identifier to renew. This is included with a lease.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesRenew",
        "verb": "POST",
        "path": "sys/leases/renew",
        "body": ["increment", "lease_id", "url_lease_id"],
      }),
    },
    leasesRevoke: {
      description: "Revoke lease: POST /sys/leases/revoke.",
      kind: "action" as const,
      arguments: z.object({
        lease_id: z.string().optional().describe(
          "Documented as required. Specifies the ID of the lease to revoke. This parameter can either be specified in a json request, as shown below, or provided as a path parameter to the endpoint, like /sys/leases/revoke/:lease_id. If both are provided, the leaseID in the request json takes precedence.",
        ),
        sync: z.boolean().optional().describe(
          "Instead of the default behaviour of queueing the lease revocation, sync=true will revoke the lease immediately and only return once complete.",
        ),
        url_lease_id: z.string().optional().describe(
          "The lease identifier to renew. This is included with a lease.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesRevoke",
        "verb": "POST",
        "path": "sys/leases/revoke",
        "body": ["lease_id", "sync", "url_lease_id"],
        "open": [],
      }),
    },
    leasesRevokeForce: {
      description:
        "Revoke force: POST /sys/leases/revoke-force/:prefix. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        prefix: z.string().describe(
          "Specifies the prefix to revoke. This is specified as part of the URL.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat prefix.",
        ),
        ...common,
      }),
      execute: run({
        "name": "leasesRevokeForce",
        "verb": "POST",
        "path": "sys/leases/revoke-force/{prefix...}",
        "body": [],
        "open": [],
        "confirm": "prefix",
      }),
    },
    leasesRevokePrefix: {
      description:
        "Revoke prefix: POST /sys/leases/revoke-prefix/:prefix. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        prefix: z.string().describe(
          "Specifies the prefix to revoke. This is specified as part of the URL.",
        ),
        sync: z.boolean().optional().describe(
          "Instead of the default behaviour of queueing the lease revocations, sync=true will revoke the leases immediately and only return once complete.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat prefix.",
        ),
        ...common,
      }),
      execute: run({
        "name": "leasesRevokePrefix",
        "verb": "POST",
        "path": "sys/leases/revoke-prefix/{prefix...}",
        "body": ["sync"],
        "open": [],
        "confirm": "prefix",
      }),
    },
    leasesTidy: {
      description: "Tidy leases: POST /sys/leases/tidy.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "leasesTidy",
        "verb": "POST",
        "path": "sys/leases/tidy",
        "body": [],
        "open": [],
      }),
    },
    readLeasesCount: {
      description: "Parameters: GET /sys/leases/count.",
      kind: "read" as const,
      arguments: z.object({
        type: z.string().optional().describe(
          "Documented as required. Specifies the type of lease.",
        ),
        include_child_namespaces: z.boolean().optional().describe(
          "Specifies if leases in child namespaces should be included in the result. | Method | Path | | :----- | :------------------ | | GET | /sys/leases/count |",
        ),
        ...common,
      }),
      execute: run({
        "name": "readLeasesCount",
        "verb": "GET",
        "path": "sys/leases/count",
        "query": ["type", "include_child_namespaces"],
      }),
    },
    readLeases: {
      description: "Parameters: GET /sys/leases.",
      kind: "read" as const,
      arguments: z.object({
        type: z.string().optional().describe(
          "Documented as required. Specifies the type of lease.",
        ),
        include_child_namespaces: z.boolean().optional().describe(
          "Specifies if leases in child namespaces should be included in the result",
        ),
        limit: z.string().optional().describe(
          "Specifies the maximum number of leases to return in a request. To return all results, set to none. If not set, this API will return a maximum of 10,000 leases. If not set to none and there exist more leases than limit, the response will include a warning.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readLeases",
        "verb": "GET",
        "path": "sys/leases",
        "query": ["type", "include_child_namespaces", "limit"],
      }),
    },
    wrappingLookup: {
      description: "Wrapping lookup: POST /sys/wrapping/lookup.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the wrapping token ID.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "wrappingLookup",
        "verb": "POST",
        "path": "sys/wrapping/lookup",
        "body": ["token"],
        "hidden": ["token"],
        "anonymous": true,
      }),
    },
    wrappingRewrap: {
      description: "Wrapping rewrap: POST /sys/wrapping/rewrap.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the wrapping token ID.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "wrappingRewrap",
        "verb": "POST",
        "path": "sys/wrapping/rewrap",
        "body": ["token"],
        "hidden": ["token"],
        "once": true,
      }),
    },
    wrappingUnwrap: {
      description: "Wrapping unwrap: POST /sys/wrapping/unwrap.",
      kind: "action" as const,
      arguments: z.object({
        token: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the wrapping token ID. This is required if the client token is not the wrapping token. Do not use the wrapping token in both locations.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "wrappingUnwrap",
        "verb": "POST",
        "path": "sys/wrapping/unwrap",
        "body": ["token"],
        "open": [],
        "hidden": ["token"],
        "once": true,
        "file": [
          "application/pkix-",
          "application/pem-certificate-chain",
          "application/x-pem-file",
          "application/ocsp-response",
          "text/plain",
        ],
      }),
    },
    wrappingWrap: {
      description: "Wrapping wrap: POST /sys/wrapping/wrap.",
      kind: "action" as const,
      arguments: z.object({
        data: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe("What to wrap: its fields and their values."),
        ...common,
      }),
      execute: run({
        "name": "wrappingWrap",
        "verb": "POST",
        "path": "sys/wrapping/wrap",
        "whole": "data",
        "hidden": ["data"],
      }),
    },
  },
};
