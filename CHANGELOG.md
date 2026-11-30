# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.0.19] - 2026-11-30

### Added

- Comprehensive test suite covering every exported function and both `Some`/`None` classes, with 100% statement, branch, function and line coverage, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Changed

- Upgraded the `uuid` dependency from `^9.0.0` to `^11.1.1`. `@types/uuid` is no longer needed because uuid 11 ships its own types. From [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Upgraded `jest-junit` from `^16` to `^17` and refreshed the development toolchain, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- The deployment workflow now runs on Node.js 24 and uses the latest major versions of its GitHub Actions, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Releases are now staged on npm through trusted publishing (OIDC) and need maintainer approval with 2FA before they become public. No npm token is stored. From [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Fixed

- The `isEmpty()` documentation described the opposite of its behaviour. It returns `true` for `None` and `false` for `Some`. From [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Typos in the `Option` interface documentation, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Existing tests that were misnamed, or that checked `isDefined()` while claiming to check `isEmpty()`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- The `test` script path that npm corrected and warned about when publishing, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Security

- Resolved [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq) in `uuid` (missing buffer bounds check in v3/v5/v6). This library only uses `v4()`, so it was not affected, but packages that depend on it no longer inherit the alert. From [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Resolved development-only advisories in the build and test toolchain, including [GHSA-67hx-6x53-jw92](https://github.com/advisories/GHSA-67hx-6x53-jw92) in `@babel/traverse`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.1] - 2022-10-02

### Added

- JavaScript Option package from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Project README.md from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Project CHANGELOG.md conforming to the Keep a Changelog standard from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- GitHub Actions Continuous Deployment pipeline for releases to [npm](https://www.npmjs.com/) from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

[Unreleased]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.19...HEAD
[0.0.19]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.18...v0.0.19
[0.0.1]: https://github.com/honeycomb-cheesecake/javascript-optional/releases/tag/v0.0.1
