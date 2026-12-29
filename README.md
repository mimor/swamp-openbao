# @mimor/openbao

A [swamp](https://swamp-club.com) extension for [OpenBao](https://openbao.org).
It has two parts:

- **A vault backend**, `@mimor/openbao`. swamp takes its secrets from a
  key-value store of OpenBao, with an AppRole login. It only reads, unless you
  say otherwise.
- **A client of the whole API**, in 34 types with one method for each of the 707
  operations in OpenBao's API documentation.

Written for OpenBao 2.7.4.

| Type                                  | Works on                                                      | Methods |
| ------------------------------------- | ------------------------------------------------------------- | ------- |
| `@mimor/openbao/system/cluster`       | the servers: initialising, seal, health, leader, raft storage | 22      |
| `@mimor/openbao/system/keys`          | the server's keys: rekey, rotation, new root tokens           | 48      |
| `@mimor/openbao/system/external-keys` | keys that another system holds                                | 16      |
| `@mimor/openbao/system/mounts`        | engines, login methods, plugins, audit devices                | 26      |
| `@mimor/openbao/system/access`        | policies, capabilities, namespaces, locked users              | 36      |
| `@mimor/openbao/system/leases`        | leases and wrapped answers                                    | 13      |
| `@mimor/openbao/system/workflows`     | workflows                                                     | 8       |
| `@mimor/openbao/system/settings`      | quotas, loggers, CORS, headers, raw storage                   | 31      |
| `@mimor/openbao/system/diagnosis`     | metrics, logs, profiles, counters                             | 28      |
| `@mimor/openbao/auth/token`           | tokens and their roles                                        | 19      |
| `@mimor/openbao/auth/approle`         | the AppRole login                                             | 42      |
| `@mimor/openbao/auth/cert`            | the login with a TLS certificate                              | 10      |
| `@mimor/openbao/auth/jwt`             | the JWT and OIDC login                                        | 16      |
| `@mimor/openbao/auth/kerberos`        | the Kerberos login                                            | 9       |
| `@mimor/openbao/auth/kubernetes`      | the login with a Kubernetes service account                   | 8       |
| `@mimor/openbao/auth/ldap`            | the LDAP login                                                | 11      |
| `@mimor/openbao/auth/radius`          | the RADIUS login                                              | 7       |
| `@mimor/openbao/auth/userpass`        | the login with a password                                     | 7       |
| `@mimor/openbao/identity/entities`    | entities, groups and their aliases                            | 38      |
| `@mimor/openbao/identity/mfa`         | second factors                                                | 23      |
| `@mimor/openbao/identity/oidc`        | identity tokens and the OIDC provider                         | 36      |
| `@mimor/openbao/kv`                   | key-value stores, version 1 and 2                             | 23      |
| `@mimor/openbao/pki/issuers`          | authorities and their keys                                    | 30      |
| `@mimor/openbao/pki/roles`            | roles, settings and tidying                                   | 27      |
| `@mimor/openbao/pki/certificates`     | issuing, signing and reading certificates, ACME               | 29      |
| `@mimor/openbao/pki/revocation`       | revoking, revocation lists, OCSP                              | 22      |
| `@mimor/openbao/transit`              | encryption, signatures and keys                               | 31      |
| `@mimor/openbao/ssh`                  | SSH certificates and one-time passwords                       | 26      |
| `@mimor/openbao/database`             | database credentials                                          | 17      |
| `@mimor/openbao/ldap`                 | LDAP credentials                                              | 22      |
| `@mimor/openbao/kubernetes`           | Kubernetes service account tokens                             | 9       |
| `@mimor/openbao/rabbitmq`             | RabbitMQ credentials                                          | 7       |
| `@mimor/openbao/totp`                 | one-time codes                                                | 6       |
| `@mimor/openbao/cubbyhole`            | the private store of a token                                  | 4       |

## Installation

```sh
swamp extension pull @mimor/openbao
```

Needs swamp `20261013.185836.0` or newer.

## The vault backend

One vault is one path in a key-value store of version 2. One entry under it is
one secret, held in the field `value`. Make an AppRole whose policy reads that
path:

```hcl
path "secret/data/swamp/*" {
  capabilities = ["read"]
}
path "secret/metadata/swamp" {
  capabilities = ["list"]
}
path "secret/metadata/swamp/" {
  capabilities = ["list"]
}
```

Then tell swamp where it is. The secret id stays out of the configuration: give
the name of a file or of an environment variable that holds it.

```sh
swamp vault create @mimor/openbao bao --config '{
  "address": "https://bao.example.net:8200",
  "roleId": "5f6c0d2e-0000-0000-0000-000000000000",
  "secretIdFile": "/run/credentials/swamp/secret-id",
  "path": "swamp"
}'
swamp vault list-keys bao
```

A definition uses it like any vault: `${{ vault.get(bao, gitea-token) }}`.

| Setting        | Default     | Meaning                                                            |
| -------------- | ----------- | ------------------------------------------------------------------ |
| `address`      | required    | Address of the server.                                             |
| `roleId`       | required    | The role id of the AppRole.                                        |
| `secretIdFile` | one of both | File that holds the secret id. Read at every login.                |
| `secretIdEnv`  | one of both | Environment variable that holds the secret id.                     |
| `path`         | the top     | Path in the store that holds the secrets.                          |
| `mount`        | `secret`    | Mount of the store.                                                |
| `field`        | `value`     | Field of an entry that holds the secret.                           |
| `writable`     | `false`     | Lets swamp write here.                                             |
| `loginMount`   | `approle`   | Mount of the AppRole login.                                        |
| `namespace`    | none        | Namespace of the store and the login.                              |
| `caCertFile`   | none        | PEM file of the authority that signed the server's certificate.    |
| `allowHttp`    | `false`     | Allows http to another machine, which sends every secret readable. |

Every swamp command logs in again, so do not limit the secret id to a number of
uses. The vault keeps its token in memory only and never looks for a secret
anywhere else: when OpenBao is sealed or away, a read fails and says so.

With `writable: true` a write also needs `create`, `update` and `read` on
`secret/data/swamp/*`. It leaves the other fields of the entry alone, and fails
when somebody else wrote the entry at the same moment. swamp stores what a
method marks as secret in its default vault. One that only reads cannot be that,
so with more than one vault name the default in `.swamp.yaml`:

```yaml
defaultVault: default
```

Without it swamp picks a vault by its type, and that may be this one.

## The client

One definition is one server and one way in:

```sh
swamp behavior create @mimor/openbao/kv app-secrets \
  --global-arg address=https://bao.example.net:8200 \
  --global-arg 'token=${{ vault.get(default, bao-token) }}'
swamp behavior run app-secrets listMetadata --input path=app
swamp behavior run app-secrets readData --input path=app/db
```

[docs/methods.md](https://github.com/mimor/swamp-openbao/blob/main/docs/methods.md)
lists every operation with its method.
`swamp behavior type describe @mimor/openbao/kv` shows the arguments. They have
the names and the meaning they have in
[OpenBao's documentation](https://openbao.org/docs/api/); an argument it calls
required is described as such, and OpenBao itself refuses when it is missing. A
field that belongs in an object goes in that object, as in
`--input 'options={"cas":0}'` for `writeData`, and one that OpenBao ignores on a
path is left out here. The policies and groups of a group or user of `ldap`,
`kerberos` and `radius`, and the accounts of an LDAP library, take a list as
well as text with commas.

Every type takes the same global arguments:

| Argument                          | By default      | Meaning                                                                                                                                                                         |
| --------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `address`                         | `BAO_ADDR`      | Address of the server.                                                                                                                                                          |
| `namespace`                       | `BAO_NAMESPACE` | Namespace to work in.                                                                                                                                                           |
| `token`                           | `BAO_TOKEN`     | A token. Use a vault expression.                                                                                                                                                |
| `tokenFile`                       | none            | File that holds the token.                                                                                                                                                      |
| `login`                           | none            | Logs in for a token: `method` (`approle`, `userpass`, `ldap`, `radius`, `jwt`, `kubernetes`, `cert`), `mount`, `role` or `username`, and `secret`, `secretFile` or `secretEnv`. |
| `caCertFile`                      | `BAO_CACERT`    | PEM file of the authority that signed the server's certificate.                                                                                                                 |
| `clientCertFile`, `clientKeyFile` | none            | Certificate and key for the `cert` login.                                                                                                                                       |
| `allowHttp`                       | `false`         | Allows http to another machine.                                                                                                                                                 |

Every method also takes:

- `mount`, where the engine or login method is not at its usual place.
- `record`, the name to store the answer under. By default it is made from the
  method and what it was asked about.
- `wrapTtl`, which has OpenBao wrap the answer.
- `options`, on the few writes with more than thirty fields, such as `pki/roles`
  `writeRoles`: an object with the less common ones.
- `extra`, on a write: further fields for the body, such as those of a database
  plugin.

### With a login

With `login` every run makes a token of its own, which stays valid on the server
until it expires. What it handed out goes with it:

- **Credentials and child tokens end when that token ends**, whatever duration
  their record shows: those of `readCreds` and `writeCreds`, an account from
  `ldap` `libraryCheckOut`, which then goes back and gets another password, and
  the tokens of `auth/token` `create` and `createByRoleName`. A certificate of a
  `pki/roles` role with `generate_lease` is revoked then. Let the role's tokens
  live at least as long as what you ask for, or use `token` or `tokenFile`. For
  a token there is also `createOrphan`.
- **A cubbyhole belongs to one token**, so no later run can read what
  `cubbyhole` `writeSecret` stored. Use `token` or `tokenFile` there.

For anything else a short lifetime is best.

### What is stored

An answer is stored in two records. `<name>` holds what is open, and
`<name>-secret` what is not: a password, a token, a private key, everything a
key-value store gives. swamp puts each field of the second in a vault and keeps
a reference, so another definition can use it without anybody seeing it:

```sh
--global-arg 'password=${{ data.latest("app-secrets", "readData-secret").attributes.password }}'
```

(run `readData` with `--input record=readData` for that name). A field whose
name looks like a secret goes to the second record wherever it turns up, and so
does a private key under any name, as `format=pem_bundle` gives it. Where the
documentation does not say what a write answers, all of it does. An empty field
is no secret and stays in the first record. When an answer holds no secret at
all, the second record is not written, and the one of an earlier run stays:
`secrets` in the first says what this run stored.

A whole number above 9007199254740991 is stored as text, for JavaScript would
round it. Of a `transit` batch in which some items fail, the run says how many
in a warning, which is in the record too. `encrypt` and `decrypt` fail the run
instead and keep nothing, unless `partial_failure_response_code` is 200.

swamp keeps the last ten versions of a record. By default the name says only
what is in the path, with a short code behind it where two could be the same, so
every `pki/certificates` `issue` for one role writes to the same record, and so
does every new token. **Give what must stay a `record` of its own.** Otherwise
the eleventh pushes out the first, and an expression with `data.latest` moves on
to the newest.

An answer that is a file, such as a raft snapshot or a certificate in DER, is
stored as `<name>-file`. Of a file swamp keeps five versions. **A raft snapshot
holds every secret of the server, encrypted with its own key.** One that broke
off half way fails the run.

Some answers come once: the keys of `writeInit`, a new secret id, a new private
key. Before such a request the method stores a trial secret, `<name>-ready`, and
sends nothing when that fails.

`writeInit` puts all unseal keys and the root token in swamp's default vault.
**That vault must not be in the server they open**, and whoever reads it can
open the server alone. Move the keys to where they belong, or have them
encrypted with `pgp_keys`.

### What cannot be undone

A method that destroys something, or can lock everybody out, sends nothing until
the argument `confirm` repeats its target:

```sh
swamp behavior create @mimor/openbao/system/mounts bao-mounts \
  --global-arg address=https://bao.example.net:8200 \
  --global-arg 'token=${{ vault.get(default, bao-token) }}'
swamp behavior run bao-mounts deleteMounts --input path=old --input confirm=old
```

Where there is no single target, as with `seal`, or `entityMerge` and
`entityBatchDelete` with their lists, `confirm` is the name of the method.
`transit` `restore` asks only with `force`, which replaces a key that is there.

Where a method hits a whole engine, as `pki/issuers` `deleteRoot` does,
`confirm` is its `mount`. Elsewhere `confirm` does not name the mount:
`pki/issuers` `deleteIssuer` with `default` passes on every one, so give the id
of the issuer.

A delete that can be made again, such as that of a role or a policy, does not
ask (a static role made again sets a new password, though), and neither does
`deleteData`, which `undelete` takes back. A write that replaces what was there
does not ask either: `totp` `writeKeys` on a name that exists makes a new key,
and the old codes stop working. `kv` `writeV1` on a store of version 2 can reach
`destroy/...` without being asked. Many writes that OpenBao calls an update put
every field you leave out back to its default, as `pki/issuers` `writeIssuer`
does. Where this is known, the description says so.

A revocation cannot be taken back and yet does not ask: `pki/revocation`
`revoke` and `revokeWithKey`, `system/leases` `leasesRevoke`, `auth/token`
`revoke`, `revokeAccessor` and `revokeSelf`, which end the child tokens and the
leases of the token too, and `auth/approle` `roleSecretIdDestroy` and
`roleSecretIdAccessorDestroy`.

## Errors

A refusal fails the run with OpenBao's own reason, and stores no answer:

```text
readMounts: OpenBao answers 403 permission denied
```

An error never holds a token or a secret argument. A redirect is not followed,
for the token would go along: set `address` to the active node.

When the connection breaks during a write, nobody can tell whether OpenBao did
it. The error says so: look before you run it again.

## Development

`extensions/behaviors/*.ts` is generated, so do not edit it:

- `spec/openapi.json` is what an OpenBao server says about itself, and
  `spec/catalogue.json` joins that with the API documentation.
  `deno task catalogue <website/content/docs/api> spec/openapi.json spec/catalogue.json`
  makes it from a checkout of OpenBao.
- `tools/rules.ts` holds what neither of them says: what is secret, what cannot
  be undone, and where the documentation is wrong.
- `deno task generate` makes the types from these.

```sh
deno task fmt:check
deno task lint
deno task check
deno task test
```

The tests run every method against an in-memory stand-in and never reach a
server. The terms used here are in
[GLOSSARY.md](https://github.com/mimor/swamp-openbao/blob/main/GLOSSARY.md).

## Licence

MPL-2.0, see [LICENSE](LICENSE). The descriptions of operations and arguments
come from OpenBao's documentation, which has the same licence.
