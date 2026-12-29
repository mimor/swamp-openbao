/**
 * `@mimor/openbao/pki/revocation` works on revoked certificates: revoking, revocation lists and OCSP.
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

/** Behavior definition of `@mimor/openbao/pki/revocation`. */
export const behavior = {
  type: "@mimor/openbao/pki/revocation",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    revoke: {
      description:
        "Revoke certificate: POST /pki/revoke. A revocation cannot be taken back.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        certificate: z.string().optional().describe(
          "Specifies the certificate to revoke, in PEM format. This certificate must have been signed by one of the issuers in this mount in order to be accepted for revocation.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the serial number of the certificate to revoke, in hyphen-separated or colon-separated hexadecimal.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "revoke",
        "verb": "POST",
        "path": "{mount}/revoke",
        "mount": "pki",
        "body": ["certificate", "serial_number"],
      }),
    },
    revokeWithKey: {
      description:
        "Revoke certificate with private key: POST /pki/revoke-with-key. A revocation cannot be taken back.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        certificate: z.string().optional().describe(
          "Specifies the certificate to revoke, in PEM format. This certificate must have been signed by one of the issuers in this mount in order to be accepted for revocation.",
        ),
        private_key: z.string().meta({ sensitive: true }).optional().describe(
          "Documented as required. Specifies the private key (in PEM format) corresponding to the certificate issued by OpenBao that is attempted to be revoked.",
        ),
        serial_number: z.string().optional().describe(
          "Specifies the serial number of the certificate to revoke, in hyphen-separated or colon-separated hexadecimal.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "revokeWithKey",
        "verb": "POST",
        "path": "{mount}/revoke-with-key",
        "mount": "pki",
        "body": ["certificate", "private_key", "serial_number"],
        "hidden": ["private_key"],
      }),
    },
    listCertsRevoked: {
      description: "List revoked certificates: LIST /pki/certs/revoked.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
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
        "name": "listCertsRevoked",
        "verb": "LIST",
        "path": "{mount}/certs/revoked",
        "mount": "pki",
        "query": ["after", "limit"],
      }),
    },
    listCertsRevocationQueue: {
      description:
        "List revocation requests: LIST /pki/certs/revocation-queue. Documented, but OpenBao 2.7.4 does not have it.",
      kind: "list" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listCertsRevocationQueue",
        "verb": "LIST",
        "path": "{mount}/certs/revocation-queue",
        "mount": "pki",
      }),
    },
    readCertCrl: {
      description: "Read issuer CRL: GET /pki/cert/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertCrl",
        "verb": "GET",
        "path": "{mount}/cert/crl",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCrl: {
      description: "Read issuer CRL: GET /pki/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrl",
        "verb": "GET",
        "path": "{mount}/crl",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCrlPem: {
      description: "Read issuer CRL: GET /pki/crl/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrlPem",
        "verb": "GET",
        "path": "{mount}/crl/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCertDeltaCrl: {
      description: "Read issuer CRL: GET /pki/cert/delta-crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCertDeltaCrl",
        "verb": "GET",
        "path": "{mount}/cert/delta-crl",
        "mount": "pki",
        "anonymous": true,
      }),
    },
    readCrlDelta: {
      description: "Read issuer CRL: GET /pki/crl/delta.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrlDelta",
        "verb": "GET",
        "path": "{mount}/crl/delta",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readCrlDeltaPem: {
      description: "Read issuer CRL: GET /pki/crl/delta/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readCrlDeltaPem",
        "verb": "GET",
        "path": "{mount}/crl/delta/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrl: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrl",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDer: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/der.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDer",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/der",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlPem: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlPem",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDelta: {
      description: "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/delta.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDelta",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/delta",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDeltaDer: {
      description:
        "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/delta/der.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDeltaDer",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/delta/der",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readIssuerCrlDeltaPem: {
      description:
        "Read issuer CRL: GET /pki/issuer/:issuer_ref/crl/delta/pem.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        ...common,
      }),
      execute: run({
        "name": "readIssuerCrlDeltaPem",
        "verb": "GET",
        "path": "{mount}/issuer/{issuer_ref}/crl/delta/pem",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    readOcsp: {
      description: "OCSP request: GET /pki/ocsp/:request.",
      kind: "read" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        request: z.string().describe("The request."),
        ...common,
      }),
      execute: run({
        "name": "readOcsp",
        "verb": "GET",
        "path": "{mount}/ocsp/{request}",
        "mount": "pki",
        "anonymous": true,
        "file": true,
      }),
    },
    writeOcsp: {
      description: "OCSP request: POST /pki/ocsp.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        file: z.string().describe("The file with the OCSP request, in DER."),
        ...common,
      }),
      execute: run({
        "name": "writeOcsp",
        "verb": "POST",
        "path": "{mount}/ocsp",
        "mount": "pki",
        "upload": "file",
        "sends": "application/ocsp-request",
        "open": [],
        "anonymous": true,
        "file": true,
      }),
    },
    rotateCrl: {
      description: "Rotate CRLs: GET /pki/crl/rotate.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateCrl",
        "verb": "GET",
        "path": "{mount}/crl/rotate",
        "mount": "pki",
        "acts": true,
      }),
    },
    rotateDeltaCrl: {
      description: "Rotate delta CRLs: GET /pki/crl/rotate-delta.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        ...common,
      }),
      execute: run({
        "name": "rotateDeltaCrl",
        "verb": "GET",
        "path": "{mount}/crl/rotate-delta",
        "mount": "pki",
        "acts": true,
      }),
    },
    issuerResignCrls: {
      description:
        "Combine CRLs from the same issuer: POST /pki/issuer/:issuer_ref/resign-crls.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        crl_number: z.number().int().optional().describe(
          "Documented as required. The sequence number to be written within the CRL Number extension.",
        ),
        crls: z.array(z.string()).optional().describe(
          "Documented as required. A list of PEM encoded CRLs that have been signed by the issuer",
        ),
        delta_crl_base_number: z.number().int().optional().describe(
          "Using a value of 0 or greater specifies the base CRL revision number to encode within a Delta CRL indicator extension, otherwise the extension will not be added; defaults to -1.",
        ),
        format: z.string().optional().describe(
          'The format of the combined CRL, can be "pem" or "der". If "der", the value will be base64 encoded; Defaults to "pem".',
        ),
        next_update: z.string().optional().describe(
          "The amount of time the generated CRL should be valid; defaults to 72 hours.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerResignCrls",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/resign-crls",
        "mount": "pki",
        "body": [
          "crl_number",
          "crls",
          "delta_crl_base_number",
          "format",
          "next_update",
        ],
      }),
    },
    issuerSignRevocationList: {
      description:
        "Sign revocation list: POST /pki/issuer/:issuer_ref/sign-revocation-list.",
      kind: "action" as const,
      arguments: z.object({
        mount: z.string().default("pki").describe(
          "Where the engine is mounted.",
        ),
        issuer_ref: z.string().describe(
          "Reference to an existing issuer, either by OpenBao-generated identifier, the literal string default to refer to the currently configured default issuer, or the name assigned to an issuer. This parameter is part of the request URL.",
        ),
        crl_number: z.number().int().optional().describe(
          "Documented as required. The sequence number to be written within the CRL Number extension.",
        ),
        delta_crl_base_number: z.number().int().optional().describe(
          "Using a value of 0 or greater specifies the base CRL revision number to encode within a Delta CRL indicator extension, otherwise the extension will not be added; defaults to -1.",
        ),
        extensions: z.array(z.unknown()).optional().describe(
          "A slice of all extensions that should be added to the generated CRL each element containing a map with the following entries.",
        ),
        format: z.string().optional().describe(
          'The format of the combined CRL, can be "pem" or "der". If "der", the value will be base64 encoded; Defaults to "pem".',
        ),
        next_update: z.string().optional().describe(
          "The amount of time the generated CRL should be valid; defaults to 72 hours.",
        ),
        revoked_certs: z.array(z.unknown()).optional().describe(
          "Each element contains revocation information for a single serial number along with the revocation time and the serial's extensions if any.",
        ),
        extra: z.record(z.string(), z.unknown()).meta({ sensitive: true })
          .optional().describe(
            "Further fields for the body, such as those of a plugin.",
          ),
        ...common,
      }),
      execute: run({
        "name": "issuerSignRevocationList",
        "verb": "POST",
        "path": "{mount}/issuer/{issuer_ref}/sign-revocation-list",
        "mount": "pki",
        "body": [
          "crl_number",
          "delta_crl_base_number",
          "extensions",
          "format",
          "next_update",
          "revoked_certs",
        ],
      }),
    },
  },
};
