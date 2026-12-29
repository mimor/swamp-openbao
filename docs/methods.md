# Methods

Every operation in OpenBao's API documentation and the method that runs it. Made
by tools/generate.ts.

## system/cluster

| Method                                   | Operation                                        |
| ---------------------------------------- | ------------------------------------------------ |
| `readHaStatus`                           | `GET /sys/ha-status`                             |
| `checkHealth`                            | `HEAD /sys/health`                               |
| `readHealth`                             | `GET /sys/health`                                |
| `readInit`                               | `GET /sys/init`                                  |
| `writeInit`                              | `POST /sys/init`                                 |
| `readLeader`                             | `GET /sys/leader`                                |
| `readSealStatus`                         | `GET /sys/seal-status`                           |
| `seal`                                   | `POST /sys/seal`                                 |
| `stepDown`                               | `POST /sys/step-down`                            |
| `storageRaftJoin`                        | `POST /sys/storage/raft/join`                    |
| `readStorageRaftConfiguration`           | `GET /sys/storage/raft/configuration`            |
| `storageRaftRemovePeer`                  | `POST /sys/storage/raft/remove-peer`             |
| `storageRaftPromote`                     | `POST /sys/storage/raft/promote`                 |
| `storageRaftDemote`                      | `POST /sys/storage/raft/demote`                  |
| `readStorageRaftSnapshot`                | `GET /sys/storage/raft/snapshot`                 |
| `writeStorageRaftSnapshot`               | `POST /sys/storage/raft/snapshot`                |
| `writeStorageRaftSnapshotForce`          | `POST /sys/storage/raft/snapshot-force`          |
| `storageRaftBootstrap`                   | `POST /sys/storage/raft/bootstrap`               |
| `readStorageRaftAutopilotState`          | `GET /sys/storage/raft/autopilot/state`          |
| `readStorageRaftAutopilotConfiguration`  | `GET /sys/storage/raft/autopilot/configuration`  |
| `writeStorageRaftAutopilotConfiguration` | `POST /sys/storage/raft/autopilot/configuration` |
| `unseal`                                 | `POST /sys/unseal`                               |

## system/keys

| Method                               | Operation                                      |
| ------------------------------------ | ---------------------------------------------- |
| `decodeToken`                        | `POST /sys/decode-token`                       |
| `readGenerateRecoveryTokenAttempt`   | `GET /sys/generate-recovery-token/attempt`     |
| `writeGenerateRecoveryTokenAttempt`  | `POST /sys/generate-recovery-token/attempt`    |
| `deleteGenerateRecoveryTokenAttempt` | `DELETE /sys/generate-recovery-token/attempt`  |
| `generateRecoveryTokenUpdate`        | `POST /sys/generate-recovery-token/update`     |
| `readGenerateRootTokenAttempt`       | `GET /sys/generate-root-token/attempt`         |
| `writeGenerateRootTokenAttempt`      | `POST /sys/generate-root-token/attempt`        |
| `deleteGenerateRootTokenAttempt`     | `DELETE /sys/generate-root-token/attempt`      |
| `generateRootTokenUpdate`            | `POST /sys/generate-root-token/update`         |
| `readGenerateRootAttempt`            | `GET /sys/generate-root/attempt`               |
| `writeGenerateRootAttempt`           | `POST /sys/generate-root/attempt`              |
| `deleteGenerateRootAttempt`          | `DELETE /sys/generate-root/attempt`            |
| `generateRootUpdate`                 | `POST /sys/generate-root/update`               |
| `readKeyStatus`                      | `GET /sys/key-status`                          |
| `readRekeyRecoveryKeyInit`           | `GET /sys/rekey-recovery-key/init`             |
| `writeRekeyRecoveryKeyInit`          | `POST /sys/rekey-recovery-key/init`            |
| `deleteRekeyRecoveryKeyInit`         | `DELETE /sys/rekey-recovery-key/init`          |
| `readRekeyRecoveryKeyBackup`         | `GET /sys/rekey/recovery-key-backup`           |
| `deleteRekeyRecoveryKeyBackup`       | `DELETE /sys/rekey/recovery-key-backup`        |
| `rekeyRecoveryKeyUpdate`             | `POST /sys/rekey-recovery-key/update`          |
| `readRekeyRecoveryKeyVerify`         | `GET /sys/rekey-recovery-key/verify`           |
| `deleteRekeyRecoveryKeyVerify`       | `DELETE /sys/rekey-recovery-key/verify`        |
| `rekeyRecoveryKeyVerify`             | `POST /sys/rekey-recovery-key/verify`          |
| `readRekeyInit`                      | `GET /sys/rekey/init`                          |
| `writeRekeyInit`                     | `POST /sys/rekey/init`                         |
| `deleteRekeyInit`                    | `DELETE /sys/rekey/init`                       |
| `readRekeyBackup`                    | `GET /sys/rekey/backup`                        |
| `deleteRekeyBackup`                  | `DELETE /sys/rekey/backup`                     |
| `rekeyUpdate`                        | `POST /sys/rekey/update`                       |
| `readRekeyVerify`                    | `GET /sys/rekey/verify`                        |
| `deleteRekeyVerify`                  | `DELETE /sys/rekey/verify`                     |
| `rekeyVerify`                        | `POST /sys/rekey/verify`                       |
| `readRotateBackup`                   | `GET /sys/rotate/(root\|recovery)/backup`      |
| `deleteRotateBackup`                 | `DELETE /sys/rotate/(root\|recovery)/backup`   |
| `readRotateInit`                     | `GET /sys/rotate/(root\|recovery)/init`        |
| `writeRotateInit`                    | `POST /sys/rotate/(root\|recovery)/init`       |
| `deleteRotateInit`                   | `DELETE /sys/rotate/(root\|recovery)/init`     |
| `writeRotateKeyringConfig`           | `POST /sys/rotate/keyring/config`              |
| `writeRotateConfig`                  | `POST /sys/rotate/config`                      |
| `readRotateKeyringConfig`            | `GET /sys/rotate/keyring/config`               |
| `readRotateConfig`                   | `GET /sys/rotate/config`                       |
| `writeRotateKeyring`                 | `POST /sys/rotate/keyring`                     |
| `rotate`                             | `POST /sys/rotate`                             |
| `writeRotateRoot`                    | `POST /sys/rotate/root`                        |
| `rotateUpdate`                       | `POST /sys/rotate/(root\|recovery)/update`     |
| `readRotateVerify`                   | `GET /sys/rotate/(root\|recovery)/verify`      |
| `deleteRotateVerify`                 | `DELETE /sys/rotation/(root\|recovery)/verify` |
| `rotateVerify`                       | `POST /sys/rotate/(root\|recovery)/verify`     |

## system/external-keys

| Method                    | Operation                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `listConfigs`             | `LIST /sys/external-keys/configs`                                                  |
| `writeConfigs`            | `POST /sys/external-keys/configs/:name`                                            |
| `putConfigs`              | `PUT /sys/external-keys/configs/:name`                                             |
| `patchConfigs`            | `PATCH /sys/external-keys/configs/:name`                                           |
| `readConfigs`             | `GET /sys/external-keys/configs/:name`                                             |
| `deleteConfigs`           | `DELETE /sys/external-keys/configs/:name`                                          |
| `listConfigsKeys`         | `LIST /sys/external-keys/configs/:config_name/keys`                                |
| `writeConfigsKeys`        | `POST /sys/external-keys/configs/:config_name/keys/:key_name`                      |
| `putConfigsKeys`          | `PUT /sys/external-keys/configs/:config_name/keys/:key_name`                       |
| `patchConfigsKeys`        | `PATCH /sys/external-keys/configs/:config_name/keys/:key_name`                     |
| `readConfigsKeys`         | `GET /sys/external-keys/configs/:config_name/keys/:key_name`                       |
| `deleteConfigsKeys`       | `DELETE /sys/external-keys/configs/:config_name/keys/:key_name`                    |
| `listConfigsKeysGrants`   | `LIST /sys/external-keys/configs/:config_name/keys/:key_name/grants`               |
| `writeConfigsKeysGrants`  | `POST /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path`   |
| `putConfigsKeysGrants`    | `PUT /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path`    |
| `deleteConfigsKeysGrants` | `DELETE /sys/external-keys/configs/:config_name/keys/:key_name/grants/:mount-path` |

