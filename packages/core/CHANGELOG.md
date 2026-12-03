# Version changelog

## Release v0.53.0 (2026-12-03)

### New Features and Improvements
* `FieldMask` now accepts the path `*`, which replaces the whole message and subsumes every other path, so a generated field mask factory such as `appFieldMask('description', '*')` of `@databricks/sdk-apps` builds the mask `*` instead of throwing. A path that names no field, also beside `*`, still throws.

### Bug Fixes
* Keep a response body that has not been read yet, such as a download's `contents`, from being cancelled when Node.js garbage collects its fetch `Response`. Before this fix, reading such a body after a pause could end early with no error.
* `execute` now ends the wait for the rate limiter when the call's signal aborts, at its deadline or when the caller cancels it, also when the limiter's `wait` ignores the signal. It then rejects with the signal's reason and sends no attempt. Before, a limiter that ignored the signal held the call past its deadline, and forever when its wait never ended.
* A call or a long-running operation's `wait` with a negative `timeout` now rejects at once with a `TimeoutError`, because its deadline has already passed. Before, a negative timeout turned the deadline off, so such a call ran without a deadline and such a wait polled until the operation finished. A call whose signal has already aborted, at its deadline or by the caller, now starts no attempt, so it sends no request and no token request.
* `execute` now rejects at once with the error of the last attempt, and sends no other attempt, when the retrier asks for a wait that is equal to or longer than the time left before the deadline of the `timeout` option. Before, it waited until the deadline and rejected with a `TimeoutError`. For example, a call with a 100 ms timeout whose first attempt fails with HTTP 503, and whose retrier asks for 1 minute, now rejects with that HTTP 503 error right away. A shorter wait still waits and retries.

## Release v0.52.0 (2026-11-02)

### Breaking Changes
* Require Node.js 22.23.4, 24.22.1, 26.12.1 or a later release in the same line. Installing on any other Node.js release fails when the package manager enforces `engines` (Yarn 1, or npm and pnpm with `engine-strict`); otherwise it prints a warning. These releases fix a vulnerability in the Brotli decoder that Node.js bundles.

## Release v0.51.2 (2026-10-15)

## Release v0.51.1 (2026-10-12)

## Release v0.51.0 (2026-09-08)


## Release v0.50.0 (2026-09-07)

### New Features and Improvements

- Added `groupId` profile resolution from `DATABRICKS_GROUP_ID` and profile
  `group_id`.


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

### New Features and Improvements

- Added a `meta-harness` user-agent dimension that reports the omnigent meta-harness (detected via the `OMNIGENT` environment variable) independently of agent detection.


## Release v0.5.0 (2026-06-18)


## Release v0.4.0 (2026-06-17)


## Release v0.3.0 (2026-06-16)


## Release v0.2.0 (2026-06-11)


## Release v0.1.0-dev.7 (2026-06-09)


## Release v0.1.0-dev.6 (2026-06-08)


## Release v0.1.0-dev.5 (2026-06-02)


## Release v0.1.0-dev.4 (2026-06-01)


## Release v0.1.0-dev.3 (2026-05-29)


## Release v0.1.0-dev.2 (2026-05-28)


## Release v0.1.0-dev.1 (2026-05-18)


