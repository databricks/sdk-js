# Version changelog

## Release v0.2.0 (2026-12-16)

### Breaking Changes
* Throw a `ClientOptionsError` when a client is created with `host`, `accountId`, or `workspaceId` set to `''`. Before, an empty `workspaceId` sent no `X-Databricks-Workspace-Id`, an empty `accountId` was kept, and an empty `host` failed the first call. An empty environment variable, such as `DATABRICKS_WORKSPACE_ID=`, is still unset.

### Bug Fixes
* Throw a `RangeError` before sending a timestamp before 0001-01-01 or after 9999-12-31, which the API can't read, as the Go SDK does. This covers a timestamp in a request body and in `toJson`. For example, `toJson` of a message whose timestamp is `Temporal.Instant.from('+010000-01-01T00:00:00Z')` now throws instead of writing `+010000-01-01T00:00:00Z`.

## Release v0.1.2 (2026-12-08)

## Release v0.1.1 (2026-12-07)

### Bug Fixes
* Write a timestamp in a request body and in `toJson` with 0, 3, 6, or 9 fractional digits, as the Go SDK does. For example, `Temporal.Instant.from('2024-01-15T10:30:00.5Z')` is now written as `2024-01-15T10:30:00.500Z` instead of `2024-01-15T10:30:00.5Z`.

## Release v0.1.0 (2026-12-03)

### New Features and Improvements
* Each message that can be written as JSON is now also a value with `toJson` and `fromJson` functions: `<Message>.toJson(message)` writes the message as the JSON that the API uses for it, with the fields that a request sends in its URL path or query as regular fields, and `<Message>.fromJson(json)` reads it back. `fromJson` throws if the JSON sets more than one field in a group of mutually exclusive fields. Like `fromJson`, the client now reads a JSON `null` field in a response as unset, and a number of more than 15 characters, such as `0.30000000000000004`, as its value, instead of throwing. Since `Location` is now also a value, a file that imports it and uses the browser's own `Location` imports it under another name, as in `import {Location as GenieLocation}`.

### Bug Fixes
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* Read the full-replacement field mask `*` in a response instead of throwing.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.
* `wait` on a long-running operation or a waiter now throws its `TimeoutError` at once when the wait before the next poll would reach the `timeout`, instead of waiting until the timeout to throw it.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.53.0.
* Bump `options` to v0.53.0.
