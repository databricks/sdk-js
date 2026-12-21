# Version changelog

## Release v0.63.1 (2026-12-21)

## Release v0.63.0 (2026-12-17)

### API Changes
* Add `refreshCutoffOffset` field for `v1.SawtoothWindow`.

## Release v0.62.0 (2026-12-16)

### Breaking Changes
* Throw a `ClientOptionsError` when a client is created with `host`, `accountId`, or `workspaceId` set to `''`. Before, an empty `workspaceId` sent no `X-Databricks-Workspace-Id`, an empty `accountId` was kept, and an empty `host` failed the first call. An empty environment variable, such as `DATABRICKS_WORKSPACE_ID=`, is still unset.

### Bug Fixes
* Throw a `RangeError` before sending a timestamp before 0001-01-01 or after 9999-12-31, which the API can't read, as the Go SDK does. This covers a timestamp in a request body and in `toJson`. For example, `toJson` of a message whose timestamp is `Temporal.Instant.from('+010000-01-01T00:00:00Z')` now throws instead of writing `+010000-01-01T00:00:00Z`.

### API Changes
* Add `maxRowsPerSecond` field for `v1.StreamingMode`.

## Release v0.61.0 (2026-12-10)

### API Changes
* Add `stepDuration`, `stepPolicy` and `effectiveStepDuration` fields for `v1.SawtoothWindow`.

## Release v0.60.0 (2026-12-09)

### API Changes
* [Breaking] Remove `step` field for `v1.SawtoothWindow`.

## Release v0.59.1 (2026-12-07)

### Bug Fixes
* Write a timestamp in a request body and in `toJson` with 0, 3, 6, or 9 fractional digits, as the Go SDK does. For example, `Temporal.Instant.from('2024-01-15T10:30:00.5Z')` is now written as `2024-01-15T10:30:00.500Z` instead of `2024-01-15T10:30:00.5Z`.

## Release v0.59.0 (2026-12-03)

### New Features and Improvements
* Each message that can be written as JSON is now also a value with `toJson` and `fromJson` functions: `<Message>.toJson(message)` writes the message as the JSON that the API uses for it, with the fields that a request sends in its URL path or query as regular fields, and `<Message>.fromJson(json)` reads it back. `fromJson` throws if the JSON sets more than one field in a group of mutually exclusive fields. Like `fromJson`, the client now reads a JSON `null` field in a response as unset, and a number of more than 15 characters, such as `0.30000000000000004`, as its value, instead of throwing. Since `Function` is now also a value, a file that imports it and uses JavaScript's own `Function` imports it under another name, as in `import {Function as FeaturesFunction}`.

