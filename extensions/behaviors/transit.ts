/**
 * `@mimor/openbao/transit` works on encryption as a service: keys, encryption, signatures, hashes and random bytes.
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

/** Behavior definition of `@mimor/openbao/transit`. */
export const behavior = {
  type: "@mimor/openbao/transit",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeKeys: {
      description: "Create key: POST /transit/keys/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to create. This is specified as part of the URL.",
        ),
        allow_plaintext_backup: z.boolean().optional().describe(
          "If set, enables taking backup of named key in the plaintext format. Once set, this cannot be disabled.",
        ),
        auto_rotate_period: z.union([z.string(), z.number()]).optional()
          .describe(
            'The period at which this key should be rotated automatically. Setting this to "0" (the default) will disable automatic key rotation. This value cannot be shorter than one hour. Uses duration format strings.',
          ),
        convergent_encryption: z.boolean().optional().describe(
          "If enabled, the key will support convergent encryption, where the same plaintext creates the same ciphertext. This requires _derived_ to be set to true. When enabled, each encryption(/decryption/rewrap/datakey) operation will derive a nonce value rather than randomly generate it.",
        ),
        derived: z.boolean().optional().describe(
          "Specifies if key derivation is to be used. If enabled, all encrypt/decrypt requests to this named key must provide a context which is used for key derivation.",
        ),
        exportable: z.boolean().optional().describe(
          "Enables keys to be exportable. This allows for all the valid keys in the key ring to be exported. Once set, this cannot be disabled.",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=external-key, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        key_size: z.number().int().optional().describe(
          "The key size in bytes for algorithms that allow variable key sizes. Currently only applicable to HMAC, where it must be between 32 and 512 bytes.",
        ),
        type: z.string().optional().describe(
          "Specifies the type of key to create. The currently-supported types are:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKeys",
        "verb": "POST",
        "path": "{mount}/keys/{name}",
        "mount": "transit",
        "body": [
          "allow_plaintext_backup",
          "auto_rotate_period",
          "convergent_encryption",
          "derived",
          "exportable",
          "external_key_ref",
          "key_size",
          "type",
        ],
      }),
    },
    keysImport: {
      description: "Import key: POST /transit/keys/:name/import.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to create. This is specified as part of the URL.",
        ),
        allow_plaintext_backup: z.boolean().optional().describe(
          "If set, enables taking backup of named key in the plaintext format. Once set, this cannot be disabled.",
        ),
        allow_rotation: z.boolean().optional().describe(
          "If set, the imported key can be rotated within OpenBao by using the rotate endpoint. :::warning NOTE: Once an imported key is rotated within OpenBao, it will no longer support importing key material with the import_version endpoint. :::",
        ),
        auto_rotate_period: z.union([z.string(), z.number()]).optional()
          .describe(
            'The period at which this key should be rotated automatically. Setting this to "0" (the default) will disable automatic key rotation. This value cannot be shorter than one hour.',
          ),
        ciphertext: z.string().optional().describe(
          "Documented as required. A base64-encoded string that contains two values: an ephemeral 256-bit AES key wrapped using the wrapping key returned by OpenBao and the encryption of the import key material under the provided AES key.",
        ),
        derived: z.boolean().optional().describe(
          "Specifies if key derivation is to be used. If enabled, all encrypt/decrypt requests to this named key must provide a context which is used for key derivation.",
        ),
        exportable: z.boolean().optional().describe(
          "Enables keys to be exportable. This allows for all the valid keys in the key ring to be exported. Once set, this cannot be disabled.",
        ),
        hash_function: z.string().optional().describe(
          "The hash function used for the RSA-OAEP step of creating the ciphertext. Supported hash functions are: SHA1, SHA224, SHA256, SHA384, and SHA512. If not specified, the hash function defaults to SHA256.",
        ),
        public_key: z.string().optional().describe(
          "A plaintext PEM public key to be imported. This limits the operations available under this key to verification and encryption, depending on the key type and algorithm, as no private key is available.",
        ),
        type: z.string().optional().describe(
          "Documented as required. Specifies the type of key to create. The currently-supported types are:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysImport",
        "verb": "POST",
        "path": "{mount}/keys/{name}/import",
        "mount": "transit",
        "body": [
          "allow_plaintext_backup",
          "allow_rotation",
          "auto_rotate_period",
          "ciphertext",
          "derived",
          "exportable",
          "hash_function",
          "public_key",
          "type",
        ],
      }),
    },
    keysImportVersion: {
      description:
        "Import key version: POST /transit/keys/:name/import_version.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to create. This is specified as part of the URL.",
        ),
        ciphertext: z.string().optional().describe(
          "Documented as required. A base64-encoded string that contains two values: an ephemeral 256-bit AES key wrapped using the wrapping key returned by OpenBao and the encryption of the import key material under the provided AES key.",
        ),
        hash_function: z.string().optional().describe(
          "The hash function used for the RSA-OAEP step of creating the ciphertext. Supported hash functions are: SHA1, SHA224, SHA256, SHA384, and SHA512. If not specified, the hash function defaults to SHA256.",
        ),
        public_key: z.string().optional().describe(
          "A plaintext PEM public key to be imported. This limits the operations available under this key to verification and encryption, depending on the key type and algorithm, as no private key is available.",
        ),
        version: z.number().int().optional().describe(
          "Key version to be updated, if left empty, a new version will be created unless a private key is specified and the 'Latest' key is missing a private key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysImportVersion",
        "verb": "POST",
        "path": "{mount}/keys/{name}/import_version",
        "mount": "transit",
        "body": ["ciphertext", "hash_function", "public_key", "version"],
      }),
    },
    readWrappingKey: {
      description: "Get wrapping key: GET /transit/wrapping_key.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readWrappingKey",
        "verb": "GET",
        "path": "{mount}/wrapping_key",
        "mount": "transit",
      }),
    },
    readKeys: {
      description: "Read key: GET /transit/keys/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to read. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readKeys",
        "verb": "GET",
        "path": "{mount}/keys/{name}",
        "mount": "transit",
      }),
    },
    listKeys: {
      description: "List keys: LIST /transit/keys.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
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
        "name": "listKeys",
        "verb": "LIST",
        "path": "{mount}/keys",
        "mount": "transit",
        "query": ["after", "limit"],
      }),
    },
    deleteKeys: {
      description: "Delete key: DELETE /transit/keys/:name. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to delete. This is specified as part of the URL.",
        ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteKeys",
        "verb": "DELETE",
        "path": "{mount}/keys/{name}",
        "mount": "transit",
        "open": [],
        "confirm": "name",
      }),
    },
    writeKeysConfig: {
      description: "Update key configuration: POST /transit/keys/:name/config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe("Name of the key"),
        allow_plaintext_backup: z.boolean().optional().describe(
          "If set, enables taking backup of named key in the plaintext format. Once set, this cannot be disabled.",
        ),
        auto_rotate_period: z.union([z.string(), z.number()]).optional()
          .describe(
            'The period at which this key should be rotated automatically. Setting this to "0" will disable automatic key rotation. This value cannot be shorter than one hour. When no value is provided, the period remains unchanged. Uses duration format strings.',
          ),
        deletion_allowed: z.boolean().optional().describe(
          "Specifies if the key is allowed to be deleted.",
        ),
        exportable: z.boolean().optional().describe(
          "Enables keys to be exportable. This allows for all the valid keys in the key ring to be exported. Once set, this cannot be disabled.",
        ),
        min_decryption_version: z.number().int().optional().describe(
          "Specifies the minimum version of ciphertext allowed to be decrypted. Adjusting this as part of a key rotation policy can prevent old copies of ciphertext from being decrypted, should they fall into the wrong hands.",
        ),
        min_encryption_version: z.number().int().optional().describe(
          "Specifies the minimum version of the key that can be used to encrypt plaintext, sign payloads, or generate HMACs. Must be 0 (which will use the latest version) or a value greater or equal to min_decryption_version.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKeysConfig",
        "verb": "POST",
        "path": "{mount}/keys/{name}/config",
        "mount": "transit",
        "body": [
          "allow_plaintext_backup",
          "auto_rotate_period",
          "deletion_allowed",
          "exportable",
          "min_decryption_version",
          "min_encryption_version",
        ],
      }),
    },
    keysRotate: {
      description: "Rotate key: POST /transit/keys/:name/rotate.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to rotate. This is specified as part of the URL.",
        ),
        external_key_ref: z.string().optional().describe(
          "When type=external-key, this specifies the reference to the external key to use for operations. This takes the format <config name>:<key name> referring to an object at sys/external-keys/configs/<config name>/keys/<key name>. Note that external keys need a grant to be usable from a given mount.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysRotate",
        "verb": "POST",
        "path": "{mount}/keys/{name}/rotate",
        "mount": "transit",
        "body": ["external_key_ref"],
      }),
    },
    deleteKeysSoftDelete: {
      description:
        "Soft delete key: DELETE /transit/keys/:name/soft-delete. For a key that does not exist OpenBao answers 204 without data.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to softly delete. This is specified as part of the URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "deleteKeysSoftDelete",
        "verb": "DELETE",
        "path": "{mount}/keys/{name}/soft-delete",
        "mount": "transit",
        "open": [],
      }),
    },
    keysSoftDeleteRestore: {
      description:
        "Restore soft deleted key: POST /transit/keys/:name/soft-delete-restore. For a key that does not exist OpenBao answers 204 without data.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to restore from soft deletion. This is specified as part of the URL.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysSoftDeleteRestore",
        "verb": "POST",
        "path": "{mount}/keys/{name}/soft-delete-restore",
        "mount": "transit",
        "body": [],
        "open": [],
      }),
    },
    readByokExport: {
      description:
        "Securely export key: GET /transit/byok-export/:destination/:source(/:version).",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        destination: z.string().describe(
          "Specifies the name of the key to encrypt the source key to: this is usually another mount or cluster's wrapping key (from /transit/wrapping_key). This is specified as part of the URL. :::warning Note: This destination key type must be an RSA key type. :::",
        ),
        source: z.string().describe(
          "Specifies the source key to encrypt, to copy (encrypted) to another cluster. This is specified as part of the URL.",
        ),
        version: z.string().optional().describe(
          "Specifies the version of the source key to wrap. If omitted, all versions of the key will be returned. This is specified as part of the URL. If the version is set to latest, the current key will be returned.",
        ),
        hash: z.string().optional().describe(
          "The hash function used for the RSA-OAEP step of creating the ciphertext. Supported hash functions are: SHA1, SHA224, SHA256, SHA384, and SHA512. If not specified, the hash function defaults to SHA256.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readByokExport",
        "verb": "GET",
        "path": "{mount}/byok-export/{destination}/{source}/{version}?",
        "mount": "transit",
        "query": ["hash"],
        "open": ["name", "type"],
      }),
    },
    readExport: {
      description:
        "Export key: GET /transit/export/:key_type/:name(/:version).",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        key_type: z.string().describe(
          "Specifies the type of the key to export. This is specified as part of the URL. Valid values are:",
        ),
        name: z.string().describe(
          "Specifies the name of the key to read information about. This is specified as part of the URL.",
        ),
        version: z.string().optional().describe(
          "Specifies the version of the key to read. If omitted, all versions of the key will be returned. This is specified as part of the URL. If the version is set to latest, the current key will be returned.",
        ),
        format: z.string().optional().describe(
          "Specifies the format of the exported key. The empty string preserves existing behavior, with format unique to each key type (base64 encoded raw keys for symmetric keys, Ed25519 or ML-DSA keys, PKCS#1 for RSA private keys, SEC 1 for EC private keys, and PKIX format for RSA or EC public keys).",
        ),
        ...common,
      }),
      execute: run({
        "name": "readExport",
        "verb": "GET",
        "path": "{mount}/export/{key_type}/{name}/{version}?",
        "mount": "transit",
        "query": ["format"],
        "open": ["name", "type"],
      }),
    },
    writeConfigKeys: {
      description: "Write keys configuration: POST /transit/config/keys.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        disable_upsert: z.boolean().optional().describe(
          "Specifies whether to disable upserting on encryption (automatic creation of unknown keys).",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeConfigKeys",
        "verb": "POST",
        "path": "{mount}/config/keys",
        "mount": "transit",
        "body": ["disable_upsert"],
      }),
    },
    readConfigKeys: {
      description: "Read keys configuration: GET /transit/config/keys.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readConfigKeys",
        "verb": "GET",
        "path": "{mount}/config/keys",
        "mount": "transit",
      }),
    },
    encrypt: {
      description: "Encrypt data: POST /transit/encrypt/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to encrypt against. This is specified as part of the URL.",
        ),
        associated_data: z.string().optional().describe(
          "Specifies base64 encoded associated data (also known as additional data or AAD) to also be authenticated with AEAD ciphers (aes128-gcm96, aes256-gcm, chacha20-poly1305, and xchacha20-poly1305).",
        ),
        batch_input: z.array(z.unknown()).meta({ sensitive: true }).optional()
          .describe(
            "Specifies a list of items to be encrypted in a single batch. When this parameter is set, if the parameters 'plaintext' and 'context' are also set, they will be ignored. Any batch output will preserve the order of the batch input. The format for the input is:. An item may also hold reference (A user-supplied string that will be present in the reference field on the corresponding batch_results item" +
              " in the response, to assist in understanding which result corresponds to a particular input. Only valid on batch requests when using ‘batch_input’ below).",
          ),
        context: z.string().optional().describe(
          "Specifies the base64 encoded context for key derivation. This is required if key derivation is enabled for this key.",
        ),
        convergent_encryption: z.boolean().optional().describe(
          "This parameter will only be used when a key is expected to be created. Whether to support convergent encryption.",
        ),
        key_version: z.number().int().optional().describe(
          "Specifies the version of the key to use for encryption. If not set, uses the latest version. Must be greater than or equal to the key's min_encryption_version, if set.",
        ),
        partial_failure_response_code: z.number().int().optional().describe(
          "Ordinarily, if a batch item fails to encrypt due to a bad input, but other batch items succeed, the HTTP response code is 400 (Bad Request). Some applications may want to treat partial failures differently.",
        ),
        plaintext: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies base64 encoded plaintext to be encrypted.",
        ),
        type: z.string().optional().describe(
          "This parameter is required when encryption key is expected to be created. When performing an upsert operation, the type of key to create.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "encrypt",
        "verb": "POST",
        "path": "{mount}/encrypt/{name}",
        "mount": "transit",
        "body": [
          "associated_data",
          "batch_input",
          "context",
          "convergent_encryption",
          "key_version",
          "partial_failure_response_code",
          "plaintext",
          "type",
        ],
        "hidden": ["batch_input", "plaintext"],
      }),
    },
    decrypt: {
      description: "Decrypt data: POST /transit/decrypt/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to decrypt against. This is specified as part of the URL.",
        ),
        associated_data: z.string().optional().describe(
          "Specifies base64 encoded associated data (also known as additional data or AAD) to also be authenticated with AEAD ciphers (aes128-gcm96, aes256-gcm, chacha20-poly1305, and xchacha20-poly1305).",
        ),
        batch_input: z.array(z.unknown()).meta({ sensitive: true }).optional()
          .describe(
            "Specifies a list of items to be decrypted in a single batch. When this parameter is set, if the parameters 'ciphertext' and 'context' are also set, they will be ignored. Any batch output will preserve the order of the batch input. Format for the input goes like this:. An item may also hold reference (A user-supplied string that will be present in the reference field on the corresponding" +
              " batch_results item in the response, to assist in understanding which result corresponds to a particular input. Only valid on batch requests when using ‘batch_input’ below).",
          ),
        ciphertext: z.string().optional().describe(
          "Documented as required. Specifies the ciphertext to decrypt.",
        ),
        context: z.string().optional().describe(
          "Specifies the base64 encoded context for key derivation. This is required if key derivation is enabled.",
        ),
        partial_failure_response_code: z.number().int().optional().describe(
          "Ordinarily, if a batch item fails to encrypt due to a bad input, but other batch items succeed, the HTTP response code is 400 (Bad Request). Some applications may want to treat partial failures differently.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "decrypt",
        "verb": "POST",
        "path": "{mount}/decrypt/{name}",
        "mount": "transit",
        "body": [
          "associated_data",
          "batch_input",
          "ciphertext",
          "context",
          "partial_failure_response_code",
        ],
        "open": [],
        "hidden": ["batch_input"],
      }),
    },
    rewrap: {
      description: "Rewrap data: POST /transit/rewrap/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to re-encrypt against. This is specified as part of the URL.",
        ),
        batch_input: z.array(z.unknown()).meta({ sensitive: true }).optional()
          .describe(
            "Specifies a list of items to be re-encrypted in a single batch. When this parameter is set, if the parameters 'ciphertext' and 'context' are also set, they will be ignored. Any batch output will preserve the order of the batch input. Format for the input goes like this:. An item may also hold reference (A user-supplied string that will be present in the reference field on the corresponding" +
              " batch_results item in the response, to assist in understanding which result corresponds to a particular input. Only valid on batch requests when using ‘batch_input’ below).",
          ),
        ciphertext: z.string().optional().describe(
          "Documented as required. Specifies the ciphertext to re-encrypt.",
        ),
        context: z.string().optional().describe(
          "Specifies the base64 encoded context for key derivation. This is required if key derivation is enabled.",
        ),
        key_version: z.number().int().optional().describe(
          "Specifies the version of the key to use for the operation. If not set, uses the latest version. Must be greater than or equal to the key's min_encryption_version, if set.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "rewrap",
        "verb": "POST",
        "path": "{mount}/rewrap/{name}",
        "mount": "transit",
        "body": ["batch_input", "ciphertext", "context", "key_version"],
        "hidden": ["batch_input"],
      }),
    },
    datakey: {
      description: "Generate data key: POST /transit/datakey/:type/:name.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        type: z.string().describe(
          "Specifies the type of key to generate. If plaintext, the plaintext key will be returned along with the ciphertext. If wrapped, only the ciphertext value will be returned. This is specified as part of the URL.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to use to encrypt the datakey. This is specified as part of the URL.",
        ),
        associated_data: z.string().optional().describe(
          "Specifies base64 encoded associated data (also known as additional data or AAD) to also be authenticated with AEAD ciphers (aes128-gcm96, aes256-gcm, chacha20-poly1305, and xchacha20-poly1305).",
        ),
        bits: z.number().int().optional().describe(
          "Specifies the number of bits in the desired key. Can be 128, 256, or 512.",
        ),
        context: z.string().optional().describe(
          "Specifies the key derivation context, provided as a base64-encoded string. This must be provided if derivation is enabled.",
        ),
        key_version: z.number().int().optional().describe(
          "The version of the OpenBao key to use for encryption of the data key. Must be 0 (for latest) or a value greater than or equal to the min_encryption_version configured on the key.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "datakey",
        "verb": "POST",
        "path": "{mount}/datakey/{type}/{name}",
        "mount": "transit",
        "body": ["associated_data", "bits", "context", "key_version"],
        "open": ["ciphertext", "key_version"],
      }),
    },
    random: {
      description:
        "Generate random bytes: POST /transit/random(/:source)(/:bytes).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        source: z.string().optional().describe(
          "Specifies the source of the requested bytes. platform, the default, sources bytes from the platform's entropy source. all mixes bytes from all available sources.",
        ),
        bytes: z.string().optional().describe(
          "Specifies the number of bytes to return. This value can be specified either in the request body, or as a part of the URL.",
        ),
        format: z.string().optional().describe(
          "Specifies the output encoding. Valid options are hex or base64.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "random",
        "verb": "POST",
        "path": "{mount}/random/{source}?/{bytes}?",
        "mount": "transit",
        "body": ["format"],
        "closed": ["random_bytes"],
      }),
    },
    hash: {
      description: "Hash data: POST /transit/hash(/:algorithm).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        algorithm: z.string().optional().describe(
          "Specifies the hash algorithm to use. This can also be specified as part of the URL. Currently-supported algorithms are:",
        ),
        input: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the base64 encoded input data.",
        ),
        format: z.string().optional().describe(
          "Specifies the output encoding. This can be either hex or base64.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "hash",
        "verb": "POST",
        "path": "{mount}/hash/{algorithm}?",
        "mount": "transit",
        "body": ["input", "format"],
        "hidden": ["input"],
      }),
    },
    hmac: {
      description: "Generate HMAC: POST /transit/hmac/:name(/:algorithm).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to generate hmac against. This is specified as part of the URL.",
        ),
        algorithm: z.string().optional().describe(
          "Specifies the hash algorithm to use. This can also be specified as part of the URL. Currently-supported algorithms are:",
        ),
        batch_input: z.array(z.unknown()).meta({ sensitive: true }).optional()
          .describe(
            "Specifies a list of items for processing. When this parameter is set, if the parameter 'input' is also set, it will be ignored. Responses are returned in the 'batch_results' array component of the 'data' element of the response. Any batch output will preserve the order of the batch input. An item may also hold reference (A user-supplied string that will be present in the reference field on the" +
              " corresponding batch_results item in the response, to assist in understanding which result corresponds to a particular input. Only valid on batch requests when using ‘batch_input’ below).",
          ),
        input: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the base64 encoded input data. One of input or batch_input must be supplied.",
        ),
        key_version: z.number().int().optional().describe(
          "Specifies the version of the key to use for the operation. If not set, uses the latest version. Must be greater than or equal to the key's min_encryption_version, if set.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "hmac",
        "verb": "POST",
        "path": "{mount}/hmac/{name}/{algorithm}?",
        "mount": "transit",
        "body": ["batch_input", "input", "key_version"],
        "hidden": ["batch_input", "input"],
      }),
    },
    sign: {
      description: "Sign data: POST /transit/sign/:name(/:hash_algorithm).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key to use for signing. This is specified as part of the URL.",
        ),
        hash_algorithm: z.string().optional().describe(
          "Specifies the hash algorithm to use for supporting key types (notably, not including ed25519 and mldsa-* variants which specify their own hash algorithm). Defaults to sha2-256 for RSA- and ECDSA-type keys, and none otherwise. This can also be specified as part of the URL.",
        ),
        algorithm: z.string().optional().describe(
          'Deprecated: use "hash_algorithm" instead.',
        ),
        batch_input: z.array(z.unknown()).meta({ sensitive: true }).optional()
          .describe(
            "Specifies a list of items for processing. When this parameter is set, any supplied 'input' or 'context' parameters will be ignored. Responses are returned in the 'batch_results' array component of the 'data' element of the response. Any batch output will preserve the order of the batch input. An item may also hold reference (A user-supplied string that will be present in the reference field on the" +
              " corresponding batch_results item in the response, to assist in understanding which result corresponds to a particular input. Only valid on batch requests when using ‘batch_input’ below).",
          ),
        context: z.string().optional().describe(
          "Base64 encoded context for key derivation. Required if key derivation is enabled; currently only available with ed25519 keys.",
        ),
        input: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the base64 encoded input data. One of input or batch_input must be supplied.",
        ),
        key_version: z.number().int().optional().describe(
          "Specifies the version of the key to use for signing. If not set, uses the latest version. Must be greater than or equal to the key's min_encryption_version, if set.",
        ),
        marshaling_algorithm: z.string().optional().describe(
          "Specifies the way in which the signature should be marshaled. This currently only applies to ECDSA keys. Supported types are:",
        ),
        prehashed: z.boolean().optional().describe(
          "Set to true when the input is already hashed. If the key type is rsa-2048, rsa-3072 or rsa-4096, then the algorithm used to hash the input should be indicated by the hash_algorithm parameter.",
        ),
        salt_length: z.string().optional().describe(
          "The salt length used to sign. This currently only applies to the RSA PSS signature scheme. Options are:",
        ),
        signature_algorithm: z.string().optional().describe(
          "When using a RSA key, specifies the RSA signature algorithm to use for signing. Supported signature types are:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "sign",
        "verb": "POST",
        "path": "{mount}/sign/{name}/{hash_algorithm}?",
        "mount": "transit",
        "body": [
          "algorithm",
          "batch_input",
          "context",
          "input",
          "key_version",
          "marshaling_algorithm",
          "prehashed",
          "salt_length",
          "signature_algorithm",
        ],
        "hidden": ["batch_input", "input"],
      }),
    },
    verify: {
      description:
        "Verify signed data: POST /transit/verify/:name(/:hash_algorithm).",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the encryption key that was used to generate the signature or HMAC.",
        ),
        hash_algorithm: z.string().optional().describe(
          "Specifies the hash algorithm to use for supporting key types (notably, not including ed25519 and mldsa-* variants which specify their own hash algorithm). Defaults to sha2-256 for RSA-, ECDSA-, and HMAC-type keys, and none otherwise. This can also be specified as part of the URL.",
        ),
        algorithm: z.string().optional().describe(
          'Deprecated: use "hash_algorithm" instead.',
        ),
        batch_input: z.array(z.unknown()).meta({ sensitive: true }).optional()
          .describe(
            "Specifies a list of items for processing. When this parameter is set, any supplied 'input', 'hmac' or 'signature' parameters will be ignored. 'batch_input' items should contain an 'input' parameter and either an 'hmac' or 'signature' parameter. An item may also hold reference (A user-supplied string that will be present in the reference field on the corresponding batch_results item in the" +
              " response, to assist in understanding which result corresponds to a particular input. Only valid on batch requests when using ‘batch_input’ below).",
          ),
        context: z.string().optional().describe(
          "Base64 encoded context for key derivation. Required if key derivation is enabled; currently only available with ed25519 keys.",
        ),
        hmac: z.string().optional().describe(
          "Specifies the signature output from the /transit/hmac function. Either this must be supplied or signature must be supplied.",
        ),
        input: z.string().meta({ sensitive: true }).optional().describe(
          "Specifies the base64 encoded input data. One of input or batch_input must be supplied.",
        ),
        marshaling_algorithm: z.string().optional().describe(
          "Specifies the way in which the signature was originally marshaled. This currently only applies to ECDSA keys. Supported types are:",
        ),
        prehashed: z.boolean().optional().describe(
          "Set to true when the input is already hashed. If the key type is rsa-2048, rsa-3072 or rsa-4096, then the algorithm used to hash the input should be indicated by the hash_algorithm parameter.",
        ),
        salt_length: z.string().optional().describe(
          "The salt length used to sign. This currently only applies to the RSA PSS signature scheme. Options are:",
        ),
        signature: z.string().optional().describe(
          "Specifies the signature output from the /transit/sign function. Either this must be supplied or hmac must be supplied.",
        ),
        signature_algorithm: z.string().optional().describe(
          "When using a RSA key, specifies the RSA signature algorithm to use for signature verification. Supported signature types are:",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "verify",
        "verb": "POST",
        "path": "{mount}/verify/{name}/{hash_algorithm}?",
        "mount": "transit",
        "body": [
          "algorithm",
          "batch_input",
          "context",
          "hmac",
          "input",
          "marshaling_algorithm",
          "prehashed",
          "salt_length",
          "signature",
          "signature_algorithm",
        ],
        "hidden": ["batch_input", "input"],
      }),
    },
    readBackup: {
      description: "Backup key: GET /transit/backup/:name.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe("Name of the key."),
        ...common,
      }),
      execute: run({
        "name": "readBackup",
        "verb": "GET",
        "path": "{mount}/backup/{name}",
        "mount": "transit",
        "open": [],
      }),
    },
    restore: {
      description:
        "Restore key: POST /transit/restore(/:name). With force it cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().optional().describe(
          "If set, this will be the name of the restored key.",
        ),
        backup: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Backed up key data to be restored. This should be the output from the /backup endpoint.",
        ),
        force: z.boolean().optional().describe(
          "If set, force the restore to proceed even if a key by this name already exists.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "With force this cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "restore",
        "verb": "POST",
        "path": "{mount}/restore/{name}?",
        "mount": "transit",
        "body": ["backup", "force"],
        "open": [],
        "hidden": ["backup"],
        "confirm": "name",
        "when": "force",
      }),
    },
    keysTrim: {
      description: "Trim key: POST /transit/keys/:name/trim. Cannot be undone.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe("Name of the key"),
        min_available_version: z.number().int().optional().describe(
          "Documented as required. The minimum available version for the key ring. All versions before this version will be permanently deleted. This value can at most be equal to the lesser of min_decryption_version and min_encryption_version.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        confirm: z.string().optional().describe(
          "This cannot be undone: repeat name.",
        ),
        ...common,
      }),
      execute: run({
        "name": "keysTrim",
        "verb": "POST",
        "path": "{mount}/keys/{name}/trim",
        "mount": "transit",
        "body": ["min_available_version"],
        "open": [],
        "confirm": "name",
      }),
    },
    writeCacheConfig: {
      description: "Configure cache: POST /transit/cache-config.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        size: z.number().int().optional().describe(
          "Specifies the size in terms of number of entries. A size of 0 means unlimited. A _Least Recently Used_ (LRU) caching strategy is used for a non-zero cache size. Must be 0 (default) or a value greater or equal to 10 (minimum cache size).",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeCacheConfig",
        "verb": "POST",
        "path": "{mount}/cache-config",
        "mount": "transit",
        "body": ["size"],
        "open": [],
      }),
    },
    readCacheConfig: {
      description:
        "Read transit cache configuration: GET /transit/cache-config.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCacheConfig",
        "verb": "GET",
        "path": "{mount}/cache-config",
        "mount": "transit",
      }),
    },
    writeKeysCsr: {
      description: "Sign CSR: POST /transit/keys/:name/csr.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the key to sign the CSR with. This is specified as part of the URL.",
        ),
        csr: z.string().optional().describe(
          "Optional PEM-encoded CSR template to use as a basis for the new CSR signed by this key. If not set, an empty CSR is used.",
        ),
        version: z.number().int().optional().describe(
          "The version of the key to use for signing. If the version is set to latest or is not set, the current key will be returned.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "writeKeysCsr",
        "verb": "POST",
        "path": "{mount}/keys/{name}/csr",
        "mount": "transit",
        "body": ["csr", "version"],
      }),
    },
    keysSetCertificate: {
      description:
        "Set Certificate Chain: POST /transit/keys/:name/set-certificate.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("transit").describe(
          "Where the engine is mounted.",
        ),
        name: z.string().describe(
          "Specifies the name of the key to import the certificate chain against. This is specified as part of the URL.",
        ),
        certificate_chain: z.string().optional().describe(
          "Documented as required. A PEM encoded certificate chain. It should be composed by one or more concatenated PEM blocks and ordered starting from the end-entity certificate.",
        ),
        version: z.number().int().optional().describe(
          "Specifies the version of the key to import the certificate chain against. If the version is set to latest or is not set, the current key will be returned.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "keysSetCertificate",
        "verb": "POST",
        "path": "{mount}/keys/{name}/set-certificate",
        "mount": "transit",
        "body": ["certificate_chain", "version"],
      }),
    },
  },
};
