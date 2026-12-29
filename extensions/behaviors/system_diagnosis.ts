/**
 * `@mimor/openbao/system/diagnosis` works on what a server is doing: metrics, logs, profiles, counters and requests.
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

/** Behavior definition of `@mimor/openbao/system/diagnosis`. */
export const behavior = {
  type: "@mimor/openbao/system/diagnosis",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    readHostInfo: {
      description: "Collect host information: GET /sys/host-info.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readHostInfo",
        "verb": "GET",
        "path": "sys/host-info",
      }),
    },
    readInFlightReq: {
      description:
        "Collect In-Flight request information: GET /sys/in-flight-req.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInFlightReq",
        "verb": "GET",
        "path": "sys/in-flight-req",
      }),
    },
    readInternalInspectRequest: {
      description: "GET /sys/internal/inspect/request.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalInspectRequest",
        "verb": "GET",
        "path": "sys/internal/inspect/request",
        "open": [],
      }),
    },
    readInternalInspectRouterRoot: {
      description: "Root: GET /sys/internal/inspect/router/root.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalInspectRouterRoot",
        "verb": "GET",
        "path": "sys/internal/inspect/router/root",
      }),
    },
    readInternalInspectRouterUuid: {
      description: "Mount UUID cache: GET /sys/internal/inspect/router/uuid.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalInspectRouterUuid",
        "verb": "GET",
        "path": "sys/internal/inspect/router/uuid",
      }),
    },
    readInternalInspectRouterAccessor: {
      description:
        "Mount accessor cache: GET /sys/internal/inspect/router/accessor.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalInspectRouterAccessor",
        "verb": "GET",
        "path": "sys/internal/inspect/router/accessor",
      }),
    },
    readInternalInspectRouterStorage: {
      description:
        "Storage prefix tree: GET /sys/internal/inspect/router/storage.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalInspectRouterStorage",
        "verb": "GET",
        "path": "sys/internal/inspect/router/storage",
      }),
    },
    readInternalCountersEntities: {
      description: "Entities: GET /sys/internal/counters/entities.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalCountersEntities",
        "verb": "GET",
        "path": "sys/internal/counters/entities",
      }),
    },
    readInternalCountersTokens: {
      description: "Tokens: GET /sys/internal/counters/tokens.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalCountersTokens",
        "verb": "GET",
        "path": "sys/internal/counters/tokens",
      }),
    },
    readInternalSpecsOpenapi: {
      description: "Get OpenAPI document: GET /sys/internal/specs/openapi.",
      kind: "read" as const,
      arguments: z.object({
        generic_mount_paths: z.boolean().optional().describe(
          "Used to specify whether to use generic mount paths. If set, the mount paths will be replaced with a dynamic parameter: {mountPath}",
        ),
        ...common,
      }),
      execute: run({
        "name": "readInternalSpecsOpenapi",
        "verb": "GET",
        "path": "sys/internal/specs/openapi",
        "query": ["generic_mount_paths"],
      }),
    },
    readInternalUiMounts: {
      description: "Get available visible mounts: GET /sys/internal/ui/mounts.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalUiMounts",
        "verb": "GET",
        "path": "sys/internal/ui/mounts",
      }),
    },
    readInternalUiMountsByPath: {
      description:
        "Get single mount details: GET /sys/internal/ui/mounts/:path.",
      kind: "read" as const,
      arguments: z.object({
        path: z.string().describe("The path of the mount."),
        ...common,
      }),
      execute: run({
        "name": "readInternalUiMountsByPath",
        "verb": "GET",
        "path": "sys/internal/ui/mounts/{path...}",
      }),
    },
    readInternalUiNamespaces: {
      description: "Get namespaces: GET /sys/internal/ui/namespaces.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalUiNamespaces",
        "verb": "GET",
        "path": "sys/internal/ui/namespaces",
      }),
    },
    readInternalUiResultantAcl: {
      description: "Get resultant-acl: GET /sys/internal/ui/resultant-acl.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInternalUiResultantAcl",
        "verb": "GET",
        "path": "sys/internal/ui/resultant-acl",
      }),
    },
    readMetrics: {
      description: "Read telemetry metrics: GET /sys/metrics.",
      kind: "read" as const,
      arguments: z.object({
        format: z.string().optional().describe(
          "Specifies the format used for the returned metrics. The default metrics format is JSON. Setting format to prometheus will return the metrics in Prometheus format.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readMetrics",
        "verb": "GET",
        "path": "sys/metrics",
        "query": ["format"],
        "file": true,
      }),
    },
    readMonitor: {
      description: "Monitor system logs: GET /sys/monitor.",
      kind: "read" as const,
      arguments: z.object({
        log_format: z.string().optional().describe(
          'Specifies the log format to emit when streaming logs. Supported values are "standard" and "json". The default is standard, if not specified.',
        ),
        log_level: z.string().optional().describe(
          "Specifies the log level to use when streaming logs. This defaults to info if not specified.",
        ),
        seconds: z.number().int().min(1).max(3600).default(10).describe(
          "How long to listen.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readMonitor",
        "verb": "GET",
        "path": "sys/monitor",
        "query": ["log_format", "log_level"],
        "file": true,
        "endless": true,
      }),
    },
    readPprofIndex: {
      description: "Index: GET /sys/pprof/.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofIndex",
        "verb": "GET",
        "path": "sys/pprof/",
        "file": true,
      }),
    },
    readPprofAllocs: {
      description: "Allocs: GET /sys/pprof/allocs.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofAllocs",
        "verb": "GET",
        "path": "sys/pprof/allocs",
        "file": true,
      }),
    },
    readPprofBlock: {
      description: "Block: GET /sys/pprof/block.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofBlock",
        "verb": "GET",
        "path": "sys/pprof/block",
        "file": true,
      }),
    },
    readPprofCmdline: {
      description: "Cmdline: GET /sys/pprof/cmdline.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofCmdline",
        "verb": "GET",
        "path": "sys/pprof/cmdline",
        "file": true,
      }),
    },
    readPprofGoroutine: {
      description: "Goroutine: GET /sys/pprof/goroutine.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofGoroutine",
        "verb": "GET",
        "path": "sys/pprof/goroutine",
        "file": true,
      }),
    },
    readPprofHeap: {
      description: "Heap: GET /sys/pprof/heap.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofHeap",
        "verb": "GET",
        "path": "sys/pprof/heap",
        "file": true,
      }),
    },
    readPprofMutex: {
      description: "Mutex: GET /sys/pprof/mutex.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofMutex",
        "verb": "GET",
        "path": "sys/pprof/mutex",
        "file": true,
      }),
    },
    readPprofProfile: {
      description: "Profile: GET /sys/pprof/profile.",
      kind: "read" as const,
      arguments: z.object({
        seconds: z.number().int().optional().describe(
          "Specifies the duration to run the profiling command. This value is specified as a query parameter.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPprofProfile",
        "verb": "GET",
        "path": "sys/pprof/profile",
        "query": ["seconds"],
        "file": true,
      }),
    },
    readPprofSymbol: {
      description: "Symbol: GET /sys/pprof/symbol.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofSymbol",
        "verb": "GET",
        "path": "sys/pprof/symbol",
        "file": true,
      }),
    },
    readPprofThreadcreate: {
      description: "Threadcreate: GET /sys/pprof/threadcreate.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readPprofThreadcreate",
        "verb": "GET",
        "path": "sys/pprof/threadcreate",
        "file": true,
      }),
    },
    readPprofTrace: {
      description: "Trace: GET /sys/pprof/trace.",
      kind: "read" as const,
      arguments: z.object({
        seconds: z.number().int().optional().describe(
          "Specifies the duration to run the tracing command. This value is specified as a query parameter.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readPprofTrace",
        "verb": "GET",
        "path": "sys/pprof/trace",
        "query": ["seconds"],
        "file": true,
      }),
    },
    listVersionHistory: {
      description: "Read version history: LIST /sys/version-history.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listVersionHistory",
        "verb": "LIST",
        "path": "sys/version-history",
      }),
    },
  },
};