## system/mounts

| Method                         | Operation                                 |
| ------------------------------ | ----------------------------------------- |
| `writeAuditHash`               | `POST /sys/audit-hash/:path`              |
| `readAudit`                    | `GET /sys/audit`                          |
| `writeAudit`                   | `POST /sys/audit/:path`                   |
| `deleteAudit`                  | `DELETE /sys/audit/:path`                 |
| `readAuth`                     | `GET /sys/auth`                           |
| `writeAuth`                    | `POST /sys/auth/:path`                    |
| `readAuthByPath`               | `GET /sys/auth/:path`                     |
| `deleteAuth`                   | `DELETE /sys/auth/:path`                  |
| `readAuthTune`                 | `GET /sys/auth/:path/tune`                |
| `writeAuthTune`                | `POST /sys/auth/:path/tune`               |
| `readMounts`                   | `GET /sys/mounts`                         |
| `writeMounts`                  | `POST /sys/mounts/:path`                  |
| `deleteMounts`                 | `DELETE /sys/mounts/:path`                |
| `readMountsByPath`             | `GET /sys/mounts/:path`                   |
| `readMountsTune`               | `GET /sys/mounts/:path/tune`              |
| `writeMountsTune`              | `POST /sys/mounts/:path/tune`             |
| `readPluginsCatalog`           | `GET /sys/plugins/catalog`                |
| `listPluginsCatalogAuth`       | `LIST /sys/plugins/catalog/auth`          |
| `listPluginsCatalogDatabase`   | `LIST /sys/plugins/catalog/database`      |
| `listPluginsCatalogSecret`     | `LIST /sys/plugins/catalog/secret`        |
| `writePluginsCatalog`          | `POST /sys/plugins/catalog/:type/:name`   |
| `readPluginsCatalogByTypeName` | `GET /sys/plugins/catalog/:type/:name`    |
| `deletePluginsCatalog`         | `DELETE /sys/plugins/catalog/:type/:name` |
| `writePluginsReloadBackend`    | `POST /sys/plugins/reload/backend`        |
| `remount`                      | `POST /sys/remount`                       |
| `readRemountStatus`            | `GET /sys/remount/status/:migration_id`   |

## system/access

| Method                            | Operation                                                         |
| --------------------------------- | ----------------------------------------------------------------- |
| `writeCapabilitiesAccessor`       | `POST /sys/capabilities-accessor`                                 |
| `writeCapabilitiesSelf`           | `POST /sys/capabilities-self`                                     |
| `writeCapabilities`               | `POST /sys/capabilities`                                          |
| `controlGroupAuthorize`           | `POST /sys/control-group/authorize`                               |
| `controlGroupRequest`             | `POST /sys/control-group/request`                                 |
| `mfaValidate`                     | `POST /sys/mfa/validate`                                          |
| `listNamespaces`                  | `LIST /sys/namespaces`                                            |
| `writeNamespaces`                 | `POST /sys/namespaces/:path`                                      |
| `patchNamespaces`                 | `PATCH /sys/namespaces/:path`                                     |
| `deleteNamespaces`                | `DELETE /sys/namespaces/:path`                                    |
| `deleteNamespacesDeleteSealed`    | `DELETE /sys/namespaces/:path/delete-sealed`                      |
| `readNamespaces`                  | `GET /sys/namespaces/:path`                                       |
| `readNamespacesSealStatus`        | `GET /sys/namespaces/:path/seal-status`                           |
| `namespacesUnseal`                | `PUT /sys/namespaces/:path/unseal`                                |
| `namespacesSeal`                  | `PUT /sys/namespaces/:path/seal`                                  |
| `writePoliciesPassword`           | `POST /sys/policies/password/:name`                               |
| `listPoliciesPassword`            | `LIST /sys/policies/password`                                     |
| `listPoliciesPasswordViaGet`      | `GET /sys/policies/password`                                      |
| `readPoliciesPassword`            | `GET /sys/policies/password/:name`                                |
| `deletePoliciesPassword`          | `DELETE /sys/policies/password/:name`                             |
| `readPoliciesPasswordGenerate`    | `GET /sys/policies/password/:name/generate`                       |
| `listPoliciesAcl`                 | `LIST /sys/policies/acl`                                          |
| `listPoliciesAclByPrefix`         | `LIST /sys/policies/acl/:prefix`                                  |
| `listPoliciesDetailedAcl`         | `LIST /sys/policies/detailed/acl`                                 |
| `listPoliciesDetailedAclByPrefix` | `LIST /sys/policies/detailed/acl/:prefix`                         |
| `readPoliciesAcl`                 | `GET /sys/policies/acl/:name`                                     |
| `writePoliciesAcl`                | `POST /sys/policies/acl/:name`                                    |
| `patchPoliciesAcl`                | `PATCH /sys/policies/acl/:name`                                   |
| `deletePoliciesAcl`               | `DELETE /sys/policies/acl/:name`                                  |
| `readPolicy`                      | `GET /sys/policy`                                                 |
| `listPolicy`                      | `LIST /sys/policy/:prefix`                                        |
| `readPolicyByName`                | `GET /sys/policy/:name`                                           |
| `writePolicy`                     | `POST /sys/policy/:name`                                          |
| `deletePolicy`                    | `DELETE /sys/policy/:name`                                        |
| `readLockedUsers`                 | `GET /sys/locked-users`                                           |
| `lockedUsersUnlock`               | `POST /sys/locked-users/:mount_accessor/unlock/:alias-identifier` |

## system/leases

| Method               | Operation                                |
| -------------------- | ---------------------------------------- |
| `leasesLookup`       | `POST /sys/leases/lookup`                |
| `listLeasesLookup`   | `LIST /sys/leases/lookup/:prefix`        |
| `leasesRenew`        | `POST /sys/leases/renew`                 |
| `leasesRevoke`       | `POST /sys/leases/revoke`                |
| `leasesRevokeForce`  | `POST /sys/leases/revoke-force/:prefix`  |
| `leasesRevokePrefix` | `POST /sys/leases/revoke-prefix/:prefix` |
| `leasesTidy`         | `POST /sys/leases/tidy`                  |
| `readLeasesCount`    | `GET /sys/leases/count`                  |
| `readLeases`         | `GET /sys/leases`                        |
| `wrappingLookup`     | `POST /sys/wrapping/lookup`              |
| `wrappingRewrap`     | `POST /sys/wrapping/rewrap`              |
| `wrappingUnwrap`     | `POST /sys/wrapping/unwrap`              |
| `wrappingWrap`       | `POST /sys/wrapping/wrap`                |

## system/workflows

| Method               | Operation                                    |
| -------------------- | -------------------------------------------- |
| `listManage`         | `LIST /sys/workflows/manage`                 |
| `listManageByPrefix` | `LIST /sys/workflows/manage/:prefix`         |
| `readManage`         | `GET /sys/workflows/manage/:path`            |
| `writeManage`        | `POST /sys/workflows/manage/:path`           |
| `deleteManage`       | `DELETE /sys/workflows/manage/:path`         |
| `execute`            | `POST /sys/workflows/execute/:path`          |
| `unauthedExecute`    | `POST /sys/workflows/unauthed-execute/:path` |
| `trace`              | `POST /sys/workflows/trace/:path`            |

