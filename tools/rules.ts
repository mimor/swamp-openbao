/**
 * What the catalogue cannot say about an operation, decided by hand: which
 * answers are secret, what cannot be undone, and where the documentation is
 * wrong. tools/generate.ts applies it.
 *
 * @module
 */

import type { Param } from "./catalogue_types.ts";

/** A path as the server has it, where the documentation writes another. */
export const PATHS: Record<string, string> = {
  "/auth/approle/role/:role_name/bind-secret-id":
    "/auth/approle/role/:role_name/bind-secret-id/",
  "/certs/revoked": "/pki/certs/revoked",
  "/certs/revocation-queue": "/pki/certs/revocation-queue",
  "/sys/rotation/(root|recovery)/verify": "/sys/rotate/(root|recovery)/verify",
  "/auth/jwt/cel/roles": "/auth/jwt/cel/role",
  "/auth/jwt/cel/roles/:name": "/auth/jwt/cel/role/:name",
  "/sys/internal/inspect/request/root": "/sys/internal/inspect/request",
  "/pki/ocsp/<base 64+URL encoded ocsp DER request>": "/pki/ocsp/:request",
};

/** The verb OpenBao wants, where the documentation has another. */
export const VERBS: Record<string, string> = {
  "GET /auth/jwt/oidc/poll": "POST",
};

/** Reads that OpenBao only answers as a list. */
export const LISTED = /^GET \/ldap\/static-role$/;

/** Names of methods that the rule in generate.ts would make worse. */
export const NAMES: Record<string, string> = {
  "GET /secret/:path": "readV1",
  "LIST /secret/:path": "listV1",
  "SCAN /secret/:path": "scanV1",
  "POST /secret/:path": "writeV1",
  "DELETE /secret/:path": "deleteV1",
  "GET /sys/pprof/": "readPprofIndex",
  "GET /ldap/static-role": "listStaticRole",
  "GET /pki/crl/rotate": "rotateCrl",
  "GET /pki/crl/rotate-delta": "rotateDeltaCrl",
};

