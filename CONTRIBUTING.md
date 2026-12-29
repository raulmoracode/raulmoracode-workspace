# Contributing

Thanks for helping improve `raulmoracode-workspace`.

## Requirements

- Node.js 24+
- pnpm (the repository uses `pnpm-lock.yaml`; CI installs with `--frozen-lockfile`)
- Chromium for Playwright: `pnpm exec playwright install chromium`

## Development setup

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts Vite and prints the local URL (default `http://localhost:5173`). The home page is a static frontend, so no API keys or environment variables are required to view it. Do not commit real `.env` files; `.env.example` documents the expected Vite `VITE_*` variable pattern.

## Checks

Run the full suite before opening or updating a pull request:

```bash
pnpm check
pnpm typecheck
pnpm exec vitest run
pnpm build
pnpm e2e
```

`pnpm check` runs Biome checks, `pnpm test` runs Vitest in watch mode, and `pnpm e2e` runs the Playwright smoke suite in Chromium. The same core checks run in `.github/workflows/ci.yml`.

## Making changes

- Open or reuse an issue for the change, then create a focused branch from an up-to-date `main` named `<type>/<issue>-<short-slug>` (for example `feat/19-copy-link-button` or `docs/23-root-documentation`).
- Keep one logical change per branch/PR; avoid mixing unrelated refactors, formatting sweeps or dependency updates.
- Write commit messages in Conventional Commits format (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, etc.). Commitlint runs on commit messages, and Husky runs `pnpm check` and `pnpm test` on pre-commit.
- Add or update Vitest tests in `src/test/` for behavior changes and Playwright coverage in `e2e/smoke.e2e.ts` for visible layout/flow changes.
- Follow the styling and geometry rules in `AGENTS.md` and `ARCHITECTURE.md`: use the CSS variables from `src/index.css`, preserve the fixed-cell/skew geometry, keep tooltips visible and clear of the title/cells/copy-link button, and preserve the no-scroll viewport lock.
- Never commit secrets, tokens or `.env` files.

## Pull requests

A pull request should describe:

- **Summary:** what changed and why, with `Closes #N` for the issue it resolves.
- **Testing:** the exact commands run and their results; note any check that could not be run.
- **Risk/impact:** remaining limitations or follow-up work, and whether any dependency, config or geometry constant changed.

Use the repository's existing labels (`type:*` matching the title prefix, `area:*` for the affected surface, plus a risk label when appropriate). Keep PRs small and reviewable; link related PRs or stacked work explicitly.

By participating, you agree to follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report security vulnerabilities privately as described in [SECURITY.md](SECURITY.md).