## system/settings

| Method                                   | Operation                                           |
| ---------------------------------------- | --------------------------------------------------- |
| `readConfigAuditingRequestHeaders`       | `GET /sys/config/auditing/request-headers`          |
| `readConfigAuditingRequestHeadersByName` | `GET /sys/config/auditing/request-headers/:name`    |
| `writeConfigAuditingRequestHeaders`      | `POST /sys/config/auditing/request-headers/:name`   |
| `deleteConfigAuditingRequestHeaders`     | `DELETE /sys/config/auditing/request-headers/:name` |
| `readConfigCors`                         | `GET /sys/config/cors`                              |
| `writeConfigCors`                        | `POST /sys/config/cors`                             |
| `deleteConfigCors`                       | `DELETE /sys/config/cors`                           |
| `readConfigStateSanitized`               | `GET /sys/config/state/sanitized`                   |
| `readConfigUiHeaders`                    | `GET /sys/config/ui/headers/:name`                  |
| `writeConfigUiHeaders`                   | `POST /sys/config/ui/headers/:name`                 |
| `deleteConfigUiHeaders`                  | `DELETE /sys/config/ui/headers/:name`               |
| `listConfigUiHeaders`                    | `LIST /sys/config/ui/headers`                       |
| `writeLoggers`                           | `POST /sys/loggers`                                 |
| `writeLoggersByName`                     | `POST /sys/loggers/:name`                           |
| `readLoggers`                            | `GET /sys/loggers`                                  |
| `readLoggersByName`                      | `GET /sys/loggers/:name`                            |
| `deleteLoggers`                          | `DELETE /sys/loggers`                               |
| `deleteLoggersByName`                    | `DELETE /sys/loggers/:name`                         |
| `writeQuotasConfig`                      | `POST /sys/quotas/config`                           |
| `readQuotasConfig`                       | `GET /sys/quotas/config`                            |
| `writeQuotasRateLimit`                   | `POST /sys/quotas/rate-limit/:name`                 |
| `deleteQuotasRateLimit`                  | `DELETE /sys/quotas/rate-limit/:name`               |
| `readQuotasRateLimit`                    | `GET /sys/quotas/rate-limit/:name`                  |
| `listQuotasRateLimit`                    | `LIST /sys/quotas/rate-limit`                       |
| `readRaw`                                | `GET /sys/raw/:path`                                |
| `writeRaw`                               | `POST /sys/raw/:path`                               |
| `listRaw`                                | `LIST /sys/raw/:prefix`                             |
| `listRawViaGet`                          | `GET /sys/raw/:prefix`                              |
| `deleteRaw`                              | `DELETE /sys/raw/:path`                             |
| `toolsRandom`                            | `POST /sys/tools/random(/:source)(/:bytes)`         |
| `toolsHash`                              | `POST /sys/tools/hash(/:algorithm)`                 |

## system/diagnosis

| Method                              | Operation                                   |
| ----------------------------------- | ------------------------------------------- |
| `readHostInfo`                      | `GET /sys/host-info`                        |
| `readInFlightReq`                   | `GET /sys/in-flight-req`                    |
| `readInternalInspectRequest`        | `GET /sys/internal/inspect/request/root`    |
| `readInternalInspectRouterRoot`     | `GET /sys/internal/inspect/router/root`     |
| `readInternalInspectRouterUuid`     | `GET /sys/internal/inspect/router/uuid`     |
| `readInternalInspectRouterAccessor` | `GET /sys/internal/inspect/router/accessor` |
| `readInternalInspectRouterStorage`  | `GET /sys/internal/inspect/router/storage`  |
| `readInternalCountersEntities`      | `GET /sys/internal/counters/entities`       |
| `readInternalCountersTokens`        | `GET /sys/internal/counters/tokens`         |
| `readInternalSpecsOpenapi`          | `GET /sys/internal/specs/openapi`           |
| `readInternalUiMounts`              | `GET /sys/internal/ui/mounts`               |
| `readInternalUiMountsByPath`        | `GET /sys/internal/ui/mounts/:path`         |
| `readInternalUiNamespaces`          | `GET /sys/internal/ui/namespaces`           |
| `readInternalUiResultantAcl`        | `GET /sys/internal/ui/resultant-acl`        |
| `readMetrics`                       | `GET /sys/metrics`                          |
| `readMonitor`                       | `GET /sys/monitor`                          |
| `readPprofIndex`                    | `GET /sys/pprof/`                           |
| `readPprofAllocs`                   | `GET /sys/pprof/allocs`                     |
| `readPprofBlock`                    | `GET /sys/pprof/block`                      |
| `readPprofCmdline`                  | `GET /sys/pprof/cmdline`                    |
| `readPprofGoroutine`                | `GET /sys/pprof/goroutine`                  |
| `readPprofHeap`                     | `GET /sys/pprof/heap`                       |
| `readPprofMutex`                    | `GET /sys/pprof/mutex`                      |
| `readPprofProfile`                  | `GET /sys/pprof/profile`                    |
| `readPprofSymbol`                   | `GET /sys/pprof/symbol`                     |
| `readPprofThreadcreate`             | `GET /sys/pprof/threadcreate`               |
| `readPprofTrace`                    | `GET /sys/pprof/trace`                      |
| `listVersionHistory`                | `LIST /sys/version-history`                 |

## auth/token

| Method             | Operation                             |
| ------------------ | ------------------------------------- |
| `listAccessors`    | `LIST /auth/token/accessors`          |
| `create`           | `POST /auth/token/create`             |
| `createOrphan`     | `POST /auth/token/create-orphan`      |
| `createByRoleName` | `POST /auth/token/create/:role_name`  |
| `lookup`           | `POST /auth/token/lookup`             |
| `readLookupSelf`   | `GET /auth/token/lookup-self`         |
| `lookupAccessor`   | `POST /auth/token/lookup-accessor`    |
| `renew`            | `POST /auth/token/renew`              |
| `renewSelf`        | `POST /auth/token/renew-self`         |
| `renewAccessor`    | `POST /auth/token/renew-accessor`     |
| `revoke`           | `POST /auth/token/revoke`             |
| `revokeSelf`       | `POST /auth/token/revoke-self`        |
| `revokeAccessor`   | `POST /auth/token/revoke-accessor`    |
| `revokeOrphan`     | `POST /auth/token/revoke-orphan`      |
| `readRoles`        | `GET /auth/token/roles/:role_name`    |
| `listRoles`        | `LIST /auth/token/roles`              |
| `writeRoles`       | `POST /auth/token/roles/:role_name`   |
| `deleteRoles`      | `DELETE /auth/token/roles/:role_name` |
| `tidy`             | `POST /auth/token/tidy`               |

## auth/approle

