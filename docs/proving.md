# Proving

What ran against a real OpenBao before `@mimor/openbao` was first published. The
runs used version 2026.12.28.8 of the extension, content hash `9fe08f3baa55…`,
and OpenBao 2.7.4 in throwaway containers. Every secret in them was made up, and
every container was removed after its run. No server that anyone uses was
touched.

## Verdict

**Proven.** The maintainer judged it so on 2026-12-29.

Of the 707 methods, 703 did their work against a real server. The other four are
operations that are documented, but that OpenBao 2.7.4 refused or does not have.
They are under [Not run](#not-run).

An earlier round of the same runs, on version 2026.12.28.5, was judged not
proven. What it showed is under [Found](#found), and is mended.

## The bar

- Every method runs against a real OpenBao 2.7.4, the dangerous ones included.
- Accounts that OpenBao makes, changes or withdraws are tried on the service
  itself: a login that should work does, and one that should not is refused.
- What the methods store is the same as what the server answers.
- No secret stands in an open record, nor on the disk of the swamp repository.
- A method that cannot be undone refuses until `confirm` repeats its target.

## Coverage

A method counts when at least one call of it succeeded.

| Type         | Methods | Succeeded |
| ------------ | ------- | --------- |
| `system`     | 228     | 227       |
| `auth`       | 129     | 128       |
| `pki`        | 108     | 107       |
| `identity`   | 97      | 97        |
| `transit`    | 31      | 31        |
| `ssh`        | 26      | 25        |
| `kv`         | 23      | 23        |
| `ldap`       | 22      | 22        |
| `database`   | 17      | 17        |
| `kubernetes` | 9       | 9         |
| `rabbitmq`   | 7       | 7         |
| `totp`       | 6       | 6         |
| `cubbyhole`  | 4       | 4         |

## Runs

All on 2026-12-28, in UTC. Except for the runs under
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

### Records against the server's own answers

106 reading methods were compared with a plain HTTP request to the same path.
Fields that change between two calls, such as times and counters, were left out.
105 stored every other field and value. The 106th is the OpenAPI document that
the server makes of itself: OpenBao names some operations in it differently from
one request to the next. Paths that had nothing to show, or whose answer is no
JSON, were not compared.

### Through swamp

The extension was loaded into an empty swamp repository.

| Step                                                           | Result                                                      |
| -------------------------------------------------------------- | ----------------------------------------------------------- |
| Vault backend: list keys, read a secret, logging in by AppRole | done                                                        |
| Vault backend: write                                           | refused, since it only reads unless `writable` is set       |
| Vault backend: wrong secret id                                 | refused with the server's reason; no fallback               |
| A behavior that takes a value from the vault backend           | the right value arrived in OpenBao                          |
| `readData`, then another behavior that uses the password       | the right value arrived; the record holds a vault reference |
| `deleteMounts` without `confirm`                               | refused; the mount is still there                           |
| Search the repository's files for the secrets and the token    | none found                                                  |

An expression with `data.latest` works in a behavior's definition. Given with
`--input` on the command line, swamp passes it on as plain text.

## Found

The first round showed these, and the last one that they are mended:

- The poll of an OIDC login got 405: OpenBao wants a POST, against its own
  documentation.
- The userinfo of the OIDC provider got 401: the access token goes in another
  header.
- The `bind-secret-id` of an AppRole got 404: its path ends in a slash.
- The policies and groups of LDAP, RADIUS and Kerberos, and the accounts of an
  LDAP library, only took text with commas, not a list.
- An empty field of a secret answer was left out of the record.
- A transit batch of which some items failed was stored without a warning.

## Not run

- `auth.writeApproleRoleBindSecretId`: OpenBao refuses every write to a path
  that ends in a slash. `writeApproleRole` sets the same field.
- `system.storageRaftBootstrap` reached the server and was refused, both on a
  server that had raft already and on one just moved to it.
- `pki.listCertsRevocationQueue` and `ssh.patchIssuer`. They are documented, but
  OpenBao 2.7.4 answers that it does not have them.
- A login with Duo, Okta or PingID as second factor, which needs an account with
  those firms. Only their configuration was written, read and removed.
- External keys on real hardware.
