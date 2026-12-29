# Proving

What ran against a real OpenBao before `@mimor/openbao` was first published. The
runs used version 2026.12.29.1 of the extension, content hash `ac8da9b16c5f…`,
and OpenBao 2.7.4 in throwaway containers. Every secret in them was made up, and
every container was removed after its run. No server that anyone uses was
touched.

## Verdict

**Proven.** The maintainer judged it so on 2026-12-29.

Of the 707 methods, 703 did their work against a real server. The other four are
operations that are documented, but that OpenBao 2.7.4 refused or does not have.
They are under [Not run](#not-run).

Version 2026.12.28.8 went through the same runs with the same result and was
judged proven. It had 13 types; this version has the same operations in 34, with
the less common fields of some methods in `options`. An earlier round, on
version 2026.12.28.5, was judged not proven. What it showed is under
[Found](#found), and is mended.

## The bar

- Every method runs against a real OpenBao 2.7.4, the dangerous ones included.
- Accounts that OpenBao makes, changes or withdraws are tried on the service
  itself: a login that should work does, and one that should not is refused.
- What the methods store is the same as what the server answers.
- No secret stands in an open record, nor on the disk of the swamp repository.
- A method that cannot be undone refuses until `confirm` repeats its target.

## Coverage

A method counts when at least one call of it succeeded.

| Type                   | Methods | Succeeded |
| ---------------------- | ------- | --------- |
| `system/cluster`       | 22      | 21        |
| `system/keys`          | 48      | 48        |
| `system/external-keys` | 16      | 16        |
| `system/mounts`        | 26      | 26        |
| `system/access`        | 36      | 36        |
| `system/leases`        | 13      | 13        |
| `system/workflows`     | 8       | 8         |
| `system/settings`      | 31      | 31        |
| `system/diagnosis`     | 28      | 28        |
| `auth/token`           | 19      | 19        |
| `auth/approle`         | 42      | 41        |
| `auth/cert`            | 10      | 10        |
| `auth/jwt`             | 16      | 16        |
| `auth/kerberos`        | 9       | 9         |
| `auth/kubernetes`      | 8       | 8         |
| `auth/ldap`            | 11      | 11        |
| `auth/radius`          | 7       | 7         |
| `auth/userpass`        | 7       | 7         |
| `identity/entities`    | 38      | 38        |
| `identity/mfa`         | 23      | 23        |
| `identity/oidc`        | 36      | 36        |
| `kv`                   | 23      | 23        |
| `pki/issuers`          | 30      | 30        |
| `pki/roles`            | 27      | 27        |
| `pki/certificates`     | 29      | 29        |
| `pki/revocation`       | 22      | 21        |
| `transit`              | 31      | 31        |
| `ssh`                  | 26      | 25        |
| `database`             | 17      | 17        |
| `ldap`                 | 22      | 22        |
| `kubernetes`           | 9       | 9         |
| `rabbitmq`             | 7       | 7         |
| `totp`                 | 6       | 6         |
| `cubbyhole`            | 4       | 4         |

## Runs

All on 2026-12-29, in UTC. Except for the runs under
[Through swamp](#through-swamp), a script called the methods directly, with the
same arguments and checks.

### Running the server

| Step                                                         | Result                                                                  |
| ------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Initialise, unseal, seal                                     | done; the unseal keys and root token are in the secret record only      |
| Rekey and rotate, with verification and with PGP backup      | done, for unseal keys and for recovery keys                             |
| Generate a root token                                        | done                                                                    |
| Generate a recovery token, server in recovery mode           | the decoded token reads the raw storage                                 |
| Snapshot, change a value, restore                            | the old value is back                                                   |
| Three raft nodes: join, demote, promote, step down, remove   | done; another node took over after the step-down                        |
| Move an engine to another path                               | the secret is readable at the new path                                  |
| Lock a user out, then unlock                                 | right password refused while locked, accepted after                     |
| Workflows, with and without a login                          | made, run and traced                                                    |
| External keys, held by the transit engine of the same server | configured, granted and removed; the token is not in the open record    |
| Control group                                                | the secret stayed held until a second user approved, then could be read |

### Logins

| Login                                | Result                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------ |
| AppRole, userpass, JWT, JWT with CEL | a token; a wrong or destroyed secret is refused                          |
| OIDC, with this OpenBao as provider  | the whole round from address to token, also when the token is polled for |
| TLS certificate                      | a token; refused without a certificate                                   |
| LDAP, on OpenLDAP                    | the policy of the user's group applied; wrong password refused           |
| RADIUS, on FreeRADIUS                | a token; wrong password refused                                          |
| Kerberos, on a throwaway realm       | a real ticket gave a token; nonsense refused                             |
| Kubernetes, on k3s                   | a token; another service account refused                                 |
| TOTP as second factor                | the login waited for the code, which gave a token                        |

### Engines

| Engine                                                   | Result                                                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Database: PostgreSQL, MySQL, Valkey, Cassandra, InfluxDB | on MySQL, Cassandra and InfluxDB a new account logs in, and no longer after its lease is revoked |
| Database: MySQL static role and `rotateRoot`             | the old password is refused at once                                                              |
| LDAP on OpenLDAP                                         | static, dynamic and library accounts checked by logging in; `rotateRoot` changed the password    |
| Kubernetes on k3s                                        | tokens of the right account; a generated account is gone after its lease is revoked              |
| RabbitMQ                                                 | configured, and accounts handed out                                                              |
| PKI                                                      | OpenSSL accepts an issued certificate, and reads the OCSP answer of a withdrawn one as revoked   |
| Transit                                                  | a key made elsewhere was imported, and what it encrypted was decrypted again                     |
| SSH                                                      | `ssh-keygen` reads the signed certificate                                                        |

### Fields in `options`

Each of the 16 methods that have the argument `options` was run with some fields
in it. Those were read back afterwards, from the server or from the certificate
or request it made, and were the same. A field that does not exist is refused
before anything is sent.

### Records against the server's own answers

106 reading methods were compared with a plain HTTP request to the same path.
Fields that change between two calls, such as times and counters, were left out.
All stored every other field and value. Paths that had nothing to show, or whose
answer is no JSON, were not compared.

### Through swamp

The extension was loaded into an empty swamp repository.

| Step                                                           | Result                                                      |
| -------------------------------------------------------------- | ----------------------------------------------------------- |
| Vault backend: list keys, read a secret, logging in by AppRole | done                                                        |
| Vault backend: write                                           | refused, since it only reads unless `writable` is set       |
| Vault backend: wrong secret id                                 | refused with the server's reason; no fallback               |
| A behavior that takes a value from the vault backend           | the right value arrived in OpenBao                          |
| `readData`, then another behavior that uses the password       | the right value arrived; the record holds a vault reference |
| `options` on `pki/roles` `writeRoles`                          | the field is set on the server; a misspelled one is refused |
| `deleteMounts` without `confirm`                               | refused; the mount is still there                           |
| Search the repository's files for the secrets and the token    | none found                                                  |

An expression with `data.latest` works in a behavior's definition. Given with
`--input` on the command line, swamp passes it on as plain text.

## Found

The first round showed these. All are mended but the one on entity aliases,
which turned up in the last:

- The poll of an OIDC login got 405: OpenBao wants a POST, against its own
  documentation.
- The userinfo of the OIDC provider got 401: the access token goes in another
  header.
- The `bind-secret-id` of an AppRole got 404: its path ends in a slash.
- The policies and groups of LDAP, RADIUS and Kerberos, and the accounts of an
  LDAP library, only took text with commas, not a list.
- An empty field of a secret answer was left out of the record.
- A transit batch of which some items failed was stored without a warning.
- Repeating `identity/entities` `writeEntityAlias` for an alias that exists,
  with neither `id` nor `custom_metadata`, empties that alias's metadata.
  OpenBao does that; the method's description does not say so yet.

## Not run

- `auth/approle` `writeRoleBindSecretId`: OpenBao refuses every write to a path
  that ends in a slash. `writeRole` sets the same field.
- `system/cluster` `storageRaftBootstrap` was refused by a server that had raft
  already. In an earlier round one just moved to raft refused too.
- `pki/revocation` `listCertsRevocationQueue` and `ssh` `patchIssuer`. They are
  documented, but OpenBao 2.7.4 answers that it does not have them.
- A login with Duo, Okta or PingID as second factor, which needs an account with
  those firms. Only their configuration was written, read and removed.
- External keys on real hardware.