| Method                         | Operation                                                       |
| ------------------------------ | --------------------------------------------------------------- |
| `listRole`                     | `LIST /auth/approle/role`                                       |
| `writeRole`                    | `POST /auth/approle/role/:role_name`                            |
| `readRole`                     | `GET /auth/approle/role/:role_name`                             |
| `deleteRole`                   | `DELETE /auth/approle/role/:role_name`                          |
| `readRoleRoleId`               | `GET /auth/approle/role/:role_name/role-id`                     |
| `writeRoleRoleId`              | `POST /auth/approle/role/:role_name/role-id`                    |
| `writeRoleSecretId`            | `POST /auth/approle/role/:role_name/secret-id`                  |
| `listRoleSecretId`             | `LIST /auth/approle/role/:role_name/secret-id`                  |
| `roleSecretIdLookup`           | `POST /auth/approle/role/:role_name/secret-id/lookup`           |
| `roleSecretIdDestroy`          | `POST /auth/approle/role/:role_name/secret-id/destroy`          |
| `roleSecretIdAccessorLookup`   | `POST /auth/approle/role/:role_name/secret-id-accessor/lookup`  |
| `roleSecretIdAccessorDestroy`  | `POST /auth/approle/role/:role_name/secret-id-accessor/destroy` |
| `writeRoleCustomSecretId`      | `POST /auth/approle/role/:role_name/custom-secret-id`           |
| `login`                        | `POST /auth/approle/login`                                      |
| `readRolePolicies`             | `GET /auth/approle/role/:role_name/policies`                    |
| `writeRolePolicies`            | `POST /auth/approle/role/:role_name/policies`                   |
| `deleteRolePolicies`           | `DELETE /auth/approle/role/:role_name/policies`                 |
| `readRoleSecretIdNumUses`      | `GET /auth/approle/role/:role_name/secret-id-num-uses`          |
| `writeRoleSecretIdNumUses`     | `POST /auth/approle/role/:role_name/secret-id-num-uses`         |
| `deleteRoleSecretIdNumUses`    | `DELETE /auth/approle/role/:role_name/secret-id-num-uses`       |
| `readRoleSecretIdTtl`          | `GET /auth/approle/role/:role_name/secret-id-ttl`               |
| `writeRoleSecretIdTtl`         | `POST /auth/approle/role/:role_name/secret-id-ttl`              |
| `deleteRoleSecretIdTtl`        | `DELETE /auth/approle/role/:role_name/secret-id-ttl`            |
| `readRoleTokenTtl`             | `GET /auth/approle/role/:role_name/token-ttl`                   |
| `writeRoleTokenTtl`            | `POST /auth/approle/role/:role_name/token-ttl`                  |
| `deleteRoleTokenTtl`           | `DELETE /auth/approle/role/:role_name/token-ttl`                |
| `readRoleTokenMaxTtl`          | `GET /auth/approle/role/:role_name/token-max-ttl`               |
| `writeRoleTokenMaxTtl`         | `POST /auth/approle/role/:role_name/token-max-ttl`              |
| `deleteRoleTokenMaxTtl`        | `DELETE /auth/approle/role/:role_name/token-max-ttl`            |
| `readRoleBindSecretId`         | `GET /auth/approle/role/:role_name/bind-secret-id`              |
| `writeRoleBindSecretId`        | `POST /auth/approle/role/:role_name/bind-secret-id`             |
| `deleteRoleBindSecretId`       | `DELETE /auth/approle/role/:role_name/bind-secret-id`           |
| `readRoleSecretIdBoundCidrs`   | `GET /auth/approle/role/:role_name/secret-id-bound-cidrs`       |
| `writeRoleSecretIdBoundCidrs`  | `POST /auth/approle/role/:role_name/secret-id-bound-cidrs`      |
| `deleteRoleSecretIdBoundCidrs` | `DELETE /auth/approle/role/:role_name/secret-id-bound-cidrs`    |
| `readRoleTokenBoundCidrs`      | `GET /auth/approle/role/:role_name/token-bound-cidrs`           |
| `writeRoleTokenBoundCidrs`     | `POST /auth/approle/role/:role_name/token-bound-cidrs`          |
| `deleteRoleTokenBoundCidrs`    | `DELETE /auth/approle/role/:role_name/token-bound-cidrs`        |
| `readRolePeriod`               | `GET /auth/approle/role/:role_name/period`                      |
| `writeRolePeriod`              | `POST /auth/approle/role/:role_name/period`                     |
| `deleteRolePeriod`             | `DELETE /auth/approle/role/:role_name/period`                   |
| `writeTidySecretId`            | `POST /auth/approle/tidy/secret-id`                             |

## auth/cert

| Method        | Operation                       |
| ------------- | ------------------------------- |
| `writeCerts`  | `POST /auth/cert/certs/:name`   |
| `readCerts`   | `GET /auth/cert/certs/:name`    |
| `listCerts`   | `LIST /auth/cert/certs`         |
| `deleteCerts` | `DELETE /auth/cert/certs/:name` |
| `listCrls`    | `LIST /auth/cert/crls`          |
| `writeCrls`   | `POST /auth/cert/crls/:name`    |
| `readCrls`    | `GET /auth/cert/crls/:name`     |
| `deleteCrls`  | `DELETE /auth/cert/crls/:name`  |
| `writeConfig` | `POST /auth/cert/config`        |
| `login`       | `POST /auth/cert/login`         |

## auth/jwt

| Method             | Operation                          |
| ------------------ | ---------------------------------- |
| `writeConfig`      | `POST /auth/jwt/config`            |
| `readConfig`       | `GET /auth/jwt/config`             |
| `writeRole`        | `POST /auth/jwt/role/:name`        |
| `readRole`         | `GET /auth/jwt/role/:name`         |
| `listRole`         | `LIST /auth/jwt/role`              |
| `deleteRole`       | `DELETE /auth/jwt/role/:name`      |
| `writeOidcAuthUrl` | `POST /auth/jwt/oidc/auth_url`     |
| `readOidcCallback` | `GET /auth/jwt/oidc/callback`      |
| `readOidcPoll`     | `GET /auth/jwt/oidc/poll`          |
| `login`            | `POST /auth/jwt/login`             |
| `listCelRole`      | `LIST /auth/jwt/cel/roles`         |
| `readCelRole`      | `GET /auth/jwt/cel/roles/:name`    |
| `writeCelRole`     | `POST /auth/jwt/cel/roles/:name`   |
| `patchCelRole`     | `PATCH /auth/jwt/cel/roles/:name`  |
| `deleteCelRole`    | `DELETE /auth/jwt/cel/roles/:name` |
| `celLogin`         | `POST /auth/jwt/cel/login`         |

## auth/kerberos

| Method            | Operation                            |
| ----------------- | ------------------------------------ |
| `writeConfig`     | `POST /auth/kerberos/config`         |
| `readConfig`      | `GET /auth/kerberos/config`          |
| `writeConfigLdap` | `POST /auth/kerberos/config/ldap`    |
| `readConfigLdap`  | `GET /auth/kerberos/config/ldap`     |
| `listGroups`      | `LIST /auth/kerberos/groups`         |
| `readGroups`      | `GET /auth/kerberos/groups/:name`    |
| `writeGroups`     | `POST /auth/kerberos/groups/:name`   |
| `deleteGroups`    | `DELETE /auth/kerberos/groups/:name` |
| `login`           | `POST /auth/kerberos/login`          |

## auth/kubernetes

| Method           | Operation                            |
| ---------------- | ------------------------------------ |
| `writeConfig`    | `POST /auth/kubernetes/config`       |
| `readConfig`     | `GET /auth/kubernetes/config`        |
| `writeRole`      | `POST /auth/kubernetes/role/:name`   |
| `readRole`       | `GET /auth/kubernetes/role/:name`    |
| `listRole`       | `LIST /auth/kubernetes/role`         |
| `listRoleViaGet` | `GET /auth/kubernetes/role`          |
| `deleteRole`     | `DELETE /auth/kubernetes/role/:role` |
| `login`          | `POST /auth/kubernetes/login`        |

## auth/ldap

