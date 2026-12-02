# Version changelog


## Release v0.1.0 (2026-12-02)

### Bug Fixes
* Fill an unset request ID with a random UUID before the first attempt of a call, so every attempt sends the same ID and the server can recognize a repeated request. A request ID that the caller set, even to `''`, is sent as set.
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* Percent-encode path parameters, so a `?`, `#`, `%`, `\`, tab, line feed, or trailing space in a value reaches the server instead of changing the request URL.
* Send an unset request body field as JSON `null`, as the Go SDK does, so the server checks it, instead of failing before sending.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.52.1.
* Bump `options` to v0.53.0.

## Release v0.0.3 (2026-11-23)

### Internal Changes
* Bump `options` to v0.52.1.

## Release v0.0.2 (2026-11-09)

## Release v0.0.1 (2026-11-02)

### Internal Changes
* Bump `auth` to v0.56.0.
* Bump `core` to v0.52.0.
* Bump `options` to v0.52.0.
