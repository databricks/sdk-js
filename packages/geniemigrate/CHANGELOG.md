# Version changelog

## Release v0.1.0 (2026-12-02)

### Bug Fixes
* Give every call one deadline. The client's `timeout` now bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither now ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* A call now ends at its deadline, or when the caller cancels it, also while it waits for its credentials, and then rejects with the reason of its signal without sending a request. Before, a credentials fetch that never finished, such as one from a token endpoint that never answers, held the call past its deadline for as long as the fetch took.
* A request or a response with a fraction, such as `1.5`, in a 32-bit integer field now throws, instead of sending or reading the number. A response with a 64-bit integer that is not exact now throws, instead of reading a different value: a number that JSON rounds, such as `9007199254740993.0`, or a string of other than digits, such as `"12.5"`.
* `wait` on a long-running operation or a waiter now throws its `TimeoutError` at once when the wait before the next poll would reach the `timeout`, instead of waiting until the timeout to throw it.

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.52.1.
* Bump `options` to v0.53.0.