| Method         | Operation                           |
| -------------- | ----------------------------------- |
| `writeConfig`  | `POST /auth/ldap/config`            |
| `readConfig`   | `GET /auth/ldap/config`             |
| `listGroups`   | `LIST /auth/ldap/groups`            |
| `readGroups`   | `GET /auth/ldap/groups/:name`       |
| `writeGroups`  | `POST /auth/ldap/groups/:name`      |
| `deleteGroups` | `DELETE /auth/ldap/groups/:name`    |
| `listUsers`    | `LIST /auth/ldap/users`             |
| `readUsers`    | `GET /auth/ldap/users/:username`    |
| `writeUsers`   | `POST /auth/ldap/users/:username`   |
| `deleteUsers`  | `DELETE /auth/ldap/users/:username` |
| `login`        | `POST /auth/ldap/login/:username`   |

## auth/radius

| Method            | Operation                             |
| ----------------- | ------------------------------------- |
| `writeConfig`     | `POST /auth/radius/config`            |
| `writeUsers`      | `POST /auth/radius/users/:username`   |
| `readUsers`       | `GET /auth/radius/users/:username`    |
| `deleteUsers`     | `DELETE /auth/radius/users/:username` |
| `listUsers`       | `LIST /auth/radius/users`             |
| `login`           | `POST /auth/radius/login`             |
| `loginByUsername` | `POST /auth/radius/login/:username`   |

## auth/userpass

| Method               | Operation                                      |
| -------------------- | ---------------------------------------------- |
| `writeUsers`         | `POST /auth/userpass/users/:username`          |
| `readUsers`          | `GET /auth/userpass/users/:username`           |
| `deleteUsers`        | `DELETE /auth/userpass/users/:username`        |
| `writeUsersPassword` | `POST /auth/userpass/users/:username/password` |
| `writeUsersPolicies` | `POST /auth/userpass/users/:username/policies` |
| `listUsers`          | `LIST /auth/userpass/users`                    |
| `login`              | `POST /auth/userpass/login/:username`          |

## identity/entities

| Method                    | Operation                              |
| ------------------------- | -------------------------------------- |
| `writeEntityAlias`        | `POST /identity/entity-alias`          |
| `readEntityAliasId`       | `GET /identity/entity-alias/id/:id`    |
| `writeEntityAliasId`      | `POST /identity/entity-alias/id/:id`   |
| `deleteEntityAliasId`     | `DELETE /identity/entity-alias/id/:id` |
| `listEntityAliasId`       | `LIST /identity/entity-alias/id`       |
| `listEntityAliasIdViaGet` | `GET /identity/entity-alias/id`        |
| `writeEntity`             | `POST /identity/entity`                |
| `readEntityId`            | `GET /identity/entity/id/:id`          |
| `writeEntityId`           | `POST /identity/entity/id/:id`         |
| `deleteEntityId`          | `DELETE /identity/entity/id/:id`       |
| `entityBatchDelete`       | `POST /identity/entity/batch-delete`   |
| `listEntityId`            | `LIST /identity/entity/id`             |
| `listEntityIdViaGet`      | `GET /identity/entity/id`              |
| `writeEntityName`         | `POST /identity/entity/name/:name`     |
| `readEntityName`          | `GET /identity/entity/name/:name`      |
| `deleteEntityName`        | `DELETE /identity/entity/name/:name`   |
| `listEntityName`          | `LIST /identity/entity/name`           |
| `listEntityNameViaGet`    | `GET /identity/entity/name`            |
| `entityMerge`             | `POST /identity/entity/merge`          |
| `writeGroupAlias`         | `POST /identity/group-alias`           |
| `writeGroupAliasId`       | `POST /identity/group-alias/id/:id`    |
| `readGroupAliasId`        | `GET /identity/group-alias/id/:id`     |
| `deleteGroupAliasId`      | `DELETE /identity/group-alias/id/:id`  |
| `listGroupAliasId`        | `LIST /identity/group-alias/id`        |
| `listGroupAliasIdViaGet`  | `GET /identity/group-alias/id`         |
| `writeGroup`              | `POST /identity/group`                 |
| `readGroupId`             | `GET /identity/group/id/:id`           |
| `writeGroupId`            | `POST /identity/group/id/:id`          |
| `deleteGroupId`           | `DELETE /identity/group/id/:id`        |
| `listGroupId`             | `LIST /identity/group/id`              |
| `listGroupIdViaGet`       | `GET /identity/group/id`               |
| `writeGroupName`          | `POST /identity/group/name/:name`      |
| `readGroupName`           | `GET /identity/group/name/:name`       |
| `deleteGroupName`         | `DELETE /identity/group/name/:name`    |
| `listGroupName`           | `LIST /identity/group/name`            |
| `listGroupNameViaGet`     | `GET /identity/group/name`             |
| `writeLookupEntity`       | `POST /identity/lookup/entity`         |
| `writeLookupGroup`        | `POST /identity/lookup/group`          |

## identity/mfa

| Method                    | Operation                                       |
| ------------------------- | ----------------------------------------------- |
| `writeMethodDuo`          | `POST /identity/mfa/method/duo/:method_id`      |
| `readMethodDuo`           | `GET /identity/mfa/method/duo/:id`              |
| `deleteMethodDuo`         | `DELETE /identity/mfa/method/duo/:id`           |
| `listMethodDuo`           | `LIST /identity/mfa/method/duo`                 |
| `writeLoginEnforcement`   | `POST /identity/mfa/login-enforcement/:name`    |
| `readLoginEnforcement`    | `GET /identity/mfa/login-enforcement/:name`     |
| `deleteLoginEnforcement`  | `DELETE /identity/mfa/login-enforcement/:name`  |
| `listLoginEnforcement`    | `LIST /identity/mfa/login-enforcement`          |
| `writeMethodOkta`         | `POST /identity/mfa/method/okta/:method_id`     |
| `readMethodOkta`          | `GET /identity/mfa/method/okta/:id`             |
| `deleteMethodOkta`        | `DELETE /identity/mfa/method/okta/:id`          |
| `listMethodOkta`          | `LIST /identity/mfa/method/okta`                |
| `writeMethodPingid`       | `POST /identity/mfa/method/pingid/:method_id`   |
| `readMethodPingid`        | `GET /identity/mfa/method/pingid/:id`           |
| `deleteMethodPingid`      | `DELETE /identity/mfa/method/pingid/:id`        |
| `listMethodPingid`        | `LIST /identity/mfa/method/pingid`              |
| `writeMethodTotp`         | `POST /identity/mfa/method/totp/:method_id`     |
| `readMethodTotp`          | `GET /identity/mfa/method/totp/:id`             |
| `deleteMethodTotp`        | `DELETE /identity/mfa/method/totp/:id`          |
| `listMethodTotp`          | `LIST /identity/mfa/method/totp`                |
| `methodTotpGenerate`      | `POST /identity/mfa/method/totp/generate`       |
| `methodTotpAdminGenerate` | `POST /identity/mfa/method/totp/admin-generate` |
| `methodTotpAdminDestroy`  | `POST /identity/mfa/method/totp/admin-destroy`  |

## identity/oidc

