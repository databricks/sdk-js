# Version changelog

## Release v0.2.0 (2026-12-02)

### Bug Fixes
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* Percent-encode path parameters, so a `?`, `#`, `%`, `\`, tab, line feed, or trailing space in a value reaches the server instead of changing the request URL.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.
* Read a number beyond 2^53 in a `google.protobuf.Value` field of a response, such as `9007199254740993`, as its double instead of throwing.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.52.1.
* Bump `options` to v0.53.0.

## Release v0.1.4 (2026-11-23)

### Internal Changes
* Bump `options` to v0.52.1.

## Release v0.1.3 (2026-11-19)

## Release v0.1.2 (2026-11-17)

## Release v0.1.1 (2026-11-09)

## Release v0.1.0 (2026-11-02)

### Breaking Changes
* Require Node.js 22.23.4, 24.22.1, 26.12.1 or a later release in the same line. Installing on any other Node.js release fails when the package manager enforces `engines` (Yarn 1, or npm and pnpm with `engine-strict`); otherwise it prints a warning. These releases fix a vulnerability in the Brotli decoder that Node.js bundles.

### Internal Changes
* Bump `auth` to v0.56.0.
* Bump `core` to v0.52.0.
* Bump `options` to v0.52.0.

## Release v0.0.6 (2026-10-27)

## Release v0.0.5 (2026-10-26)

### Internal Changes
* Bump `auth` to v0.55.0.
* Bump `options` to v0.51.4.

## Release v0.0.4 (2026-10-20)

### Internal Changes
* Bump `auth` to v0.54.0.
* Bump `options` to v0.51.3.

## Release v0.0.3 (2026-10-19)

## Release v0.0.2 (2026-10-15)

### Internal Changes
* Bump `auth` to v0.53.0.
* Bump `core` to v0.51.2.
* Bump `options` to v0.51.2.

## Release v0.0.1 (2026-10-13)
