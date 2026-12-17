# Version changelog


## Release v0.1.1 (2026-12-17)

## Release v0.1.0 (2026-12-16)

### New Features and Improvements
* Releases v0.0.6 and later make each message that can be written as JSON also a value with `toJson` and `fromJson` functions: `<Message>.toJson(message)` writes the message as the JSON that the API uses for it, with the fields that a request sends in its URL path or query as regular fields, and `<Message>.fromJson(json)` reads it back. In those releases the client, like `fromJson`, also reads a JSON `null` field in a response as unset, and a number of more than 15 characters, such as `0.30000000000000004`, as its value, instead of throwing.

### Breaking Changes
* Throw a `ClientOptionsError` when a client is created with `host`, `accountId`, or `workspaceId` set to `''`. Before, an empty `workspaceId` sent no `X-Databricks-Workspace-Id`, an empty `accountId` was kept, and an empty `host` failed the first call. An empty environment variable, such as `DATABRICKS_WORKSPACE_ID=`, is still unset.

### Bug Fixes
* Releases v0.0.6 and later give every call one deadline. The client's `timeout` bounds the whole call, including its retries and rate limiter waits, instead of each request, and a call's own `timeout` overrides it, also when it is longer. A call that sets neither ends after 5 minutes. A `timeout` of 0 turns the deadline off.
* Send an unset request body field as JSON `null`, as the Go SDK does, so the server checks it, instead of failing before sending. Release v0.0.6 already shipped this change, but its changelog left it out.
* Releases v0.0.6 and later read the field mask `*`, which names every field of a message, in a response instead of throwing.
* Releases v0.0.6 and later throw on a request or a response with a fraction, such as `1.5`, in a 32-bit integer field, instead of sending or reading the number.
* Throw a `RangeError` before sending a timestamp before 0001-01-01 or after 9999-12-31, which the API can't read, as the Go SDK does. This covers a timestamp in a request body and in `toJson`. For example, `toJson` of a message whose timestamp is `Temporal.Instant.from('+010000-01-01T00:00:00Z')` now throws instead of writing `+010000-01-01T00:00:00Z`.

### API Changes
* Change `@databricks/sdk-genieagents/v1` package from PRIVATE_PREVIEW to GA stability.

## Release v0.0.7 (2026-12-07)

### Bug Fixes
* Releases v0.0.6 and later percent-encode path parameters, so a `?`, `#`, `%`, `\`, tab, line feed, or trailing space in a value reaches the server instead of changing the request URL.

## Release v0.0.6 (2026-12-03)

### Internal Changes
* Bump `auth` to v0.56.1.
* Bump `core` to v0.53.0.
* Bump `options` to v0.53.0.

## Release v0.0.5 (2026-11-24)

## Release v0.0.4 (2026-11-23)

### Internal Changes
* Bump `options` to v0.52.1.

## Release v0.0.3 (2026-11-19)

## Release v0.0.2 (2026-11-09)

## Release v0.0.1 (2026-11-02)

### Internal Changes
* Bump `auth` to v0.56.0.
* Bump `core` to v0.52.0.
* Bump `options` to v0.52.0.