| Method                                     | Operation                                                            |
| ------------------------------------------ | -------------------------------------------------------------------- |
| `writeProvider`                            | `POST /identity/oidc/provider/:name`                                 |
| `readProvider`                             | `GET /identity/oidc/provider/:name`                                  |
| `listProvider`                             | `LIST /identity/oidc/provider`                                       |
| `deleteProvider`                           | `DELETE /identity/oidc/provider/:name`                               |
| `writeScope`                               | `POST /identity/oidc/scope/:name`                                    |
| `readScope`                                | `GET /identity/oidc/scope/:name`                                     |
| `listScope`                                | `LIST /identity/oidc/scope`                                          |
| `deleteScope`                              | `DELETE /identity/oidc/scope/:name`                                  |
| `writeClient`                              | `POST /identity/oidc/client/:name`                                   |
| `readClient`                               | `GET /identity/oidc/client/:name`                                    |
| `listClient`                               | `LIST /identity/oidc/client`                                         |
| `deleteClient`                             | `DELETE /identity/oidc/client/:name`                                 |
| `writeAssignment`                          | `POST /identity/oidc/assignment/:name`                               |
| `readAssignment`                           | `GET /identity/oidc/assignment/:name`                                |
| `listAssignment`                           | `LIST /identity/oidc/assignment`                                     |
| `deleteAssignment`                         | `DELETE /identity/oidc/assignment/:name`                             |
| `readProviderWellKnownOpenidConfiguration` | `GET /identity/oidc/provider/:name/.well-known/openid-configuration` |
| `readProviderWellKnownKeys`                | `GET /identity/oidc/provider/:name/.well-known/keys`                 |
| `readProviderAuthorize`                    | `GET /identity/oidc/provider/:name/authorize`                        |
| `providerAuthorize`                        | `POST /identity/oidc/provider/:name/authorize`                       |
| `writeProviderToken`                       | `POST /identity/oidc/provider/:name/token`                           |
| `providerUserinfo`                         | `POST /identity/oidc/provider/:name/userinfo`                        |
| `writeConfig`                              | `POST /identity/oidc/config`                                         |
| `readConfig`                               | `GET /identity/oidc/config`                                          |
| `writeKey`                                 | `POST /identity/oidc/key/:name`                                      |
| `readKey`                                  | `GET /identity/oidc/key/:name`                                       |
| `deleteKey`                                | `DELETE /identity/oidc/key/:name`                                    |
| `listKey`                                  | `LIST /identity/oidc/key`                                            |
| `keyRotate`                                | `POST /identity/oidc/key/:name/rotate`                               |
| `writeRole`                                | `POST /identity/oidc/role/:name`                                     |
| `readRole`                                 | `GET /identity/oidc/role/:name`                                      |
| `deleteRole`                               | `DELETE /identity/oidc/role/:name`                                   |
| `listRole`                                 | `LIST /identity/oidc/role`                                           |
| `readToken`                                | `GET /identity/oidc/token/:name`                                     |
| `introspect`                               | `POST /identity/oidc/introspect`                                     |
| `readWellKnownOpenidConfiguration`         | `GET /identity/oidc/.well-known/openid-configuration`                |

## kv

| Method                 | Operation                                          |
| ---------------------- | -------------------------------------------------- |
| `readV1`               | `GET /secret/:path`                                |
| `listV1`               | `LIST /secret/:path`                               |
| `scanV1`               | `SCAN /secret/:path`                               |
| `writeV1`              | `POST /secret/:path`                               |
| `deleteV1`             | `DELETE /secret/:path`                             |
| `writeConfig`          | `POST /:secret-mount-path/config`                  |
| `readConfig`           | `GET /:secret-mount-path/config`                   |
| `readData`             | `GET /:secret-mount-path/data/:path`               |
| `writeData`            | `POST /:secret-mount-path/data/:path`              |
| `patchData`            | `PATCH /:secret-mount-path/data/:path`             |
| `readSubkeys`          | `GET /:secret-mount-path/subkeys/:path`            |
| `deleteData`           | `DELETE /:secret-mount-path/data/:path`            |
| `delete`               | `POST /:secret-mount-path/delete/:path`            |
| `undelete`             | `POST /:secret-mount-path/undelete/:path`          |
| `destroy`              | `PUT /:secret-mount-path/destroy/:path`            |
| `listMetadata`         | `LIST /:secret-mount-path/metadata/:path`          |
| `scanMetadata`         | `SCAN /:secret-mount-path/metadata/:path`          |
| `listDetailedMetadata` | `LIST /:secret-mount-path/detailed-metadata/:path` |
| `scanDetailedMetadata` | `SCAN /:secret-mount-path/detailed-metadata/:path` |
| `readMetadata`         | `GET /:secret-mount-path/metadata/:path`           |
| `writeMetadata`        | `POST /:secret-mount-path/metadata/:path`          |
| `patchMetadata`        | `PATCH /:secret-mount-path/metadata/:path`         |
| `deleteMetadata`       | `DELETE /:secret-mount-path/metadata/:path`        |

## pki/roles

| Method                | Operation                     |
| --------------------- | ----------------------------- |
| `readConfigAcme`      | `GET /pki/config/acme`        |
| `writeConfigAcme`     | `POST /pki/config/acme`       |
| `listRoles`           | `LIST /pki/roles`             |
| `readRoles`           | `GET /pki/roles/:name`        |
| `listCelRoles`        | `LIST /pki/cel/roles`         |
| `readCelRoles`        | `GET /pki/cel/roles/:name`    |
| `writeRoles`          | `POST /pki/roles/:name`       |
| `patchRoles`          | `PATCH /pki/roles/:name`      |
| `deleteRoles`         | `DELETE /pki/roles/:name`     |
| `readConfigUrls`      | `GET /pki/config/urls`        |
| `writeConfigUrls`     | `POST /pki/config/urls`       |
| `readConfigIssuers`   | `GET /pki/config/issuers`     |
| `writeConfigIssuers`  | `POST /pki/config/issuers`    |
| `readConfigKeys`      | `GET /pki/config/keys`        |
| `writeConfigKeys`     | `POST /pki/config/keys`       |
| `readConfigCluster`   | `GET /pki/config/cluster`     |
| `writeConfigCluster`  | `POST /pki/config/cluster`    |
| `readConfigCrl`       | `GET /pki/config/crl`         |
| `writeConfigCrl`      | `POST /pki/config/crl`        |
| `tidy`                | `POST /pki/tidy`              |
| `readConfigAutoTidy`  | `GET /pki/config/auto-tidy`   |
| `writeConfigAutoTidy` | `POST /pki/config/auto-tidy`  |
| `readTidyStatus`      | `GET /pki/tidy-status`        |
| `tidyCancel`          | `POST /pki/tidy-cancel`       |
| `writeCelRoles`       | `POST /pki/cel/roles/:name`   |
| `patchCelRoles`       | `PATCH /pki/cel/roles/:name`  |
| `deleteCelRoles`      | `DELETE /pki/cel/roles/:name` |

## pki/revocation

| Method                     | Operation                                              |
| -------------------------- | ------------------------------------------------------ |
| `revoke`                   | `POST /pki/revoke`                                     |
| `revokeWithKey`            | `POST /pki/revoke-with-key`                            |
| `listCertsRevoked`         | `LIST /certs/revoked`                                  |
| `listCertsRevocationQueue` | `LIST /certs/revocation-queue`                         |
| `readCertCrl`              | `GET /pki/cert/crl`                                    |
| `readCrl`                  | `GET /pki/crl`                                         |
| `readCrlPem`               | `GET /pki/crl/pem`                                     |
| `readCertDeltaCrl`         | `GET /pki/cert/delta-crl`                              |
| `readCrlDelta`             | `GET /pki/crl/delta`                                   |
| `readCrlDeltaPem`          | `GET /pki/crl/delta/pem`                               |
| `readIssuerCrl`            | `GET /pki/issuer/:issuer_ref/crl`                      |
| `readIssuerCrlDer`         | `GET /pki/issuer/:issuer_ref/crl/der`                  |
| `readIssuerCrlPem`         | `GET /pki/issuer/:issuer_ref/crl/pem`                  |
| `readIssuerCrlDelta`       | `GET /pki/issuer/:issuer_ref/crl/delta`                |
| `readIssuerCrlDeltaDer`    | `GET /pki/issuer/:issuer_ref/crl/delta/der`            |
| `readIssuerCrlDeltaPem`    | `GET /pki/issuer/:issuer_ref/crl/delta/pem`            |
| `readOcsp`                 | `GET /pki/ocsp/<base 64+URL encoded ocsp DER request>` |
| `writeOcsp`                | `POST /pki/ocsp`                                       |
| `rotateCrl`                | `GET /pki/crl/rotate`                                  |
| `rotateDeltaCrl`           | `GET /pki/crl/rotate-delta`                            |
| `issuerResignCrls`         | `POST /pki/issuer/:issuer_ref/resign-crls`             |
| `issuerSignRevocationList` | `POST /pki/issuer/:issuer_ref/sign-revocation-list`    |

