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

## [0.0.18] - 2023-05-24

### Added

- JUnit test results (`jest-junit`), published as test reports in the deployment workflow, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Changed

- Updated development dependencies from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Clarified the `forEach()` documentation from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.17] - 2023-05-18

### Changed

- Updated development dependencies, including TypeScript 5, and restored `package-lock.json` from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.16] - 2023-05-18

### Added

- `getOrError(error)` on `Some` and `None`. It returns the value for `Some` and throws the given error for `None`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.15] - 2023-04-18

### Added

- `OptionEmptyArray`, `OptionEmptyMap` and `OptionEmptySet` helpers, which treat empty arrays, maps and sets as `None`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.14] - 2023-03-13

### Added

- MIT licence file from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.13] - 2022-10-11

### Fixed

- `map()` no longer throws when the function returns `null` or `undefined`; it now returns `None` ([#1](https://github.com/honeycomb-cheesecake/javascript-optional/issues/1)), from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Changed

- Packages are published to npm with public access from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Reorganised the tests by class from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Removed

- Committed `package-lock.json` (no longer tracked) from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.12] - 2022-10-05

### Added

- `GetOrElse(value, otherwiseValue)` helper, which replaces `OptionOrElse`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- `DoOtherwise(value, someFunc, noneFunc)` helper from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Deprecated

- `OptionOrElse`, as its name was unclear. Use `GetOrElse` instead. It will be removed in a future version, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.11] - 2022-10-04

### Fixed

- README mistake in the `getOrUndefined()` documentation from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.10] - 2022-10-04

### Added

- `OptionOrElse(value, otherwiseValue)` helper from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Changed

- Renamed the parameters of `getOrElse()` and `doOtherwise()` to `otherwiseValue`, `someFunc` and `noneFunc` for clarity. Calls are unaffected, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Improved documentation from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.9] - 2022-10-03

### Added

- Placeholder documentation for upcoming functions in the README from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.8] - 2022-10-03

### Added

- `id()` on `Some` and `None`, which returns a unique identifier (UUID v4) for each instance, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- `uuid` as a runtime dependency from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Documentation of all functions in the README from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.7] - 2022-10-02

### Added

- `forEach()` and `getOrNull()` on `Some` and `None`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Documentation comments on the `Option` interface from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

### Changed

- `Option()` and `OptionEmptyString()` accept `null` or `undefined` explicitly, and can be called with no argument, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- `Some` throws a single `Set value cannot be <value>.` error for both `null` and `undefined`, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.6] - 2022-10-02

### Fixed

- Corrections to the README from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.5] - 2022-10-02

### Added

- Project README.md from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- Project CHANGELOG.md conforming to the Keep a Changelog standard from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.4] - 2022-10-02

### Changed

- The GitHub Actions Continuous Deployment pipeline publishes releases to [npm](https://www.npmjs.com/) instead of GitHub Packages, from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

## [0.0.3] - 2022-10-02

No changes to the package; version bump only. This is the first version available on npm.

## [0.0.2] - 2022-10-02

No changes to the package; version bump only. Published to GitHub Packages.

## [0.0.1] - 2022-10-02

### Added

- JavaScript Option package with `Option`, `Some`, `None` and `OptionEmptyString`. `Some` and `None` provide `isEmpty()`, `isDefined()`, `timestamp()`, `map()`, `flatMap()`, `getOrElse()`, `getOrUndefined()` and `doOtherwise()`. From [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).
- GitHub Actions Continuous Deployment pipeline for tagged releases to GitHub Packages from [honeycomb-cheesecake](https://github.com/honeycomb-cheesecake).

[Unreleased]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.19...HEAD
[0.0.19]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.18...v0.0.19
[0.0.18]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.17...v0.0.18
[0.0.17]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.16...v0.0.17
[0.0.16]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.15...v0.0.16
[0.0.15]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.14...v0.0.15
[0.0.14]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.13...v0.0.14
[0.0.13]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.12...v0.0.13
[0.0.12]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.11...v0.0.12
[0.0.11]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.10...v0.0.11
[0.0.10]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.9...v0.0.10
[0.0.9]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.8...v0.0.9
[0.0.8]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.7...v0.0.8
[0.0.7]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.6...v0.0.7
[0.0.6]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.5...v0.0.6
[0.0.5]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.4...v0.0.5
[0.0.4]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.3...v0.0.4
[0.0.3]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/honeycomb-cheesecake/javascript-optional/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/honeycomb-cheesecake/javascript-optional/releases/tag/v0.0.1