/** Operations whose body is one argument, whatever it holds. */
export const WHOLE: [RegExp, string][] = [
  [/^POST \/secret\/:path$/, "The secret: its fields and their values."],
  [/^POST \/cubbyhole\//, "The secret: its fields and their values."],
  [
    /^POST \/sys\/wrapping\/wrap$/,
    "What to wrap: its fields and their values.",
  ],
  [
    /^POST \/sys\/workflows\/(execute|unauthed-execute|trace)\//,
    "The input of the workflow.",
  ],
];

/** Operations that send a file: what it holds, and its content type. */
export const UPLOAD: [RegExp, { holds: string; type?: string }][] = [
  [/^POST \/sys\/storage\/raft\/snapshot(-force)?$/, {
    holds: "The file with the snapshot.",
  }],
  [/^POST \/pki\/ocsp$/, {
    holds: "The file with the OCSP request, in DER.",
    type: "application/ocsp-request",
  }],
];

/** Operations that may answer with a file. */
export const FILES =
  /^GET \/pki\/(ca|ca\/pem|ca_chain|crl|crl\/pem|crl\/delta|crl\/delta\/pem|cert\/:serial\/raw(\/pem)?|issuer\/:issuer_ref\/(der|pem|crl(\/.*)?))$|^(GET|POST) \/pki\/ocsp|^GET \/ssh\/(issuer\/:issuer_ref\/)?public_key$|^GET \/sys\/(metrics|monitor|pprof\/.*|storage\/raft\/snapshot)$/;

/** Operations whose file has one type; with any other it must be JSON. */
export const PAGES: [RegExp, string | string[]][] = [
  // For the browser of who logs in. Its other answer holds a token.
  [/^GET \/auth\/jwt\/oidc\/callback$/, "text/html"],
  // What wrapTtl wrapped of the reads that answer with a file, all public.
  [/^POST \/sys\/wrapping\/unwrap$/, [
    "application/pkix-",
    "application/pem-certificate-chain",
    "application/x-pem-file",
    "application/ocsp-response",
    "text/plain",
  ]],
];

/** The only fields that are open; the rest of the answer is secret. */
export const OPEN: [RegExp, string[]][] = [
  [/^GET \/secret\/:path$/, []],
  [/^GET \/cubbyhole\//, []],
  [/^GET \/:secret-mount-path\/data\//, ["metadata"]],
  [/^POST \/sys\/wrapping\/unwrap$/, []],
  [/^GET \/database\/(static-)?creds\//, [
    "username",
    "ttl",
    "last_vault_rotation",
    "rotation_period",
    "rotation_schedule",
  ]],
  [/^GET \/ldap\/(static-cred|creds)\//, [
    "username",
    "dn",
    "distinguished_names",
    "ttl",
    "last_vault_rotation",
    "rotation_period",
  ]],
  [/^POST \/ldap\/library\/.*check-out$/, ["service_account_name"]],
  [/^GET \/rabbitmq\/creds\//, ["username"]],
  [/^POST \/kubernetes\/creds\//, [
    "service_account_name",
    "service_account_namespace",
  ]],
  [/^POST \/auth\/approle\/role\/.*\/(custom-)?secret-id$/, [
    "secret_id_ttl",
    "secret_id_num_uses",
  ]],
  [/^POST \/sys\/init$/, []],
  [/^GET \/sys\/raw\/:path$/, []],
  [/^POST \/sys\/workflows\/(execute|unauthed-execute|trace)\//, []],
  [/^GET \/sys\/internal\/inspect\/request\//, []],
  [/^(GET|POST|PUT|PATCH) \/sys\/external-keys\/configs\/:name$/, ["plugin"]],
  [/^GET \/transit\/(byok-)?export\//, ["name", "type"]],
  [/^GET \/transit\/backup\//, []],
  [/^POST \/transit\/datakey\//, ["ciphertext", "key_version"]],
  [/^POST \/transit\/decrypt\//, []],
];

/** Fields that are secret in an answer that is open otherwise. */
export const CLOSED: [RegExp, string[]][] = [
  [/^(GET|POST) \/auth\/token\/lookup/, ["id", "accessor"]],
  [/^LIST \/auth\/token\/accessors$/, ["keys"]],
  [/^LIST \/auth\/approle\/role\/.*secret-id$/, ["keys"]],
  [/totp\/(admin-)?generate$/, ["barcode", "url"]],
  [/^POST \/totp\/keys\//, ["barcode", "url"]],
  [/^GET \/totp\/code\//, ["code"]],
  [/oidc\/provider\/:name\/authorize$/, ["code"]],
  [/^(GET|POST) \/identity\/mfa\/method\//, [
    "integration_key",
    "secret_key",
    "api_token",
    "use_base64_key",
  ]],
  [/acme\/new-eab$/, ["key"]],
  [/^POST \/ssh\/(creds|issue)\//, ["key", "private_key"]],
  [/^POST \/(pki|sys)\/.*generate/, ["private_key", "encoded_token", "otp"]],
  [/^POST \/sys\/generate-(root|root-token|recovery-token)\//, [
    "encoded_token",
    "encoded_root_token",
    "otp",
  ]],
  [/^GET \/sys\/generate-(root|root-token|recovery-token)\//, [
    "encoded_token",
    "encoded_root_token",
    "otp",
  ]],
  // With init too: a server without recovery keys gives them at once.
  [/\/sys\/(rekey|rekey-recovery-key|rotate)\/.*(init|update|backup)$/, [
    "keys",
    "keys_base64",
  ]],
  [/^(POST|PATCH|GET) \/sys\/namespaces\/:path$/, [
    "key_shares",
    "unlock_key",
  ]],
  [/^POST \/sys\/control-group\/request$/, ["request_data"]],
  [/^POST \/(transit|sys\/tools)\/random/, ["random_bytes"]],
  [/^GET \/sys\/policies\/password\/:name\/generate$/, ["password"]],
  // The http device keeps its headers there, a bearer token among them.
  [/^GET \/sys\/audit$/, ["options"]],
  [/^POST \/sys\/decode-token$/, ["token"]],
];

/** Writes whose answer is open though the documentation does not show it. */
export const KNOWN_OPEN =
  /^(POST|PATCH) \/transit\/keys\/:name(\/(rotate|config|import|import_version))?$/;

/** Writes whose answer is secret when the documentation does not show it. */
export const UNSURE = /^(POST|PUT|PATCH|DELETE) /;

/** What cannot be undone, or can lock everybody out. */
export const CONFIRM: RegExp[] = [
  /^DELETE \/sys\/(mounts|auth|audit|raw|namespaces)\//,
  /^POST \/sys\/raw\//,
  /^POST \/sys\/(init|seal|step-down|remount)$/,
  /^PUT \/sys\/namespaces\/:path\/seal$/,
  /^POST \/sys\/leases\/revoke-(force|prefix)\//,
  /^POST \/sys\/storage\/raft\/(remove-peer|snapshot|snapshot-force|bootstrap)$/,
  /^POST \/sys\/(rekey|rekey-recovery-key|rotate\/\(root\|recovery\))\/(update|verify)$/,
  /^DELETE \/sys\/(rekey|rotate)\/(\(root\|recovery\)\/)?(backup|recovery-key-backup)$/,
  /^POST \/sys\/rotate(\/keyring|\/root)?$/,
  /^POST \/sys\/generate-(root|root-token|recovery-token)\/update$/,
  /^DELETE \/pki\/(root|issuer\/:issuer_ref|key\/:key_ref)$/,
  /^POST \/pki\/(issuer\/:issuer_ref\/revoke|root\/replace)$/,
  /^DELETE \/transit\/keys\/:name$/,
  /^POST \/transit\/keys\/:name\/trim$/,
  /^DELETE \/ssh\/(config\/ca|issuer\/:issuer_ref)$/,
  /^DELETE \/:secret-mount-path\/metadata\//,
  /^(POST|PUT) \/:secret-mount-path\/destroy\//,
  /^POST \/(ldap|database)\/rotate-root/,
  /^POST \/identity\/(entity\/merge|entity\/batch-delete)$/,
  /^POST \/auth\/token\/revoke-orphan$/,
  // Version 1 keeps no older versions, and with a path of metadata/... this
  // deletes all versions in a store of version 2.
  /^DELETE \/secret\/:path$/,
  /^DELETE \/cubbyhole\//,
  // A role made again has another role id, and its secret ids are gone.
  /^DELETE \/auth\/approle\/role\/:role_name$/,
  /^DELETE \/totp\/keys\//,
  /^DELETE \/identity\/(oidc\/(key|client)|(entity|group)\/(id|name)|mfa\/method\/totp)\//,
  /^POST \/identity\/mfa\/method\/totp\/admin-destroy$/,
  /^DELETE \/sys\/external-keys\/configs\/:\w+(\/keys\/:key_name)?$/,
  // After rotate-root nobody else knows the password that is in there.
  /^DELETE \/(database\/config\/:name|ldap\/config)$/,
  /^POST \/transit\/restore/,
];

/** The argument that confirm repeats, where it is not the last in the path. */
export const TARGETS: [RegExp, string][] = [
  [/\/remove-peer$/, "server_id"],
  [/^POST \/sys\/remount$/, "from"],
  [/\/totp\/admin-destroy$/, "entity_id"],
];

const REPLACES =
  " Replaces the whole of it: what is left out goes back to its default.";

/** What the description of a method adds of its own. */
export const NOTES: [RegExp, string][] = [
  [
    /^POST \/auth\/approle\/role\/:role_name\/bind-secret-id$/,
    " Documented, but OpenBao 2.7.4 refuses it: use writeRole.",
  ],
  [/^POST \/pki\/issuer\/:issuer_ref$/, REPLACES + " See patchIssuer."],
  [/^POST \/pki\/roles\/:name$/, REPLACES + " See patchRoles."],
  [/^POST \/auth\/jwt\/cel\/roles\/:name$/, REPLACES + " See patchCelRole."],
  [/^POST \/sys\/policies\/acl\/:name$/, REPLACES + " See patchPoliciesAcl."],
  [/^POST \/sys\/namespaces\/:path$/, REPLACES + " See patchNamespaces."],
  [
    /^POST \/sys\/quotas\/rate-limit\/:name$/,
    REPLACES +
    " Without path the quota holds for the whole server or namespace.",
  ],
  [
    /^(POST|PUT) \/sys\/external-keys\/configs\/:\w+$/,
    REPLACES + " See patchConfigs.",
  ],
  [
    /^(POST|PUT) \/sys\/external-keys\/configs\/:\w+\/keys\/:key_name$/,
    REPLACES + " See patchConfigsKeys.",
  ],
  [
    /^POST \/auth\/jwt\/role\/:name$/,
    " On a role that exists, role_type, bound_claims_type, callback_mode and oidc_disable_confirmation go back to their default when they are left out.",
  ],
  [
    /^POST \/auth\/kubernetes\/role\/:name$/,
    " On a role that exists, bound_service_account_namespace_selector is emptied when it is left out.",
  ],
  [
    /^DELETE \/(ldap\/static-role\/:role_name|database\/static-roles\/:name)$/,
    " Only OpenBao knows the password of its account, and this deletes it: read it first if you still need it.",
  ],
  [
    /^(POST|DELETE) \/transit\/keys\/:name\/soft-delete(-restore)?$/,
    " For a key that does not exist OpenBao answers 204 without data.",
  ],
  [/^POST \/sys\/config\/cors$/, REPLACES + " It always switches CORS on."],
  [
    /^POST \/identity\/mfa\/method\/\w+\/:method_id$/,
    " What is left out, except method_name and username_format, goes back to its default. Without method_id it makes a new method, but with a method_name that is in use it replaces that one, also one of another type. With an id that does not exist nothing happens, and OpenBao does not say so.",
  ],
  [
    /^POST \/(pki\/key\/:key_ref|(ssh|rabbitmq)\/roles\/:name|rabbitmq\/config\/(connection|lease)|sys\/workflows\/manage\/:path|auth\/(jwt|kubernetes)\/config|auth\/ldap\/users\/:username|sys\/(quotas\/config|policy\/:name))$/,
    REPLACES,
  ],
  [
    /^(PUT|POST) \/:secret-mount-path\/(destroy|undelete|delete)\/:path$/,
    " OpenBao answers the same when there is nothing of that name: read it afterwards to be sure.",
  ],
  [
    /^POST \/ldap\/library\/:set_name$/,
    " Every account that is new to the set gets another password at once.",
  ],
  [
    /^DELETE \/ldap\/library\/:set_name$/,
    " Only OpenBao knows the passwords of its accounts, and this deletes them.",
  ],
  [
    /^POST \/(database\/static-roles\/:name|ldap\/static-role\/:role_name)$/,
    " Making the role changes the password of its account at once.",
  ],
  [/^POST \/auth\/kerberos\/config$/, REPLACES],
  [
    /^PATCH \/ssh\/issuer\/:issuer_ref$/,
    " Documented, but OpenBao 2.7.4 refuses it: use writeIssuer.",
  ],
  [
    /^LIST \/certs\/revocation-queue$/,
    " Documented, but OpenBao 2.7.4 does not have it.",
  ],
  [/^POST \/pki\/revoke(-with-key)?$/, " A revocation cannot be taken back."],
  [
    /^POST \/secret\/:path$/,
    " For a store of version 1: on one of version 2 the path reaches its own operations, such as destroy, without their confirm.",
  ],
  [
    /^POST \/totp\/keys\//,
    " Replaces the key when there is one of that name, and its codes stop working.",
  ],
];

/** Operations that only need confirm when an argument is set. */
export const WHEN: [RegExp, string][] = [
  [/^POST \/transit\/restore/, "force"],
];

/** Answers that OpenBao gives once and never again. */
export const ONCE: RegExp[] = [
  /^POST \/sys\/init$/,
  /^POST \/sys\/(rekey|rekey-recovery-key|rotate\/\(root\|recovery\))\/update$/,
  /^POST \/sys\/rotate\/\(root\|recovery\)\/init$/,
  /^POST \/sys\/generate-(root|root-token|recovery-token)\/(attempt|update)$/,
  /^POST \/sys\/namespaces\/:path$/,
  /^POST \/sys\/wrapping\/(unwrap|rewrap)$/,
  /^POST \/pki\/(root|intermediate|issuers)\/.*generate/,
  /^POST \/pki\/(root\/rotate|intermediate\/cross-sign)/,
  /^POST \/ssh\/issue\//,
  /^POST \/ldap\/library\/.*check-out$/,
  /^POST \/pki\/(.*\/)?issue\//,
  /^POST \/auth\/approle\/role\/.*\/secret-id$/,
  /^POST \/auth\/token\/create/,
  /^POST \/pki\/keys\/generate/,
  /^POST \/pki\/.*acme\/new-eab$/,
  /^POST \/totp\/keys\//,
  /^POST \/identity\/mfa\/method\/totp\/(admin-)?generate$/,
];

/** Statuses that are an answer, besides those its arguments ending in code name. */
export const ANSWERS: [RegExp, number[]][] = [
  [/^(GET|HEAD) \/sys\/health$/, [429, 472, 473, 501, 503]],
];

/**
 * Operations that go without a token though the OpenAPI document is silent.
 * With a login such a call sends no token, so one too many here breaks it.
 */
export const ANONYMOUS =
  /^POST \/auth\/(kerberos|ldap|radius)\/login(\/:username)?$|^GET \/auth\/jwt\/oidc\/poll$|^ACME |^GET \/pki\/cert\/ca$|^POST \/sys\/(storage\/raft\/(join|bootstrap)$|workflows\/unauthed-execute\/)|\/sys\/generate-recovery-token\/|\/sys\/rekey-recovery-key\//;

/**
 * Operations the OpenAPI document calls unauthenticated, that yet refuse or
 * leave things out when there is no token.
 */
export const NOT_ANONYMOUS = /^GET \/sys\/internal\/(ui\/|specs\/openapi$)/;

/** Arguments whose value is a secret. */
export const SECRET_ARGUMENT =
  /^(password|passwd|bindpass|secret|secret_id|secret_id_accessor|client_secret|oidc_client_secret|client_token|token|id_token|jwt|token_reviewer_jwt|service_account_jwt|private_key|pem_bundle|pem_json|pem_keys_private|client_tls_key|leader_client_key|key|plaintext|input|data|options_secret|passcode|otp|code|api_token|secret_key|integration_key|settings_file_base64|connection_url|credential_config|backup|ciphertext_key|keytab|unseal_key|value|mfa_payload|code_verifier|authorization|url_secret|password_hash|accessor|batch_input|extra|payload|tls_certificate_key|provider_config|env|auto_join|encoded_token|client_nonce)$/;

const MOUNT_CONFIG = [
  "default_lease_ttl",
  "max_lease_ttl",
  "audit_non_hmac_request_keys",
  "audit_non_hmac_response_keys",
  "listing_visibility",
  "passthrough_request_headers",
  "allowed_response_headers",
  "plugin_version",
];

/** Fields that go in an object, and that object. At the top they are ignored. */
export const NESTED: [RegExp, Record<string, string[]>][] = [
  [/^(POST|PATCH) \/:secret-mount-path\/data\/:path$/, { options: ["cas"] }],
  [/^POST \/sys\/mounts\/:path$/, {
    config: [...MOUNT_CONFIG, "force_no_cache"],
    options: ["version"],
  }],
  [/^POST \/sys\/auth\/:path$/, {
    config: [...MOUNT_CONFIG, "case_sensitive_alias"],
  }],
  [/^POST \/sys\/auth\/:path\/tune$/, {
    user_lockout_config: [
      "lockout_threshold",
      "lockout_duration",
      "lockout_counter_reset",
      "lockout_disable",
    ],
  }],
  [/^POST \/transit\/(encrypt|decrypt|rewrap|hmac|sign|verify)\//, {
    batch_input: ["reference"],
  }],
];

/**
 * Fields whose type the sources have too narrow. A list may also be given as
 * one text with commas.
 */
export const TYPED: [RegExp, Record<string, "duration" | "list">][] = [
  [/^POST \/sys\/(mounts|auth)\/:path\/tune$/, {
    default_lease_ttl: "duration",
    max_lease_ttl: "duration",
  }],
  [/^POST \/auth\/(ldap|kerberos|radius)\/(groups|users)\//, {
    policies: "list",
    groups: "list",
  }],
  [/^POST \/ldap\/library\//, { service_account_names: "list" }],
  [/^POST \/pki\/(issuer\/:issuer_ref\/)?sign-verbatim/, {
    user_ids: "list",
    ext_key_usage_oids: "list",
  }],
];

/** A field without which an answer is a refusal, and what to say then. */
export const NEEDS: [RegExp, { field: string; why: string }][] = [
  [/^POST \/auth\/jwt\/oidc\/auth_url$/, {
    field: "auth_url",
    why:
      "OpenBao gives the reason only in its own log. Mostly the role does not allow this redirect_uri",
  }],
];

/** Fields in an object that the documentation calls by another name. */
export const RENAMED: Record<string, string> = {
  lockout_counter_reset: "lockout_counter_reset_duration",
};

/** Fields that the documentation lacks, has elsewhere or gives no type. */
export const ADDED: [RegExp, Param[]][] = [
  [/^POST \/auth\/kerberos\/config$/, [
    {
      name: "remove_instance_name",
      type: "boolean",
      required: false,
      description:
        "Removes the instance name from a service principal name in the keytab, so that foo/localhost@example.com becomes foo@example.com. Defaults to false.",
    },
    {
      name: "add_group_aliases",
      type: "boolean",
      required: false,
      description:
        "Adds the LDAP groups found for the user as group aliases. Defaults to false.",
    },
    {
      name: "decode_pac",
      type: "boolean",
      required: false,
      description:
        "Whether to decode the PAC (Privilege Attribute Certificate) from the Kerberos ticket. Defaults to true.",
    },
  ]],
];

/**
 * Fields that the documentation gives an operation and OpenBao ignores, mostly
 * because one list stands for several paths.
 */
export const IGNORED: [RegExp, string[]][] = [
  // Only the path of a role makes a token with the limits of that role, and
  // OpenBao refuses entity_alias without one.
  [/^POST \/auth\/token\/create(-orphan)?$/, ["role_name", "entity_alias"]],
  [/^POST \/sys\/capabilities-self$/, ["token"]],
  [/^PATCH \/sys\/namespaces\/:path$/, ["seal", "pgp_keys"]],
  // It switches CORS on whatever this says.
  [/^POST \/sys\/config\/cors$/, ["enable"]],
  [/^POST \/sys\/quotas\/rate-limit\/:name$/, ["type"]],
  [/^POST \/sys\/storage\/raft\/autopilot\/configuration$/, [
    "disable_upgrade_migration",
  ]],
  [/^POST \/identity\/group\/name\/:name$/, ["id"]],
  [/^(POST|PATCH) \/pki\/roles\/:name$/, ["backend"]],
  // They belong to the answer of the read.
  [/^POST \/totp\/code\/:name$/, ["generated", "expire_time", "period"]],
  [/^POST \/transit\/keys\/:name(\/import)?$/, ["context"]],
  // They belong to the list on the same path.
  [
    /^(POST|PATCH) \/(:secret-mount-path\/metadata|auth\/approle\/role\/:role_name\/secret-id$|sys\/raw|sys\/workflows\/manage)/,
    ["after", "limit"],
  ],
  // It belongs to /config.
  [/^POST \/auth\/kerberos\/config\/ldap$/, ["decode_pac"]],
  // The name in the path wins.
  [/^POST \/ldap\/library\//, ["name"]],
  // Only a login method takes it.
  [/^POST \/sys\/mounts\/:path$/, ["case_sensitive_alias"]],
  // The OpenAPI document mixes this role up with that of CEL.
  [/^POST \/auth\/jwt\/role\/:name$/, ["cel_program", "message"]],
  // These always answer for the default issuer.
  [
    /^GET \/pki\/((cert\/)?(ca|crl|delta-crl)|ca\/pem|crl\/(pem|delta|delta\/pem))$/,
    [
      "issuer_ref",
    ],
  ],
  [/^POST \/pki\/(config\/ca|issuers\/import\/(bundle|cert))$/, [
    "certificate",
  ]],
  [/^POST \/pki\/intermediate\/set-signed$/, ["pem_bundle"]],
  [/^POST \/pki\/intermediate\/cross-sign$/, ["type"]],
  [/^POST \/pki\/root\/replace$/, ["default_follows_latest_issuer"]],
  [/^POST \/pki\/tidy$/, ["revocation_queue_safety_buffer"]],
  [/^POST \/transit\/(encrypt|decrypt|rewrap|datakey)\//, ["nonce"]],
];

/** Operations that take more than they declare: a plugin's fields, or a handler of its own. */
export const TAKES_MORE =
  /^POST \/(database\/config\/:name|sys\/unseal|auth\/jwt\/role\/:name)$/;

/**
 * Headers that the documentation lists among the fields. The client secret has
 * a field of its own.
 */
export const HEADERS = /^(Authorization|Basic)$/;

/**
 * Parameters in a path that may be left out, though not documented so. Without
 * its path a list starts at the top.
 */
export const OPTIONAL =
  /^POST \/identity\/mfa\/method\/\w+\/:method_id$|^(LIST|SCAN|GET) .*\/:(path|prefix)$/;

/** Arguments that are a secret for some operations only. */
export const SECRET_HERE: [RegExp, RegExp][] = [
  // The id of a token is the token.
  [/^POST \/auth\/token\/create/, /^id$/],
  [/^POST \/sys\/audit\/:path$/, /^options$/],
  // An otpauth:// address, with the key in it.
  [/^POST \/totp\/keys\//, /^url$/],
];

/** Names that look like those of a secret, and what they hold. */
export const NO_SECRET: [RegExp, string][] = [
  [/^password_policy$/, "the name of a policy"],
  [/^password_authentication$/, "how the password is sent"],
  [/^private_key_format$/, "the format of a key"],
  [/^root_token_pgp_key$/, "a public key"],
];

const SUBJECT =
  "country locality organization ou postal_code province street_address";
const TOKEN =
  "token_bound_cidrs token_explicit_max_ttl token_no_default_policy token_num_uses token_period token_strictly_bind_ip token_type";

/**
 * Fields that go in the argument options, for the registry lists a type only
 * when none of its methods has more than thirty arguments.
 */
export const RARE: [RegExp, string[]][] = ([
  [
    /^POST \/auth\/(cert\/certs\/:name|jwt\/role\/:name|kerberos\/config\/ldap)$/,
    TOKEN,
  ],
  [
    /^POST \/auth\/ldap\/config$/,
    TOKEN +
    " connection_timeout request_timeout max_page_size dereference_aliases username_as_alias",
  ],
  [
    /^POST \/pki\/(root\/(sign-intermediate|generate\/:type|rotate\/:type)|issuer\/:issuer_ref\/sign-intermediate|issuers\/generate\/.*|intermediate\/(generate\/:type|cross-sign))$/,
    SUBJECT + " serial_number exclude_cn_from_sans",
  ],
  [
    /^(POST|PATCH) \/pki\/roles\/:name$/,
    SUBJECT +
    " allow_globs_in_identity_templates allow_wildcard_certificates allowed_domains_template allowed_ip_sans_cidr allowed_other_sans allowed_serial_numbers allowed_uri_sans_template allowed_user_ids basic_constraints_valid_for_non_ca cn_validations code_signing_flag email_protection_flag enforce_hostnames ext_key_usage_oids not_after_bound not_before_bound not_before_duration policy_identifiers signature_bits use_pss",
  ],
  [
    /^POST \/ssh\/roles\/:name$/,
    "algorithm_signer allow_commas_in_identity_templates allow_wildcards_in_identity_templates allow_empty_principals default_extensions_template default_user_template",
  ],
  [
    /^POST \/database\/config\/:name$/,
    "consistency disable_escaping local_datacenter max_connection_lifetime max_idle_connections protocol_version socket_keep_alive tls_server_name",
  ],
] as [RegExp, string][]).map(([id, names]) => [id, names.split(" ")]);