## pki/certificates

| Method                         | Operation                                                 |
| ------------------------------ | --------------------------------------------------------- |
| `readAcmeDirectory`            | `ACME /pki/acme/directory`                                |
| `readIssuerAcmeDirectory`      | `ACME /pki/issuer/:issuer_ref/acme/directory`             |
| `readRolesAcmeDirectory`       | `ACME /pki/roles/:role/acme/directory`                    |
| `readIssuerRolesAcmeDirectory` | `ACME /pki/issuer/:issuer_ref/roles/:role/acme/directory` |
| `acmeNewEab`                   | `POST /pki/acme/new-eab`                                  |
| `issuerAcmeNewEab`             | `POST /pki/issuer/:issuer_ref/acme/new-eab`               |
| `rolesAcmeNewEab`              | `POST /pki/roles/:role/acme/new-eab`                      |
| `issuerRolesAcmeNewEab`        | `POST /pki/issuer/:issuer_ref/roles/:role/acme/new-eab`   |
| `listEab`                      | `LIST /pki/eab`                                           |
| `deleteEab`                    | `DELETE /pki/eab/:key_id`                                 |
| `issue`                        | `POST /pki/issue/:name`                                   |
| `issuerIssue`                  | `POST /pki/issuer/:issuer_ref/issue/:name`                |
| `sign`                         | `POST /pki/sign/:name`                                    |
| `issuerSign`                   | `POST /pki/issuer/:issuer_ref/sign/:name`                 |
| `rootSignIntermediate`         | `POST /pki/root/sign-intermediate`                        |
| `issuerSignIntermediate`       | `POST /pki/issuer/:issuer_ref/sign-intermediate`          |
| `rootSignSelfIssued`           | `POST /pki/root/sign-self-issued`                         |
| `issuerSignSelfIssued`         | `POST /pki/issuer/:issuer_ref/sign-self-issued`           |
| `signVerbatim`                 | `POST /pki/sign-verbatim(/:name)`                         |
| `issuerSignVerbatim`           | `POST /pki/issuer/:issuer_ref/sign-verbatim(/:name)`      |
| `celIssue`                     | `POST /pki/cel/issue/:name`                               |
| `celSign`                      | `POST /pki/cel/sign/:name`                                |
| `readCertCa`                   | `GET /pki/cert/ca`                                        |
| `readCertCaChain`              | `GET /pki/cert/ca_chain`                                  |
| `listCerts`                    | `LIST /pki/certs`                                         |
| `listCertsDetailed`            | `LIST /pki/certs/detailed`                                |
| `readCert`                     | `GET /pki/cert/:serial`                                   |
| `readCertRaw`                  | `GET /pki/cert/:serial/raw`                               |
| `readCertRawPem`               | `GET /pki/cert/:serial/raw/pem`                           |

## pki/issuers

| Method                             | Operation                                       |
| ---------------------------------- | ----------------------------------------------- |
| `listIssuers`                      | `LIST /pki/issuers`                             |
| `readCa`                           | `GET /pki/ca`                                   |
| `readCaPem`                        | `GET /pki/ca/pem`                               |
| `readIssuerJson`                   | `GET /pki/issuer/:issuer_ref/json`              |
| `readIssuerDer`                    | `GET /pki/issuer/:issuer_ref/der`               |
| `readIssuerPem`                    | `GET /pki/issuer/:issuer_ref/pem`               |
| `readCaChain`                      | `GET /pki/ca_chain`                             |
| `listKeys`                         | `LIST /pki/keys`                                |
| `keysGenerate`                     | `POST /pki/keys/generate/:type`                 |
| `rootGenerate`                     | `POST /pki/root/generate/:type`                 |
| `writeIssuersGenerateRoot`         | `POST /pki/issuers/generate/root/:type`         |
| `rootRotate`                       | `POST /pki/root/rotate/:type`                   |
| `intermediateGenerate`             | `POST /pki/intermediate/generate/:type`         |
| `writeIssuersGenerateIntermediate` | `POST /pki/issuers/generate/intermediate/:type` |
| `intermediateCrossSign`            | `POST /pki/intermediate/cross-sign`             |
| `writeConfigCa`                    | `POST /pki/config/ca`                           |
| `writeIssuersImportBundle`         | `POST /pki/issuers/import/bundle`               |
| `writeIssuersImportCert`           | `POST /pki/issuers/import/cert`                 |
| `intermediateSetSigned`            | `POST /pki/intermediate/set-signed`             |
| `readIssuer`                       | `GET /pki/issuer/:issuer_ref`                   |
| `writeIssuer`                      | `POST /pki/issuer/:issuer_ref`                  |
| `patchIssuer`                      | `PATCH /pki/issuer/:issuer_ref`                 |
| `issuerRevoke`                     | `POST /pki/issuer/:issuer_ref/revoke`           |
| `deleteIssuer`                     | `DELETE /pki/issuer/:issuer_ref`                |
| `keysImport`                       | `POST /pki/keys/import`                         |
| `readKey`                          | `GET /pki/key/:key_ref`                         |
| `writeKey`                         | `POST /pki/key/:key_ref`                        |
| `deleteKey`                        | `DELETE /pki/key/:key_ref`                      |
| `deleteRoot`                       | `DELETE /pki/root`                              |
| `rootReplace`                      | `POST /pki/root/replace`                        |

## transit

| Method                  | Operation                                                  |
| ----------------------- | ---------------------------------------------------------- |
| `writeKeys`             | `POST /transit/keys/:name`                                 |
| `keysImport`            | `POST /transit/keys/:name/import`                          |
| `keysImportVersion`     | `POST /transit/keys/:name/import_version`                  |
| `readWrappingKey`       | `GET /transit/wrapping_key`                                |
| `readKeys`              | `GET /transit/keys/:name`                                  |
| `listKeys`              | `LIST /transit/keys`                                       |
| `deleteKeys`            | `DELETE /transit/keys/:name`                               |
| `writeKeysConfig`       | `POST /transit/keys/:name/config`                          |
| `keysRotate`            | `POST /transit/keys/:name/rotate`                          |
| `deleteKeysSoftDelete`  | `DELETE /transit/keys/:name/soft-delete`                   |
| `keysSoftDeleteRestore` | `POST /transit/keys/:name/soft-delete-restore`             |
| `readByokExport`        | `GET /transit/byok-export/:destination/:source(/:version)` |
| `readExport`            | `GET /transit/export/:key_type/:name(/:version)`           |
| `writeConfigKeys`       | `POST /transit/config/keys`                                |
| `readConfigKeys`        | `GET /transit/config/keys`                                 |
| `encrypt`               | `POST /transit/encrypt/:name`                              |
| `decrypt`               | `POST /transit/decrypt/:name`                              |
| `rewrap`                | `POST /transit/rewrap/:name`                               |
| `datakey`               | `POST /transit/datakey/:type/:name`                        |
| `random`                | `POST /transit/random(/:source)(/:bytes)`                  |
| `hash`                  | `POST /transit/hash(/:algorithm)`                          |
| `hmac`                  | `POST /transit/hmac/:name(/:algorithm)`                    |
| `sign`                  | `POST /transit/sign/:name(/:hash_algorithm)`               |
| `verify`                | `POST /transit/verify/:name(/:hash_algorithm)`             |
| `readBackup`            | `GET /transit/backup/:name`                                |
| `restore`               | `POST /transit/restore(/:name)`                            |
| `keysTrim`              | `POST /transit/keys/:name/trim`                            |
| `writeCacheConfig`      | `POST /transit/cache-config`                               |
| `readCacheConfig`       | `GET /transit/cache-config`                                |
| `writeKeysCsr`          | `POST /transit/keys/:name/csr`                             |
| `keysSetCertificate`    | `POST /transit/keys/:name/set-certificate`                 |

