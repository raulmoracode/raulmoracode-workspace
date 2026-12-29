# Changelog

All notable changes to this project are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Full-viewport Magic UI animated grid pattern with pointer-highlighted cells and randomized fading squares focused around icon cells.
- Centered two-line `raulmoracode` / `workspace` title with grid skew and responsive `clamp()` sizing.
- Fixed grid-cell links for Create, Icon, Light, and Plugin repositories with always-visible upright tooltips.
- White, rounded, skewed copy-link button using the `Link` icon; copies the current page URL to the clipboard with status feedback.
- Dark theme tokens from `src/index.css` applied via the `dark` class on `<html>`.
- Viewport-locked layout so the grid fills the screen without vertical scrolling.
- Browser tab title set to `Workspace`.
- Root project documentation (`README.md`, `ARCHITECTURE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`).

### Changed

- Simplified icon and tooltip layout to deterministic fixed grid cells and CSS-only tooltips, removing Zustand and dynamic tooltip placement code.
- Replaced the Web Share API share button with a clipboard-only copy-link action.

### Fixed

- Playwright web server runs Vite directly so the E2E process exits reliably.

## [0.1.0]

### Added

- Initial React + Vite + TypeScript workspace scaffold with Tailwind CSS, Biome, Vitest, Playwright, Husky, and Commitlint.
- Initial `@raulmoracode/icons` integration and Magic UI animated grid pattern setup.
