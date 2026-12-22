# Version changelog

## Release v0.4.3 (2026-12-22)

## Release v0.4.2 (2026-12-21)

## Release v0.4.1 (2026-12-17)

## Release v0.4.0 (2026-12-16)

### Breaking Changes
* Throw a `ClientOptionsError` when a client is created with `host`, `accountId`, or `workspaceId` set to `''`. Before, an empty `workspaceId` sent no `X-Databricks-Workspace-Id`, an empty `accountId` was kept, and an empty `host` failed the first call. An empty environment variable, such as `DATABRICKS_WORKSPACE_ID=`, is still unset.

### Bug Fixes
* Throw a `RangeError` before sending a timestamp before 0001-01-01 or after 9999-12-31, which the API can't read, as the Go SDK does. This covers a timestamp in a request body and in `toJson`. For example, `toJson` of a message whose timestamp is `Temporal.Instant.from('+010000-01-01T00:00:00Z')` now throws instead of writing `+010000-01-01T00:00:00Z`.

### API Changes
* Add `identity` field for `v1.SandboxSpec`.
* [Breaking] Remove `internetAccess` field for `v1.NetworkSpec`.

## Release v0.3.3 (2026-12-09)

## Release v0.3.2 (2026-12-08)

## Release v0.3.1 (2026-12-07)

### Bug Fixes
* Write a timestamp in a request body and in `toJson` with 0, 3, 6, or 9 fractional digits, as the Go SDK does. For example, `Temporal.Instant.from('2024-01-15T10:30:00.5Z')` is now written as `2024-01-15T10:30:00.500Z` instead of `2024-01-15T10:30:00.5Z`.

## Release v0.3.0 (2026-12-03)

### New Features and Improvements
* Each message that can be written as JSON is now also a value with `toJson` and `fromJson` functions: `<Message>.toJson(message)` writes the message as the JSON that the API uses for it, with the fields that a request sends in its URL path or query as regular fields, and `<Message>.fromJson(json)` reads it back. Like `fromJson`, the client now reads a JSON `null` field in a response as unset, and a number of more than 15 characters, such as `0.30000000000000004`, as its value, instead of throwing.

### Breaking Changes
* `uploadFile` now throws `retries are unsupported for client-side streaming methods` before it sends anything when its call sets `retrier`, as the Go and Java SDKs do. It used to ignore that retrier. Remove `retrier` from the options of `uploadFile` calls.

### Bug Fixes
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes, or 1 hour for an upload from a stream. A `timeout` of 0 turns the deadline off.
* The `timeout` of a download call now stops applying once its response arrives, so it no longer cuts off reads of the returned stream.
* Percent-encode path parameters, so a `?`, `#`, `%`, `\`, tab, line feed, or trailing space in a value reaches the server instead of changing the request URL.
* Send an unset request body field as JSON `null`, as the Go SDK does, so the server checks it, instead of failing before sending.
* An upload from a stream now applies the call's `timeout` and rate limiter, and ends after 1 hour when neither the call nor the client sets a `timeout`. It still sends its body once, without retries.
* Send a duration in a request as the Go SDK does, as its total seconds with 0, 3, 6, or 9 fractional digits, so `Temporal.Duration.from({hours: 1})` is sent as `3600s` instead of `1h`, and throw before sending a duration in years, months, or weeks. Read a negative duration in a response, such as `-1.500s`, instead of throwing.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* A download's stream now stays readable after the caller aborts the call's `signal`, once the download has returned. The signal stops applying when a successful response arrives, as the `timeout` does. Cancel the stream to stop reading it.
* Read the full-replacement field mask `*` in a response instead of throwing.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.
* `downloadFile` now aborts its request when the call fails after its response arrives, such as on a `Content-Length` header that isn't a number, so the response body no longer stays open until the transport or garbage collection closes it.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.53.0.
* Bump `options` to v0.53.0.

## Release v0.2.3 (2026-11-23)

### Internal Changes
* Bump `options` to v0.52.1.

## Release v0.2.2 (2026-11-16)

## Release v0.2.1 (2026-11-09)

## Release v0.2.0 (2026-11-02)

### Breaking Changes
* Require Node.js 22.23.4, 24.22.1, 26.12.1 or a later release in the same line. Installing on any other Node.js release fails when the package manager enforces `engines` (Yarn 1, or npm and pnpm with `engine-strict`); otherwise it prints a warning. These releases fix a vulnerability in the Brotli decoder that Node.js bundles.

### Internal Changes
* Bump `auth` to v0.56.0.
* Bump `core` to v0.52.0.
* Bump `options` to v0.52.0.

## Release v0.1.7 (2026-10-27)

## Release v0.1.6 (2026-10-26)

### Internal Changes
* Bump `auth` to v0.55.0.
* Bump `options` to v0.51.4.

## Release v0.1.5 (2026-10-22)

## Release v0.1.4 (2026-10-20)

### Internal Changes
* Bump `auth` to v0.54.0.
* Bump `options` to v0.51.3.

## Release v0.1.3 (2026-10-19)

## Release v0.1.2 (2026-10-15)

### Internal Changes
* Bump `auth` to v0.53.0.
* Bump `core` to v0.51.2.
* Bump `options` to v0.51.2.

## Release v0.1.1 (2026-10-12)

### Internal Changes
* Bump `auth` to v0.52.0.
* Bump `core` to v0.51.1.
* Bump `options` to v0.51.1.

## Release v0.1.0 (2026-09-14)