## ssh

| Method                    | Operation                                |
| ------------------------- | ---------------------------------------- |
| `listRoles`               | `LIST /ssh/roles`                        |
| `lookup`                  | `POST /ssh/lookup`                       |
| `writeRoles`              | `POST /ssh/roles/:name`                  |
| `readRoles`               | `GET /ssh/roles/:name`                   |
| `deleteRoles`             | `DELETE /ssh/roles/:name`                |
| `readConfigZeroaddress`   | `GET /ssh/config/zeroaddress`            |
| `writeConfigZeroaddress`  | `POST /ssh/config/zeroaddress`           |
| `deleteConfigZeroaddress` | `DELETE /ssh/config/zeroaddress`         |
| `writeCreds`              | `POST /ssh/creds/:name`                  |
| `readConfigIssuers`       | `GET /ssh/config/issuers`                |
| `writeConfigIssuers`      | `POST /ssh/config/issuers`               |
| `deleteTidyDynamicKeys`   | `DELETE /ssh/tidy/dynamic-keys`          |
| `listIssuers`             | `LIST /ssh/issuers`                      |
| `writeConfigCa`           | `POST /ssh/config/ca`                    |
| `issuersImport`           | `POST /ssh/issuers/import/:issuer_name`  |
| `readIssuer`              | `GET /ssh/issuer/:issuer_ref`            |
| `readIssuerPublicKey`     | `GET /ssh/issuer/:issuer_ref/public_key` |
| `readConfigCa`            | `GET /ssh/config/ca`                     |
| `readPublicKey`           | `GET /ssh/public_key`                    |
| `writeIssuer`             | `POST /ssh/issuer/:issuer_ref`           |
| `patchIssuer`             | `PATCH /ssh/issuer/:issuer_ref`          |
| `deleteConfigCa`          | `DELETE /ssh/config/ca`                  |
| `deleteIssuer`            | `DELETE /ssh/issuer/:issuer_ref`         |
| `sign`                    | `POST /ssh/sign/:name`                   |
| `issue`                   | `POST /ssh/issue/:name`                  |
| `verify`                  | `POST /ssh/verify`                       |

## database

| Method              | Operation                             |
| ------------------- | ------------------------------------- |
| `writeConfig`       | `POST /database/config/:name`         |
| `readConfig`        | `GET /database/config/:name`          |
| `listConfig`        | `LIST /database/config`               |
| `deleteConfig`      | `DELETE /database/config/:name`       |
| `reset`             | `POST /database/reset/:name`          |
| `rotateRoot`        | `POST /database/rotate-root/:name`    |
| `writeRoles`        | `POST /database/roles/:name`          |
| `readRoles`         | `GET /database/roles/:name`           |
| `listRoles`         | `LIST /database/roles`                |
| `deleteRoles`       | `DELETE /database/roles/:name`        |
| `readCreds`         | `GET /database/creds/:name`           |
| `writeStaticRoles`  | `POST /database/static-roles/:name`   |
| `readStaticRoles`   | `GET /database/static-roles/:name`    |
| `listStaticRoles`   | `LIST /database/static-roles`         |
| `deleteStaticRoles` | `DELETE /database/static-roles/:name` |
| `readStaticCreds`   | `GET /database/static-creds/:name`    |
| `rotateRole`        | `POST /database/rotate-role/:name`    |

## ldap

| Method                 | Operation                                      |
| ---------------------- | ---------------------------------------------- |
| `writeConfig`          | `POST /ldap/config`                            |
| `readConfig`           | `GET /ldap/config`                             |
| `deleteConfig`         | `DELETE /ldap/config`                          |
| `rotateRoot`           | `POST /ldap/rotate-root`                       |
| `listStaticRole`       | `GET /ldap/static-role`                        |
| `readStaticRole`       | `GET /ldap/static-role/:role_name`             |
| `writeStaticRole`      | `POST /ldap/static-role/:role_name`            |
| `deleteStaticRole`     | `DELETE /ldap/static-role/:role_name`          |
| `readStaticCred`       | `GET /ldap/static-cred/:role_name`             |
| `rotateRole`           | `POST /ldap/rotate-role/:role_name`            |
| `writeRole`            | `POST /ldap/role/:role_name`                   |
| `deleteRole`           | `DELETE /ldap/role/:role_name`                 |
| `readRole`             | `GET /ldap/role/:role_name`                    |
| `readCreds`            | `GET /ldap/creds/:role_name`                   |
| `listLibrary`          | `LIST /ldap/library`                           |
| `writeLibrary`         | `POST /ldap/library/:set_name`                 |
| `readLibrary`          | `GET /ldap/library/:set_name`                  |
| `deleteLibrary`        | `DELETE /ldap/library/:set_name`               |
| `readLibraryStatus`    | `GET /ldap/library/:set_name/status`           |
| `libraryCheckOut`      | `POST /ldap/library/:set_name/check-out`       |
| `libraryCheckIn`       | `POST /ldap/library/:set_name/check-in`        |
| `libraryManageCheckIn` | `POST /ldap/library/manage/:set_name/check-in` |

## kubernetes

| Method            | Operation                        |
| ----------------- | -------------------------------- |
| `writeConfig`     | `POST /kubernetes/config`        |
| `readConfig`      | `GET /kubernetes/config`         |
| `deleteConfig`    | `DELETE /kubernetes/config`      |
| `writeRoles`      | `POST /kubernetes/roles/:name`   |
| `readRoles`       | `GET /kubernetes/roles/:name`    |
| `listRoles`       | `LIST /kubernetes/roles`         |
| `listRolesViaGet` | `GET /kubernetes/roles`          |
| `deleteRoles`     | `DELETE /kubernetes/roles/:role` |
| `writeCreds`      | `POST /kubernetes/creds/:role`   |

## rabbitmq

| Method                  | Operation                          |
| ----------------------- | ---------------------------------- |
| `writeConfigConnection` | `POST /rabbitmq/config/connection` |
| `writeConfigLease`      | `POST /rabbitmq/config/lease`      |
| `listRoles`             | `LIST /rabbitmq/roles`             |
| `writeRoles`            | `POST /rabbitmq/roles/:name`       |
| `readRoles`             | `GET /rabbitmq/roles/:name`        |
| `deleteRoles`           | `DELETE /rabbitmq/roles/:name`     |
| `readCreds`             | `GET /rabbitmq/creds/:name`        |

## totp

| Method       | Operation                 |
| ------------ | ------------------------- |
| `writeKeys`  | `POST /totp/keys/:name`   |
| `readKeys`   | `GET /totp/keys/:name`    |
| `listKeys`   | `LIST /totp/keys`         |
| `deleteKeys` | `DELETE /totp/keys/:name` |
| `readCode`   | `GET /totp/code/:name`    |
| `writeCode`  | `POST /totp/code/:name`   |

## cubbyhole

| Method         | Operation                 |
| -------------- | ------------------------- |
| `readSecret`   | `GET /cubbyhole/:path`    |
| `listSecret`   | `LIST /cubbyhole/:path`   |
| `writeSecret`  | `POST /cubbyhole/:path`   |
| `deleteSecret` | `DELETE /cubbyhole/:path` |
