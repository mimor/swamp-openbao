# OpenBao

The language of `@mimor/openbao`, a swamp extension for
[OpenBao](https://openbao.org).

## Language

**Operation**: One verb on one path, as OpenBao's API documentation lists it.
_Avoid_: endpoint, call, route

**Method**: What runs one operation from swamp. Every operation has exactly one.
_Avoid_: command, function

**Engine**: What serves the secrets under one mount, such as key-value, PKI or
transit. _Avoid_: backend, plugin

**Login method**: What gives a token for a proof of who asks, such as AppRole.
OpenBao's documentation says auth method. _Avoid_: auth backend

**Mount**: The path an engine or a login method answers under. _Avoid_: prefix

**Entry**: What a key-value store holds under one path: fields with values, in
versions. _Avoid_: secret, key

**Vault**: What swamp keeps secrets in. This extension lets a key-value store of
OpenBao be one. _Avoid_: the OpenBao server, which is never called a vault here

**Answer record**: The open part of what OpenBao answered, as plain swamp data.

**Secret record**: The rest of it. swamp puts each field in a vault and keeps a
reference.

**Confirm**: To repeat the name of what an operation destroys or locks, without
which its method sends nothing. _Avoid_: force
