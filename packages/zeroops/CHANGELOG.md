# Version changelog

## Release v0.3.0 (2026-12-22)

### API Changes
* Change `@databricks/sdk-zeroops/v1` package from PRIVATE_PREVIEW to PUBLIC_BETA stability.

## Release v0.2.0 (2026-12-21)

### API Changes
* Make `runAs` field optional for `v1.ZeroOpsAgent`.

## Release v0.1.0 (2026-12-16)

### Bug Fixes
* Throw a `RangeError` before sending a timestamp before 0001-01-01 or after 9999-12-31, which the API can't read, as the Go SDK does. This covers a timestamp in a request body and in `toJson`. For example, `toJson` of a message whose timestamp is `Temporal.Instant.from('+010000-01-01T00:00:00Z')` now throws instead of writing `+010000-01-01T00:00:00Z`.

### API Changes
* Add `@databricks/sdk-zeroops` package.
* Add `@databricks/sdk-zeroops/v1` package.
* Add `createZeroOpsAgent`, `deleteZeroOpsAgent`, `getZeroOpsAgent`, `getZeroOpsAgentNotificationSubscription`, `listZeroOpsAgents`, `updateZeroOpsAgent` and `updateZeroOpsAgentNotificationSubscription` methods for `v1.ZeroOpsClient`.
