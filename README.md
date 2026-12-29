# raulmoracode-workspace

[github.com/raulmoracode/raulmoracode-workspace](https://github.com/raulmoracode/raulmoracode-workspace)

Built with React + Vite, TypeScript, Tailwind CSS, Motion, `@raulmoracode/icons`, Biome, Vitest, Playwright, and Husky + Commitlint.

## About

Single-page personal workspace home page. A full-viewport animated SVG grid sits behind the centered, skewed `raulmoracode` / `workspace` title. Fixed grid-cell links expose the Create, Icon, Light and Plugin repositories with always-visible tooltips, and a white rounded button with the `Link` icon copies the page URL to the clipboard. The page uses the dark theme tokens from `src/index.css`, is locked to the viewport (no scrolling), and shows `Workspace` in the browser tab.

## Requirements

- Node.js 24+
- pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

If the Playwright browser is not installed locally, run `pnpm exec playwright install chromium`.

## Scripts

| Script           | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the development server         |
| `pnpm check`     | Run Biome checks                     |
| `pnpm format`    | Format files with Biome              |
| `pnpm lint`      | Lint files with Biome                |
| `pnpm typecheck` | Type-check the project               |
| `pnpm test`      | Run unit tests with Vitest           |
| `pnpm build`     | Build for production                 |
| `pnpm e2e`       | Run end-to-end tests with Playwright |

Run the full verification suite with:

```bash
pnpm check && pnpm typecheck && pnpm test && pnpm build && pnpm e2e
```

For non-watch unit test runs, use `pnpm exec vitest run`.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — runtime composition, geometry and key design decisions.
- [AGENTS.md](AGENTS.md) — instructions and conventions for AI coding agents.
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup, checks and pull request expectations.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards and enforcement.
- [SECURITY.md](SECURITY.md) — private vulnerability reporting.
- [CHANGELOG.md](CHANGELOG.md) — notable changes.
