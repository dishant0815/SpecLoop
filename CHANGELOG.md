# Changelog

All notable changes to SpecLoop. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

## [Unreleased]

### Added

- 2026-12-02: Project foundation (prep 1 of 4).
  - Next.js 16 (App Router) + TypeScript + Tailwind app with a landing page: the problem, the review loop, the lifecycle story and the 13-feature v1.0 scope with each feature's status.
  - `lib/scope.ts`: the v1.0 scope as typed data, so the landing page shows only what has actually shipped. Five Vitest tests.
  - GitHub Actions CI: lint, typecheck, unit tests and build on every push to `main`.
  - README (problem, user, how it will work, scope in/out, decisions and trade-offs), ROADMAP (Now / Next / Later) and this changelog.