### Bug Fixes
* Fill an unset request ID with a random UUID before the first attempt of a call, so every attempt sends the same ID and the server can recognize a repeated request. A request ID that the caller set, even to `''`, is sent as set.
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* Percent-encode path parameters, so a `?`, `#`, `%`, `\`, tab, line feed, or trailing space in a value reaches the server instead of changing the request URL.
* Send an unset request body field as JSON `null`, as the Go SDK does, so the server checks it, instead of failing before sending.
* Send a duration in a request as the Go SDK does, as its total seconds with 0, 3, 6, or 9 fractional digits, so `Temporal.Duration.from({hours: 1})` is sent as `3600s` instead of `1h`, and throw before sending a duration in years, months, or weeks. Read a negative duration in a response, such as `-1.500s`, instead of throwing.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* Read the full-replacement field mask `*` in a response instead of throwing.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.
* `wait` on a long-running operation or a waiter now throws its `TimeoutError` at once when the wait before the next poll would reach the `timeout`, instead of waiting until the timeout to throw it.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.53.0.
* Bump `options` to v0.53.0.

## Release v0.58.10 (2026-11-24)

### Bug Fixes
* Reject a response that sets more than one field of a oneof, a group of fields of which at most one can be set, instead of returning the field that the API lists first. The Go and Java SDKs already reject such a response.

## Release v0.58.9 (2026-11-23)

### Bug Fixes
* Fail a long-running method, `done`, or `wait` when the API returns an operation without a name, and keep the operation's previous name and metadata after such a poll, so the caller can poll again. `done` and `wait` fail with `invalid operation response: missing done field` when a poll has no `done` field, and `done` now returns `Promise<boolean>` instead of `Promise<boolean | undefined>`.

### Internal Changes
* Bump `options` to v0.52.1.

## Release v0.58.8 (2026-11-17)

## Release v0.58.7 (2026-11-16)

## Release v0.58.6 (2026-11-11)

## Release v0.58.5 (2026-11-10)

## Release v0.58.4 (2026-11-09)

## Release v0.58.3 (2026-11-05)

## Release v0.58.2 (2026-11-04)

## Release v0.58.1 (2026-11-03)

## Release v0.58.0 (2026-11-02)

### Breaking Changes
* Require Node.js 22.23.4, 24.22.1, 26.12.1 or a later release in the same line. Installing on any other Node.js release fails when the package manager enforces `engines` (Yarn 1, or npm and pnpm with `engine-strict`); otherwise it prints a warning. These releases fix a vulnerability in the Brotli decoder that Node.js bundles.

### Internal Changes
* Bump `auth` to v0.56.0.
* Bump `core` to v0.52.0.
* Bump `options` to v0.52.0.

## Release v0.57.8 (2026-10-29)

## Release v0.57.7 (2026-10-27)

## Release v0.57.6 (2026-10-26)

### Internal Changes
* Bump `auth` to v0.55.0.
* Bump `options` to v0.51.4.

## Release v0.57.5 (2026-10-22)

## Release v0.57.4 (2026-10-21)

## Release v0.57.3 (2026-10-20)

### Internal Changes
* Bump `auth` to v0.54.0.
* Bump `options` to v0.51.3.

## Release v0.57.2 (2026-10-15)

### Internal Changes
* Bump `auth` to v0.53.0.
* Bump `core` to v0.51.2.
* Bump `options` to v0.51.2.

## Release v0.57.1 (2026-10-12)

### Internal Changes
* Bump `auth` to v0.52.0.
* Bump `core` to v0.51.1.
* Bump `options` to v0.51.1.

## Release v0.57.0 (2026-09-29)


## Release v0.56.0 (2026-09-28)


## Release v0.55.0 (2026-09-24)


## Release v0.54.0 (2026-09-23)


## Release v0.53.0 (2026-09-21)


## Release v0.52.0 (2026-09-10)


## Release v0.51.0 (2026-09-08)


## Release v0.50.0 (2026-09-07)


## Release v0.49.0 (2026-09-03)


## Release v0.48.0 (2026-09-02)


## Release v0.47.0 (2026-09-01)


## Release v0.46.0 (2026-08-31)


## Release v0.45.0 (2026-08-27)


## Release v0.44.0 (2026-08-26)


## Release v0.43.0 (2026-08-25)


## Release v0.42.0 (2026-08-24)


## Release v0.41.0 (2026-08-20)


## Release v0.40.0 (2026-08-19)


## Release v0.39.0 (2026-08-18)


## Release v0.38.0 (2026-08-17)


## Release v0.37.0 (2026-08-13)


## Release v0.36.0 (2026-08-12)


## Release v0.35.0 (2026-08-11)


## Release v0.34.0 (2026-08-10)


## Release v0.33.0 (2026-08-06)

### Bug Fixes

- Fixed generated `*_UNSPECIFIED` enum constants to use the values declared by the API instead of empty strings.


## Release v0.32.0 (2026-08-05)


## Release v0.31.0 (2026-08-04)


## Release v0.30.0 (2026-08-03)


## Release v0.29.0 (2026-07-30)


## Release v0.28.0 (2026-07-29)


## Release v0.27.0 (2026-07-28)


## Release v0.26.0 (2026-07-27)


## Release v0.25.0 (2026-07-23)


## Release v0.24.0 (2026-07-22)


## Release v0.23.0 (2026-07-21)


## Release v0.22.0 (2026-07-20)


## Release v0.21.0 (2026-07-16)


## Release v0.20.0 (2026-07-15)


## Release v0.19.0 (2026-07-14)


## Release v0.18.0 (2026-07-13)


## Release v0.17.0 (2026-07-09)


## Release v0.16.0 (2026-07-08)


## Release v0.15.0 (2026-07-07)


## Release v0.14.0 (2026-07-06)


## Release v0.13.0 (2026-07-02)


## Release v0.12.0 (2026-07-01)


## Release v0.11.0 (2026-06-30)


## Release v0.10.0 (2026-06-29)


## Release v0.9.0 (2026-06-25)


## Release v0.8.0 (2026-06-24)


## Release v0.7.0 (2026-06-23)


## Release v0.6.0 (2026-06-22)


## Release v0.5.0 (2026-06-18)


## Release v0.4.0 (2026-06-17)


## Release v0.3.0 (2026-06-16)


## Release v0.2.0 (2026-06-11)


## Release v0.1.0-dev.5 (2026-06-09)


## Release v0.1.0-dev.4 (2026-06-08)


## Release v0.1.0-dev.3 (2026-06-02)


## Release v0.1.0-dev.2 (2026-06-01)


## Release v0.1.0-dev.1 (2026-05-29)


