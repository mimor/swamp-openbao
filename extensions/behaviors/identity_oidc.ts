/**
 * `@mimor/openbao/identity/oidc` works on identity tokens and the OIDC provider.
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

/** Behavior definition of `@mimor/openbao/identity/oidc`. */
export const behavior = {
  type: "@mimor/openbao/identity/oidc",
  version: "2026.12.29.1",
  globalArguments: ConnectionArgs,
  resources,
  files,
  methods: {
    writeProvider: {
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
        "name": "writeProvider",
        "verb": "POST",
        "path": "identity/oidc/provider/{name}",
        "body": ["allowed_client_ids", "issuer", "scopes_supported"],
        "open": [],
      }),
    },
    readProvider: {
      description: "Read provider by name: GET /identity/oidc/provider/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the provider."),
        ...common,
      }),
      execute: run({
        "name": "readProvider",
        "verb": "GET",
        "path": "identity/oidc/provider/{name}",
      }),
    },
    listProvider: {
      description: "List providers: LIST /identity/oidc/provider.",
      kind: "list" as const,
      arguments: z.object({
        allowed_client_id: z.string().optional().describe(
          "Filters the list of OIDC providers to those that allow the given client ID in their set of allowed_client_ids.",
        ),
        ...common,
      }),
      execute: run({
        "name": "listProvider",
        "verb": "LIST",
        "path": "identity/oidc/provider",
        "query": ["allowed_client_id"],
      }),
    },
    deleteProvider: {
      description:
        "Delete provider by name: DELETE /identity/oidc/provider/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the provider."),
        ...common,
      }),
      execute: run({
        "name": "deleteProvider",
        "verb": "DELETE",
        "path": "identity/oidc/provider/{name}",
        "open": [],
      }),
    },
    writeScope: {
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
        "name": "writeScope",
        "verb": "POST",
        "path": "identity/oidc/scope/{name}",
        "body": ["description", "template"],
        "open": [],
      }),
    },
    readScope: {
      description: "Read scope by name: GET /identity/oidc/scope/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the scope."),
        ...common,
      }),
      execute: run({
        "name": "readScope",
        "verb": "GET",
        "path": "identity/oidc/scope/{name}",
      }),
    },
    listScope: {
      description: "List scopes: LIST /identity/oidc/scope.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listScope",
        "verb": "LIST",
        "path": "identity/oidc/scope",
      }),
    },
    deleteScope: {
      description: "Delete scope by name: DELETE /identity/oidc/scope/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the scope."),
        ...common,
      }),
      execute: run({
        "name": "deleteScope",
        "verb": "DELETE",
        "path": "identity/oidc/scope/{name}",
        "open": [],
      }),
    },
    writeClient: {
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
        "name": "writeClient",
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
    readClient: {
      description: "Read client by name: GET /identity/oidc/client/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the client."),
        ...common,
      }),
      execute: run({
        "name": "readClient",
        "verb": "GET",
        "path": "identity/oidc/client/{name}",
      }),
    },
    listClient: {
      description: "List clients: LIST /identity/oidc/client.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listClient",
        "verb": "LIST",
        "path": "identity/oidc/client",
      }),
    },
    deleteClient: {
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
        "name": "deleteClient",
        "verb": "DELETE",
        "path": "identity/oidc/client/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    writeAssignment: {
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
        "name": "writeAssignment",
        "verb": "POST",
        "path": "identity/oidc/assignment/{name}",
        "body": ["entity_ids", "group_ids"],
        "open": [],
      }),
    },
    readAssignment: {
      description:
        "Read assignment by name: GET /identity/oidc/assignment/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("The name of the assignment."),
        ...common,
      }),
      execute: run({
        "name": "readAssignment",
        "verb": "GET",
        "path": "identity/oidc/assignment/{name}",
      }),
    },
    listAssignment: {
      description: "List assignments: LIST /identity/oidc/assignment.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listAssignment",
        "verb": "LIST",
        "path": "identity/oidc/assignment",
      }),
    },
    deleteAssignment: {
      description:
        "Delete assignment by name: DELETE /identity/oidc/assignment/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("The name of the assignment."),
        ...common,
      }),
      execute: run({
        "name": "deleteAssignment",
        "verb": "DELETE",
        "path": "identity/oidc/assignment/{name}",
        "open": [],
      }),
    },
    readProviderWellKnownOpenidConfiguration: {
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
        "name": "readProviderWellKnownOpenidConfiguration",
        "verb": "GET",
        "path":
          "identity/oidc/provider/{name}/.well-known/openid-configuration",
        "anonymous": true,
      }),
    },
    readProviderWellKnownKeys: {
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
        "name": "readProviderWellKnownKeys",
        "verb": "GET",
        "path": "identity/oidc/provider/{name}/.well-known/keys",
        "anonymous": true,
      }),
    },
    readProviderAuthorize: {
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
        "name": "readProviderAuthorize",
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
    providerAuthorize: {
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
        "name": "providerAuthorize",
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
    writeProviderToken: {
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
        "name": "writeProviderToken",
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
    providerUserinfo: {
      description:
        "UserInfo endpoint: POST /identity/oidc/provider/:name/userinfo.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe(
          "The name of the provider. This parameter is specified as part of the URL.",
        ),
        access_token: z.string().meta({ sensitive: true }).describe(
          "The access token that writeProviderToken gave. It goes in place of the token of the connection.",
        ),
        ...common,
      }),
      execute: run({
        "name": "providerUserinfo",
        "verb": "POST",
        "path": "identity/oidc/provider/{name}/userinfo",
        "bearer": "access_token",
        "hidden": ["access_token"],
      }),
    },
    writeConfig: {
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
        "name": "writeConfig",
        "verb": "POST",
        "path": "identity/oidc/config",
        "body": ["issuer"],
      }),
    },
    readConfig: {
      description:
        "Read configurations for the identity tokens backend: GET /identity/oidc/config.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readConfig",
        "verb": "GET",
        "path": "identity/oidc/config",
      }),
    },
    writeKey: {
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
        "name": "writeKey",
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
    readKey: {
      description: "Read a named key: GET /identity/oidc/key/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the key."),
        ...common,
      }),
      execute: run({
        "name": "readKey",
        "verb": "GET",
        "path": "identity/oidc/key/{name}",
      }),
    },
    deleteKey: {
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
        "name": "deleteKey",
        "verb": "DELETE",
        "path": "identity/oidc/key/{name}",
        "open": [],
        "confirm": "name",
      }),
    },
    listKey: {
      description: "List named keys: LIST /identity/oidc/key.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listKey",
        "verb": "LIST",
        "path": "identity/oidc/key",
      }),
    },
    keyRotate: {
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
        "name": "keyRotate",
        "verb": "POST",
        "path": "identity/oidc/key/{name}/rotate",
        "body": ["verification_ttl"],
        "open": [],
      }),
    },
    writeRole: {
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
        "name": "writeRole",
        "verb": "POST",
        "path": "identity/oidc/role/{name}",
        "body": ["client_id", "key", "template", "ttl"],
        "open": [],
        "hidden": ["key"],
      }),
    },
    readRole: {
      description: "Read a role: GET /identity/oidc/role/:name.",
      kind: "read" as const,
      arguments: z.object({
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "readRole",
        "verb": "GET",
        "path": "identity/oidc/role/{name}",
      }),
    },
    deleteRole: {
      description: "Delete a role: DELETE /identity/oidc/role/:name.",
      kind: "action" as const,
      arguments: z.object({
        name: z.string().describe("Name of the role."),
        ...common,
      }),
      execute: run({
        "name": "deleteRole",
        "verb": "DELETE",
        "path": "identity/oidc/role/{name}",
        "open": [],
      }),
    },
    listRole: {
      description: "List roles: LIST /identity/oidc/role.",
      kind: "list" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "listRole",
        "verb": "LIST",
        "path": "identity/oidc/role",
      }),
    },
    readToken: {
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
        "name": "readToken",
        "verb": "GET",
        "path": "identity/oidc/token/{name}",
        "acts": true,
      }),
    },
    introspect: {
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
        "name": "introspect",
        "verb": "POST",
        "path": "identity/oidc/introspect",
        "body": ["client_id", "token"],
        "hidden": ["token"],
      }),
    },
    readWellKnownOpenidConfiguration: {
      description:
        "Read .well-known configurations: GET /identity/oidc/.well-known/openid-configuration.",
      kind: "read" as const,
      arguments: z.object({
        ...common,
      }),
      execute: run({
        "name": "readWellKnownOpenidConfiguration",
        "verb": "GET",
        "path": "identity/oidc/.well-known/openid-configuration",
        "anonymous": true,
      }),
    },
  },
};
