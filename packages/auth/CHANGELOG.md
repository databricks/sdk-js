# Version changelog

## Release v0.56.1 (2026-12-03)

### Internal Changes
* Bump `core` to v0.53.0.

## Release v0.56.0 (2026-11-02)

### Breaking Changes
* Require Node.js 22.23.4, 24.22.1, 26.12.1 or a later release in the same line. Installing on any other Node.js release fails when the package manager enforces `engines` (Yarn 1, or npm and pnpm with `engine-strict`); otherwise it prints a warning. These releases fix a vulnerability in the Brotli decoder that Node.js bundles.

### Bug Fixes
* OAuth M2M token-endpoint discovery now adds `https://` to a host without a scheme, so `defaultCredentials()` and `newM2mCredentials()` work when `DATABRICKS_HOST` is set like `x.cloud.databricks.com`.
* Fix Databricks CLI authentication rejecting small wrappers around the CLI (e.g. launcher scripts or version manager shims) as the legacy Python CLI. The CLI is no longer checked for its size, and the `LEGACY_CLI_DETECTED` error code is removed.

### Internal Changes
* Bump `core` to v0.52.0.

## Release v0.55.0 (2026-10-26)

### New Features and Improvements
* `defaultCredentials()` now caches OAuth M2M and Databricks CLI tokens and refreshes them asynchronously before they expire. It also resolves its strategy once, including for concurrent first calls.

## Release v0.54.0 (2026-10-20)

### New Features and Improvements
* Add `newCachedTokenProvider`, which caches the tokens of a `TokenProvider` and refreshes them asynchronously before they expire.

## Release v0.53.0 (2026-10-15)

### New Features and Improvements
* Add an Azure DevOps Pipelines OIDC ID token provider for explicit token exchange.
* Add a GitHub Actions OIDC ID token provider for explicit Databricks token exchange.

### Internal Changes
* Bump `core` to v0.51.2.

## Release v0.52.0 (2026-10-12)

### New Features and Improvements
* Add explicit Azure CLI authentication with an optional tenant ID.

### Internal Changes
* Bump `core` to v0.51.1.

## Release v0.51.0 (2026-09-08)


## Release v0.50.0 (2026-09-07)

### New Features and Improvements

- Added group role assumption for OAuth M2M and OIDC token exchange, including
  default credential configuration through `DATABRICKS_GROUP_ID` and profile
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


## Release v0.5.0 (2026-06-18)


## Release v0.4.0 (2026-06-17)


## Release v0.3.0 (2026-06-16)


## Release v0.2.0 (2026-06-11)


## Release v0.1.0-dev.6 (2026-06-09)


## Release v0.1.0-dev.5 (2026-06-08)


## Release v0.1.0-dev.4 (2026-06-02)


## Release v0.1.0-dev.3 (2026-06-01)


## Release v0.1.0-dev.2 (2026-05-29)


## Release v0.1.0-dev.1 (2026-05-28)


