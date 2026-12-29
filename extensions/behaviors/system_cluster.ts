/**
 * `@mimor/openbao/system/cluster` works on the servers themselves: initialising, sealing, health, the leader and raft storage.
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

/** Behavior definition of `@mimor/openbao/system/cluster`. */
export const behavior = {
  type: "@mimor/openbao/system/cluster",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    readHaStatus: {
      description: "HA status: GET /sys/ha-status.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readHaStatus",
        "verb": "GET",
        "path": "sys/ha-status",
      }),
    },
    checkHealth: {
      description: "Read health information: HEAD /sys/health.",
      kind: "read" as const,
      arguments: z.object({
        standbyok: z.boolean().optional().describe(
          "Specifies if being a standby should still return the active status code instead of the standby status code. This is useful when OpenBao is behind a non-configurable load balancer that just wants a 200-level response.",
        ),
        activecode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for an active node.",
        ),
        standbycode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a standby node.",
        ),
        sealedcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a sealed node.",
        ),
        uninitcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a uninitialized node.",
        ),
        ...common,
      }),
      execute: run({
        "name": "checkHealth",
        "verb": "HEAD",
        "path": "sys/health",
        "query": [
          "standbyok",
          "activecode",
          "standbycode",
          "sealedcode",
          "uninitcode",
        ],
        "anonymous": true,
        "answers": [429, 472, 473, 501, 503],
        "statuses": ["activecode", "standbycode", "sealedcode", "uninitcode"],
      }),
    },
    readHealth: {
      description: "Read health information: GET /sys/health.",
      kind: "read" as const,
      arguments: z.object({
        standbyok: z.boolean().optional().describe(
          "Specifies if being a standby should still return the active status code instead of the standby status code. This is useful when OpenBao is behind a non-configurable load balancer that just wants a 200-level response.",
        ),
        activecode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for an active node.",
        ),
        standbycode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a standby node.",
        ),
        sealedcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a sealed node.",
        ),
        uninitcode: z.number().int().optional().describe(
          "Specifies the status code that should be returned for a uninitialized node.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readHealth",
        "verb": "GET",
        "path": "sys/health",
        "query": [
          "standbyok",
          "activecode",
          "standbycode",
          "sealedcode",
          "uninitcode",
        ],
        "anonymous": true,
        "answers": [429, 472, 473, 501, 503],
        "statuses": ["activecode", "standbycode", "sealedcode", "uninitcode"],
      }),
    },
    readInit: {
      description: "Read initialization status: GET /sys/init.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readInit",
        "verb": "GET",
        "path": "sys/init",
        "anonymous": true,
      }),
    },
    writeInit: {
      description: "Start initialization: POST /sys/init. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        recovery_pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output recovery keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as recovery_shares. This is only available when using Auto Unseal.",
        ),
        recovery_shares: z.number().int().optional().describe(
          "Specifies the number of shares to split the recovery key into. This is only available when using Auto Unseal.",
        ),
        recovery_threshold: z.number().int().optional().describe(
          "Specifies the number of shares required to reconstruct the recovery key. This must be less than or equal to recovery_shares. This is only available when using Auto Unseal.",
        ),
        // swamp-quality-ignore credentials-sensitive-field: a public key
        root_token_pgp_key: z.string().optional().describe(
          "Specifies a PGP public key used to encrypt the initial root token. The key must be base64-encoded from its original binary representation.",
        ),
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the root key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the root key. This must be less than or equal to secret_shares. Additionally, the following options are only supported using Auto Unseal:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeInit.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeInit",
        "verb": "POST",
        "path": "sys/init",
        "body": [
          "pgp_keys",
          "recovery_pgp_keys",
          "recovery_shares",
          "recovery_threshold",
          "root_token_pgp_key",
          "secret_shares",
          "secret_threshold",
        ],
        "open": [],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readLeader: {
      description: "Read leader status: GET /sys/leader.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readLeader",
        "verb": "GET",
        "path": "sys/leader",
        "anonymous": true,
      }),
    },
    readSealStatus: {
      description: "Seal status: GET /sys/seal-status.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readSealStatus",
        "verb": "GET",
        "path": "sys/seal-status",
        "anonymous": true,
      }),
    },
    seal: {
      description: "Seal: POST /sys/seal. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, seal.",
        ),
        ...common,
      }),
      execute: run({
        "name": "seal",
        "verb": "POST",
        "path": "sys/seal",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    stepDown: {
      description: "Step down leader: POST /sys/step-down. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, stepDown.",
        ),
        ...common,
      }),
      execute: run({
        "name": "stepDown",
        "verb": "POST",
        "path": "sys/step-down",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    storageRaftJoin: {
      description: "Join a raft cluster: POST /sys/storage/raft/join.",
      kind: "action" as const,
      arguments: z.object({
        leader_api_addr: z.string().optional().describe(
          "Documented as required. Address of the leader node in the Raft cluster to which this node is trying to join.",
        ),
        retry: z.boolean().optional().describe(
          "Retry joining the Raft cluster in case of failures.",
        ),
        leader_ca_cert: z.string().optional().describe(
          "CA certificate used to communicate with Raft's leader node.",
        ),
        leader_client_cert: z.string().optional().describe(
          "Client certificate used to communicate with Raft's leader node.",
        ),
        leader_client_key: z.string().meta({ sensitive: true }).optional()
          .describe("Client key used to communicate with Raft's leader node."),
        leader_tls_servername: z.string().optional().describe(
          "TLS servername to use when connecting with HTTPS. Should match one of the names in the DNS SANs of the remote server certificate.",
        ),
        auto_join: z.string().meta({ sensitive: true }).optional().describe(
          "Defines any cloud auto-join metadata. If supplied, OpenBao will attempt to automatically discover peers in addition to what can be provided via 'leader_api_addr'.",
        ),
        auto_join_scheme: z.string().optional().describe(
          "URI scheme to be used for auto_join.",
        ),
        auto_join_port: z.number().int().optional().describe(
          "Port to be used for auto_join.",
        ),
        non_voter: z.boolean().optional().describe(
          "If set, will make the server not participate in the Raft quorum, and have it only receive the data replication stream. This can be used to add read scalability to a cluster in cases where a high volume of reads to servers are needed. The default is false.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftJoin",
        "verb": "POST",
        "path": "sys/storage/raft/join",
        "body": [
          "leader_api_addr",
          "retry",
          "leader_ca_cert",
          "leader_client_cert",
          "leader_client_key",
          "leader_tls_servername",
          "auto_join",
          "auto_join_scheme",
          "auto_join_port",
          "non_voter",
        ],
        "open": [],
        "hidden": ["leader_client_key", "auto_join"],
        "anonymous": true,
      }),
    },
    readStorageRaftConfiguration: {
      description:
        "Read raft configuration: GET /sys/storage/raft/configuration.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readStorageRaftConfiguration",
        "verb": "GET",
        "path": "sys/storage/raft/configuration",
      }),
    },
    storageRaftRemovePeer: {
      description:
        "Remove a node from raft cluster: POST /sys/storage/raft/remove-peer. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        server_id: z.string().optional().describe("The server id."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat server_id.",
        ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftRemovePeer",
        "verb": "POST",
        "path": "sys/storage/raft/remove-peer",
        "body": ["server_id"],
        "open": [],
        "confirm": "server_id",
      }),
    },
    storageRaftPromote: {
      description:
        "Promote a node in the raft cluster: POST /sys/storage/raft/promote.",
      kind: "action" as const,
      arguments: z.object({
        server_id: z.string().optional().describe("The server id."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftPromote",
        "verb": "POST",
        "path": "sys/storage/raft/promote",
        "body": ["server_id"],
        "open": [],
      }),
    },
    storageRaftDemote: {
      description:
        "Demote a node in the raft cluster: POST /sys/storage/raft/demote.",
      kind: "action" as const,
      arguments: z.object({
        server_id: z.string().optional().describe("The server id."),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftDemote",
        "verb": "POST",
        "path": "sys/storage/raft/demote",
        "body": ["server_id"],
        "open": [],
      }),
    },
    readStorageRaftSnapshot: {
      description:
        "Take a snapshot of the raft cluster: GET /sys/storage/raft/snapshot.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readStorageRaftSnapshot",
        "verb": "GET",
        "path": "sys/storage/raft/snapshot",
        "file": true,
        "snapshot": true,
      }),
    },
    writeStorageRaftSnapshot: {
      description:
        "Restore raft using a snapshot: POST /sys/storage/raft/snapshot. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        file: z.string().describe("The file with the snapshot."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeStorageRaftSnapshot.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeStorageRaftSnapshot",
        "verb": "POST",
        "path": "sys/storage/raft/snapshot",
        "upload": "file",
        "open": [],
        "confirm": "",
      }),
    },
    writeStorageRaftSnapshotForce: {
      description:
        "Force restore raft using a snapshot: POST /sys/storage/raft/snapshot-force. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        file: z.string().describe("The file with the snapshot."),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeStorageRaftSnapshotForce.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeStorageRaftSnapshotForce",
        "verb": "POST",
        "path": "sys/storage/raft/snapshot-force",
        "upload": "file",
        "open": [],
        "confirm": "",
      }),
    },
    storageRaftBootstrap: {
      description:
        "Bootstrap an HA node: POST /sys/storage/raft/bootstrap. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, storageRaftBootstrap.",
        ),
        ...common,
      }),
      execute: run({
        "name": "storageRaftBootstrap",
        "verb": "POST",
        "path": "sys/storage/raft/bootstrap",
        "body": [],
        "open": [],
        "confirm": "",
        "anonymous": true,
      }),
    },
    readStorageRaftAutopilotState: {
      description: "Get cluster state: GET /sys/storage/raft/autopilot/state.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readStorageRaftAutopilotState",
        "verb": "GET",
        "path": "sys/storage/raft/autopilot/state",
      }),
    },
    readStorageRaftAutopilotConfiguration: {
      description:
        "Get configuration: GET /sys/storage/raft/autopilot/configuration.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readStorageRaftAutopilotConfiguration",
        "verb": "GET",
        "path": "sys/storage/raft/autopilot/configuration",
      }),
    },
    writeStorageRaftAutopilotConfiguration: {
      description:
        "Set configuration: POST /sys/storage/raft/autopilot/configuration.",
      kind: "action" as const,
      arguments: z.object({
        cleanup_dead_servers: z.boolean().optional().describe(
          "Controls whether to remove dead servers from the Raft peer list periodically or when a new server joins. This requires that min_quorum is also set.",
        ),
        dead_server_last_contact_threshold: z.union([z.string(), z.number()])
          .optional().describe(
            "Limit on the amount of time a server can go without leader contact before being considered failed. This takes effect only when cleanup_dead_servers is true. This can not be set to a value smaller than 1m.",
          ),
        last_contact_threshold: z.union([z.string(), z.number()]).optional()
          .describe(
            "Limit on the amount of time a server can go without leader contact before being considered unhealthy.",
          ),
        max_trailing_logs: z.number().int().optional().describe(
          "Amount of entries in the Raft Log that a server can be behind before being considered unhealthy.",
        ),
        min_quorum: z.number().int().optional().describe(
          "Minimum number of servers allowed in a cluster before autopilot can prune dead servers. This should at least be 3. Applicable only for voting nodes.",
        ),
        server_stabilization_time: z.union([z.string(), z.number()]).optional()
          .describe(
            "Minimum amount of time a server must be in a stable, healthy state before it can be added to the cluster.",
          ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeStorageRaftAutopilotConfiguration",
        "verb": "POST",
        "path": "sys/storage/raft/autopilot/configuration",
        "body": [
          "cleanup_dead_servers",
          "dead_server_last_contact_threshold",
          "last_contact_threshold",
          "max_trailing_logs",
          "min_quorum",
          "server_stabilization_time",
        ],
        "open": [],
      }),
    },
    unseal: {
      description: "Submit unseal key: POST /sys/unseal.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies a single root key share. This is required unless reset is true.",
        ),
        reset: z.boolean().optional().describe(
          "Specifies if previously-provided unseal keys are discarded and the unseal process is reset.",
        ),
        migrate: z.boolean().optional().describe(
          "Available in 1.0 - Used to migrate the seal from shamir to autoseal or autoseal to shamir. Must be provided on all unseal key calls.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "unseal",
        "verb": "POST",
        "path": "sys/unseal",
        "body": ["key", "reset", "migrate"],
        "hidden": ["key"],
        "anonymous": true,
      }),
    },
  },
};
