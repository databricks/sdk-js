# Version changelog

## Release v0.7.0 (2026-12-21)

### API Changes
* Add `targetQpsRecommendation` and `targetQpsIncrease` fields for `v1.EndpointGuidance`.
* Add `includeWarnings` and `includeTargetQpsRecommendation` fields for `v1.GetEndpointRequest`.

## Release v0.6.0 (2026-12-17)

### API Changes
* Add `warnings` field for `v1.Endpoint`.

## Release v0.5.0 (2026-12-16)

### Breaking Changes
* Throw a `ClientOptionsError` when a client is created with `host`, `accountId`, or `workspaceId` set to `''`. Before, an empty `workspaceId` sent no `X-Databricks-Workspace-Id`, an empty `accountId` was kept, and an empty `host` failed the first call. An empty environment variable, such as `DATABRICKS_WORKSPACE_ID=`, is still unset.

### Bug Fixes
* Throw a `RangeError` before sending a timestamp before 0001-01-01 or after 9999-12-31, which the API can't read, as the Go SDK does. This covers a timestamp in a request body and in `toJson`. For example, `toJson` of a message whose timestamp is `Temporal.Instant.from('+010000-01-01T00:00:00Z')` now throws instead of writing `+010000-01-01T00:00:00Z`.

### API Changes
* Add `metricsEndpoint` method for `v1.AiSearchClient`.
* Add `guidance` field for `v1.Endpoint`.

## Release v0.4.1 (2026-12-07)

### Bug Fixes
* Write a timestamp in a request body and in `toJson` with 0, 3, 6, or 9 fractional digits, as the Go SDK does. For example, `Temporal.Instant.from('2024-01-15T10:30:00.5Z')` is now written as `2024-01-15T10:30:00.500Z` instead of `2024-01-15T10:30:00.5Z`.

## Release v0.4.0 (2026-12-03)

### New Features and Improvements
* Each message that can be written as JSON is now also a value with `toJson` and `fromJson` functions: `<Message>.toJson(message)` writes the message as the JSON that the API uses for it, with the fields that a request sends in its URL path or query as regular fields, and `<Message>.fromJson(json)` reads it back. `fromJson` throws if the JSON sets more than one field in a group of mutually exclusive fields. Like `fromJson`, the client now reads a JSON `null` field in a response as unset, and a number of more than 15 characters, such as `0.30000000000000004`, as its value, instead of throwing.

### Bug Fixes
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* Percent-encode path parameters, so a `?`, `#`, `%`, `\`, tab, line feed, or trailing space in a value reaches the server instead of changing the request URL.
* Send an unset request body field as JSON `null`, as the Go SDK does, so the server checks it, instead of failing before sending.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* Read the full-replacement field mask `*` in a response instead of throwing.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.
* Read a number beyond 2^53 in a `google.protobuf.Value` field of a response, such as `9007199254740993`, as its double instead of throwing.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.53.0.
* Bump `options` to v0.53.0.

## Release v0.3.5 (2026-11-24)

### Bug Fixes
* Reject a response that sets more than one field of a oneof, a group of fields of which at most one can be set, instead of returning the field that the API lists first. The Go and Java SDKs already reject such a response.

## Release v0.3.4 (2026-11-23)

### Internal Changes
* Bump `options` to v0.52.1.

## Release v0.3.3 (2026-11-17)

## Release v0.3.2 (2026-11-16)

## Release v0.3.1 (2026-11-09)

## Release v0.3.0 (2026-11-02)

### Breaking Changes
* Require Node.js 22.23.4, 24.22.1, 26.12.1 or a later release in the same line. Installing on any other Node.js release fails when the package manager enforces `engines` (Yarn 1, or npm and pnpm with `engine-strict`); otherwise it prints a warning. These releases fix a vulnerability in the Brotli decoder that Node.js bundles.

### Internal Changes
* Bump `auth` to v0.56.0.
* Bump `core` to v0.52.0.
* Bump `options` to v0.52.0.

## Release v0.2.6 (2026-10-27)

## Release v0.2.5 (2026-10-26)

### Internal Changes
* Bump `auth` to v0.55.0.
* Bump `options` to v0.51.4.

## Release v0.2.4 (2026-10-22)

## Release v0.2.3 (2026-10-20)

### Internal Changes
* Bump `auth` to v0.54.0.
* Bump `options` to v0.51.3.

## Release v0.2.2 (2026-10-15)

### Internal Changes
* Bump `auth` to v0.53.0.
* Bump `core` to v0.51.2.
* Bump `options` to v0.51.2.

## Release v0.2.1 (2026-10-12)

### Internal Changes
* Bump `auth` to v0.52.0.
* Bump `core` to v0.51.1.
* Bump `options` to v0.51.1.

## Release v0.2.0 (2026-09-23)


## Release v0.1.0 (2026-09-08)


