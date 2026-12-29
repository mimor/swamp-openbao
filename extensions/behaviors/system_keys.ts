/**
 * `@mimor/openbao/system/keys` works on the server's own keys: rekeying, rotation, and new root and recovery tokens.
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

/** Behavior definition of `@mimor/openbao/system/keys`. */
export const behavior = {
  type: "@mimor/openbao/system/keys",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    decodeToken: {
      description: "POST /sys/decode-token.",
      kind: "action" as const,
      arguments: z.object({
        encoded_token: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the encoded token.",
        ),
        otp: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the otp code for decode.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "decodeToken",
        "verb": "POST",
        "path": "sys/decode-token",
        "body": ["encoded_token", "otp"],
        "closed": ["token"],
        "hidden": ["encoded_token", "otp"],
        "anonymous": true,
      }),
    },
    readGenerateRecoveryTokenAttempt: {
      description:
        "Read recovery token generation progress: GET /sys/generate-recovery-token/attempt.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readGenerateRecoveryTokenAttempt",
        "verb": "GET",
        "path": "sys/generate-recovery-token/attempt",
        "closed": ["encoded_token", "encoded_root_token", "otp"],
        "anonymous": true,
      }),
    },
    writeGenerateRecoveryTokenAttempt: {
      description:
        "Start recovery token generation: POST /sys/generate-recovery-token/attempt.",
      kind: "action" as const,
      arguments: z.object({
        pgp_key: z.string().optional().describe(
          "Specifies a base64-encoded PGP public key. The raw bytes of the token will be encrypted with this value before being returned to the final unseal key provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGenerateRecoveryTokenAttempt",
        "verb": "POST",
        "path": "sys/generate-recovery-token/attempt",
        "body": ["pgp_key"],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
        "anonymous": true,
      }),
    },
    deleteGenerateRecoveryTokenAttempt: {
      description:
        "Cancel recovery token generation: DELETE /sys/generate-recovery-token/attempt.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteGenerateRecoveryTokenAttempt",
        "verb": "DELETE",
        "path": "sys/generate-recovery-token/attempt",
        "open": [],
        "anonymous": true,
      }),
    },
    generateRecoveryTokenUpdate: {
      description:
        "Provide key share to generate recovery token: POST /sys/generate-recovery-token/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root key share.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the attempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, generateRecoveryTokenUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "generateRecoveryTokenUpdate",
        "verb": "POST",
        "path": "sys/generate-recovery-token/update",
        "body": ["key", "nonce"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readGenerateRootTokenAttempt: {
      description:
        "Read root token generation progress: GET /sys/generate-root-token/attempt.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readGenerateRootTokenAttempt",
        "verb": "GET",
        "path": "sys/generate-root-token/attempt",
        "closed": ["encoded_token", "encoded_root_token", "otp"],
      }),
    },
    writeGenerateRootTokenAttempt: {
      description:
        "Start root token generation: POST /sys/generate-root-token/attempt.",
      kind: "action" as const,
      arguments: z.object({
        otp: z.string().meta({ sensitive: true }).optional().describe(
          "One-time password for encoding the root token.",
        ),
        pgp_key: z.string().optional().describe(
          "Specifies a base64-encoded PGP public key. The raw bytes of the token will be encrypted with this value before being returned to the final unseal key provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGenerateRootTokenAttempt",
        "verb": "POST",
        "path": "sys/generate-root-token/attempt",
        "body": ["otp", "pgp_key"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["otp"],
        "once": true,
      }),
    },
    deleteGenerateRootTokenAttempt: {
      description:
        "Cancel root token generation: DELETE /sys/generate-root-token/attempt.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteGenerateRootTokenAttempt",
        "verb": "DELETE",
        "path": "sys/generate-root-token/attempt",
        "open": [],
      }),
    },
    generateRootTokenUpdate: {
      description:
        "Provide key share to generate root token: POST /sys/generate-root-token/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root key share.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the attempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, generateRootTokenUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "generateRootTokenUpdate",
        "verb": "POST",
        "path": "sys/generate-root-token/update",
        "body": ["key", "nonce"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
      }),
    },
    readGenerateRootAttempt: {
      description:
        "Read root generation progress: GET /sys/generate-root/attempt.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readGenerateRootAttempt",
        "verb": "GET",
        "path": "sys/generate-root/attempt",
        "closed": ["encoded_token", "encoded_root_token", "otp"],
        "anonymous": true,
      }),
    },
    writeGenerateRootAttempt: {
      description:
        "Start root token generation: POST /sys/generate-root/attempt.",
      kind: "action" as const,
      arguments: z.object({
        pgp_key: z.string().optional().describe(
          "Specifies a base64-encoded PGP public key. The raw bytes of the token will be encrypted with this value before being returned to the final unseal key provider.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeGenerateRootAttempt",
        "verb": "POST",
        "path": "sys/generate-root/attempt",
        "body": ["pgp_key"],
        "closed": ["private_key", "encoded_token", "otp"],
        "once": true,
        "anonymous": true,
      }),
    },
    deleteGenerateRootAttempt: {
      description: "Cancel root generation: DELETE /sys/generate-root/attempt.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteGenerateRootAttempt",
        "verb": "DELETE",
        "path": "sys/generate-root/attempt",
        "open": [],
        "anonymous": true,
      }),
    },
    generateRootUpdate: {
      description:
        "Provide key share to generate root: POST /sys/generate-root/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root key share.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the attempt.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, generateRootUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "generateRootUpdate",
        "verb": "POST",
        "path": "sys/generate-root/update",
        "body": ["key", "nonce"],
        "closed": ["private_key", "encoded_token", "otp"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readKeyStatus: {
      description: "Get encryption key status: GET /sys/key-status.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readKeyStatus",
        "verb": "GET",
        "path": "sys/key-status",
      }),
    },
    readRekeyRecoveryKeyInit: {
      description: "Read rekey progress: GET /sys/rekey-recovery-key/init.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRekeyRecoveryKeyInit",
        "verb": "GET",
        "path": "sys/rekey-recovery-key/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    writeRekeyRecoveryKeyInit: {
      description: "Start rekey: POST /sys/rekey-recovery-key/init.",
      kind: "action" as const,
      arguments: z.object({
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the recovery key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the recovery key. This must be less than or equal to secret_shares.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output recovery key shares. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        backup: z.boolean().optional().describe(
          "Specifies if using PGP-encrypted keys, whether OpenBao should also store a plaintext backup of the PGP-encrypted keys at core/recovery-keys-backup in the physical storage backend. These can then be retrieved and removed via the sys/rekey-recovery-key/backup endpoint.",
        ),
        require_verification: z.boolean().optional().describe(
          "This turns on verification functionality. When verification is turned on, after successful authorization with the current unseal keys, the new unseal keys are returned but the recovery key is not actually rotated. The new keys must be provided to authorize the actual rotation of the key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRekeyRecoveryKeyInit",
        "verb": "POST",
        "path": "sys/rekey-recovery-key/init",
        "body": [
          "secret_shares",
          "secret_threshold",
          "pgp_keys",
          "backup",
          "require_verification",
        ],
        "closed": ["keys", "keys_base64"],
        "hidden": ["backup"],
        "anonymous": true,
      }),
    },
    deleteRekeyRecoveryKeyInit: {
      description: "Cancel rekey: DELETE /sys/rekey-recovery-key/init.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyRecoveryKeyInit",
        "verb": "DELETE",
        "path": "sys/rekey-recovery-key/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    readRekeyRecoveryKeyBackup: {
      description: "Read backup key: GET /sys/rekey/recovery-key-backup.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRekeyRecoveryKeyBackup",
        "verb": "GET",
        "path": "sys/rekey/recovery-key-backup",
        "closed": ["keys", "keys_base64"],
      }),
    },
    deleteRekeyRecoveryKeyBackup: {
      description:
        "Delete backup key: DELETE /sys/rekey/recovery-key-backup. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, deleteRekeyRecoveryKeyBackup.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyRecoveryKeyBackup",
        "verb": "DELETE",
        "path": "sys/rekey/recovery-key-backup",
        "closed": ["keys", "keys_base64"],
        "confirm": "",
      }),
    },
    rekeyRecoveryKeyUpdate: {
      description:
        "Submit key: POST /sys/rekey-recovery-key/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single recovery share key.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyRecoveryKeyUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyRecoveryKeyUpdate",
        "verb": "POST",
        "path": "sys/rekey-recovery-key/update",
        "body": ["key", "nonce"],
        "closed": ["keys", "keys_base64"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readRekeyRecoveryKeyVerify: {
      description:
        "Read rekey recovery key verification progress: GET /sys/rekey-recovery-key/verify.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRekeyRecoveryKeyVerify",
        "verb": "GET",
        "path": "sys/rekey-recovery-key/verify",
        "anonymous": true,
      }),
    },
    deleteRekeyRecoveryKeyVerify: {
      description:
        "Cancel rekey verification: DELETE /sys/rekey-recovery-key/verify.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyRecoveryKeyVerify",
        "verb": "DELETE",
        "path": "sys/rekey-recovery-key/verify",
        "anonymous": true,
      }),
    },
    rekeyRecoveryKeyVerify: {
      description:
        "Submit verification key: POST /sys/rekey-recovery-key/verify. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single recovery share key from the new set of shares.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey verification operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyRecoveryKeyVerify.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyRecoveryKeyVerify",
        "verb": "POST",
        "path": "sys/rekey-recovery-key/verify",
        "body": ["key", "nonce"],
        "hidden": ["key"],
        "confirm": "",
        "anonymous": true,
      }),
    },
    readRekeyInit: {
      description: "Read rekey progress: GET /sys/rekey/init.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRekeyInit",
        "verb": "GET",
        "path": "sys/rekey/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    writeRekeyInit: {
      description: "Start rekey: POST /sys/rekey/init.",
      kind: "action" as const,
      arguments: z.object({
        backup: z.boolean().optional().describe(
          "Specifies if using PGP-encrypted keys, whether OpenBao should also store a plaintext backup of the PGP-encrypted keys at core/unseal-keys-backup in the physical storage backend. These can then be retrieved and removed via the sys/rekey/backup endpoint.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        require_verification: z.boolean().optional().describe(
          "This turns on verification functionality. When verification is turned on, after successful authorization with the current unseal keys, the new unseal keys are returned but the root key is not actually rotated. The new keys must be provided to authorize the actual rotation of the root key.",
        ),
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the root key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the root key. This must be less than or equal to secret_shares.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRekeyInit",
        "verb": "POST",
        "path": "sys/rekey/init",
        "body": [
          "backup",
          "pgp_keys",
          "require_verification",
          "secret_shares",
          "secret_threshold",
        ],
        "closed": ["keys", "keys_base64"],
        "hidden": ["backup"],
        "anonymous": true,
      }),
    },
    deleteRekeyInit: {
      description: "Cancel rekey: DELETE /sys/rekey/init.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyInit",
        "verb": "DELETE",
        "path": "sys/rekey/init",
        "closed": ["keys", "keys_base64"],
        "anonymous": true,
      }),
    },
    readRekeyBackup: {
      description: "Read backup key: GET /sys/rekey/backup.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRekeyBackup",
        "verb": "GET",
        "path": "sys/rekey/backup",
        "closed": ["keys", "keys_base64"],
      }),
    },
    deleteRekeyBackup: {
      description:
        "Delete backup key: DELETE /sys/rekey/backup. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, deleteRekeyBackup.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyBackup",
        "verb": "DELETE",
        "path": "sys/rekey/backup",
        "closed": ["keys", "keys_base64"],
        "confirm": "",
      }),
    },
    rekeyUpdate: {
      description: "Submit key: POST /sys/rekey/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyUpdate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyUpdate",
        "verb": "POST",
        "path": "sys/rekey/update",
        "body": ["key", "nonce"],
        "closed": ["keys", "keys_base64"],
        "hidden": ["key"],
        "confirm": "",
        "once": true,
        "anonymous": true,
      }),
    },
    readRekeyVerify: {
      description: "Read rekey verification progress: GET /sys/rekey/verify.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRekeyVerify",
        "verb": "GET",
        "path": "sys/rekey/verify",
        "anonymous": true,
      }),
    },
    deleteRekeyVerify: {
      description: "Cancel rekey verification: DELETE /sys/rekey/verify.",
      kind: "action" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "deleteRekeyVerify",
        "verb": "DELETE",
        "path": "sys/rekey/verify",
        "anonymous": true,
      }),
    },
    rekeyVerify: {
      description:
        "Submit verification key: POST /sys/rekey/verify. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key from the new set of shares.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rekey verification operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rekeyVerify.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rekeyVerify",
        "verb": "POST",
        "path": "sys/rekey/verify",
        "body": ["key", "nonce"],
        "hidden": ["key"],
        "confirm": "",
        "anonymous": true,
      }),
    },
    readRotateBackup: {
      description: "GET /sys/rotate/(root|recovery)/backup.",
      kind: "read" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRotateBackup",
        "verb": "GET",
        "path": "sys/rotate/{which}/backup",
        "closed": ["keys", "keys_base64"],
      }),
    },
    deleteRotateBackup: {
      description:
        "Delete backup key: DELETE /sys/rotate/(root|recovery)/backup. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat which.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRotateBackup",
        "verb": "DELETE",
        "path": "sys/rotate/{which}/backup",
        "closed": ["keys", "keys_base64"],
        "confirm": "which",
      }),
    },
    readRotateInit: {
      description:
        "Read rotation progress: GET /sys/rotate/(root|recovery)/init.",
      kind: "read" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRotateInit",
        "verb": "GET",
        "path": "sys/rotate/{which}/init",
        "closed": ["keys", "keys_base64"],
      }),
    },
    writeRotateInit: {
      description: "Start rotation: POST /sys/rotate/(root|recovery)/init.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        secret_shares: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares to split the root key into.",
        ),
        secret_threshold: z.number().int().optional().describe(
          "Documented as required. Specifies the number of shares required to reconstruct the root key. This must be less than or equal to secret_shares.",
        ),
        pgp_keys: z.array(z.string()).optional().describe(
          "Specifies an array of PGP public keys used to encrypt the output unseal keys. Ordering is preserved. The keys must be base64-encoded from their original binary representation. The size of this array must be the same as secret_shares.",
        ),
        backup: z.boolean().optional().describe(
          "Specifies if using PGP-encrypted keys, whether OpenBao should also store a plaintext backup of the PGP-encrypted keys at core/unseal-keys-backup (or core/recovery-keys-backup) in the physical storage backend.",
        ),
        require_verification: z.boolean().optional().describe(
          "Specifies usage of verification functionality. When verification is turned on, after successful authorization with the current unseal keys, the new unseal keys are returned but the root key is not actually rotated. The new keys must be provided to authorize the actual rotation of the root key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateInit",
        "verb": "POST",
        "path": "sys/rotate/{which}/init",
        "body": [
          "secret_shares",
          "secret_threshold",
          "pgp_keys",
          "backup",
          "require_verification",
        ],
        "closed": ["keys", "keys_base64"],
        "hidden": ["backup"],
        "once": true,
      }),
    },
    deleteRotateInit: {
      description: "Cancel rotation: DELETE /sys/rotate/(root|recovery)/init.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRotateInit",
        "verb": "DELETE",
        "path": "sys/rotate/{which}/init",
        "closed": ["keys", "keys_base64"],
      }),
    },
    writeRotateKeyringConfig: {
      description:
        "Create or update the auto rotation configuration: POST /sys/rotate/keyring/config.",
      kind: "action" as const,
      arguments: z.object({
        enabled: z.boolean().optional().describe(
          "If set to false, automatic rotations will not be performed. Tracking of encryption counts will continue.",
        ),
        interval: z.union([z.string(), z.number()]).optional().describe(
          "If set, the age of the active key at which an automatic rotation is triggered. Specified as a Go duration string (e.g. 4320h), the value must be at least 24 hours.",
        ),
        max_operations: z.number().int().optional().describe(
          "Specify the limit of encryptions after which the key will be automatically rotated. The number must be between 1,000,000 and the default.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateKeyringConfig",
        "verb": "POST",
        "path": "sys/rotate/keyring/config",
        "body": ["enabled", "interval", "max_operations"],
        "open": [],
      }),
    },
    writeRotateConfig: {
      description:
        "Create or update the auto rotation configuration: POST /sys/rotate/config.",
      kind: "action" as const,
      arguments: z.object({
        enabled: z.boolean().optional().describe(
          "If set to false, automatic rotations will not be performed. Tracking of encryption counts will continue.",
        ),
        interval: z.union([z.string(), z.number()]).optional().describe(
          "If set, the age of the active key at which an automatic rotation is triggered. Specified as a Go duration string (e.g. 4320h), the value must be at least 24 hours.",
        ),
        max_operations: z.number().int().optional().describe(
          "Specify the limit of encryptions after which the key will be automatically rotated. The number must be between 1,000,000 and the default.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateConfig",
        "verb": "POST",
        "path": "sys/rotate/config",
        "body": ["enabled", "interval", "max_operations"],
        "open": [],
      }),
    },
    readRotateKeyringConfig: {
      description:
        "Get the auto rotation configuration: GET /sys/rotate/keyring/config.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRotateKeyringConfig",
        "verb": "GET",
        "path": "sys/rotate/keyring/config",
      }),
    },
    readRotateConfig: {
      description:
        "Get the auto rotation configuration: GET /sys/rotate/config.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readRotateConfig",
        "verb": "GET",
        "path": "sys/rotate/config",
      }),
    },
    writeRotateKeyring: {
      description:
        "Rotate encryption key: POST /sys/rotate/keyring. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeRotateKeyring.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateKeyring",
        "verb": "POST",
        "path": "sys/rotate/keyring",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    rotate: {
      description: "Rotate encryption key: POST /sys/rotate. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, rotate.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotate",
        "verb": "POST",
        "path": "sys/rotate",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    writeRotateRoot: {
      description: "POST /sys/rotate/root. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat the name of the method, writeRotateRoot.",
        ),
        ...common,
      }),
      execute: run({
        "name": "writeRotateRoot",
        "verb": "POST",
        "path": "sys/rotate/root",
        "body": [],
        "open": [],
        "confirm": "",
      }),
    },
    rotateUpdate: {
      description: "POST /sys/rotate/(root|recovery)/update. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rotation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat which.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateUpdate",
        "verb": "POST",
        "path": "sys/rotate/{which}/update",
        "body": ["key", "nonce"],
        "closed": ["keys", "keys_base64"],
        "hidden": ["key"],
        "confirm": "which",
        "once": true,
      }),
    },
    readRotateVerify: {
      description:
        "Read rotation verification progress: GET /sys/rotate/(root|recovery)/verify.",
      kind: "read" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readRotateVerify",
        "verb": "GET",
        "path": "sys/rotate/{which}/verify",
      }),
    },
    deleteRotateVerify: {
      description:
        "Cancel rotation verification: DELETE /sys/rotate/(root|recovery)/verify.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteRotateVerify",
        "verb": "DELETE",
        "path": "sys/rotate/{which}/verify",
      }),
    },
    rotateVerify: {
      description:
        "Submit verification key: POST /sys/rotate/(root|recovery)/verify. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        which: z.enum(["root", "recovery"]).describe(
          "Which key: that of the seal, or the recovery key.",
        ),
        key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies a single root share key from the new set of shares.",
        ),
        nonce: z.string().optional().describe(
          "Documented as required. Specifies the nonce of the rotation verification operation.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat which.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateVerify",
        "verb": "POST",
        "path": "sys/rotate/{which}/verify",
        "body": ["key", "nonce"],
        "hidden": ["key"],
        "confirm": "which",
      }),
    },
  },
};
