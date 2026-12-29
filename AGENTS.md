# AGENTS.md

Instructions for AI coding agents working in this repository.

## Repository at a glance

- **Stack:** React 19, Vite 8, TypeScript 6, Tailwind CSS v4 (`@tailwindcss/vite`), Motion, `@raulmoracode/icons` 2.1.0; Biome, Vitest + Testing Library (jsdom), Playwright Chromium, Husky + Commitlint.
- **App type:** single-page static frontend; no backend, API, database or router. Entry is `src/main.tsx` → `src/App.tsx`; path alias `@/*` maps to `src/*`.
- **Home page:** full-viewport animated SVG grid, centred skewed `WorkspaceTitle`, fixed `LibraryIconCell` links (Create, Icon, Light, Plugin) with always-visible tooltips, and a white rounded `CopyLinkButton` with the `Link` icon that copies the page URL. Dark theme tokens come from `src/index.css`; the page is locked to the viewport with no scrolling; the browser tab title is `Workspace`.

## Commands

| Task                  | Command                |
| --------------------- | ---------------------- |
| Dev server            | `pnpm dev`             |
| Lint/format check     | `pnpm check`           |
| Auto-format           | `pnpm format`          |
| Lint only             | `pnpm lint`            |
| Type-check            | `pnpm typecheck`       |
| Unit tests (watch)    | `pnpm test`            |
| Unit tests (one-shot) | `pnpm exec vitest run` |
| Production build      | `pnpm build`           |
| E2E tests             | `pnpm e2e`             |

Install Playwright Chromium once with `pnpm exec playwright install chromium` if needed. Husky runs `pnpm check` and `pnpm test` on pre-commit and Commitlint on commit messages. CI runs `pnpm check`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm e2e`.

## Project map

- `src/App.tsx` — page composition and viewport-driven cell computation.
- `src/components/ui/animated-grid-pattern.tsx` — Magic UI SVG grid with hover highlight/fade and opt-in `focusCells`/`focusRadius`.
- `src/components/animated-grid-pattern-demo.tsx` — full-height skewed grid wrapper.
- `src/components/workspace-title.tsx` — two-line skewed `<h1>`.
- `src/components/library-icon-cell.tsx` — fixed icon cells, external links and CSS tooltips.
- `src/components/copy-link-button.tsx` — clipboard copy-link button and status feedback.
- `src/lib/library-icon-cell.ts` — deterministic grid geometry (cells, copy-link cell, transforms).
- `src/hooks/use-viewport-size.ts` — viewport resize state.
- `src/index.css` — Tailwind v4 entry, base viewport lock and light/dark tokens.
- `src/test/` — Vitest component/unit tests; `e2e/smoke.e2e.ts` — Playwright smoke tests.

See `ARCHITECTURE.md` for runtime flow, geometry and trade-offs.

## Conventions

- **Styling:** use Tailwind utilities and the existing CSS variables (`var(--clr-*)`, `var(--background)`) from `src/index.css`; do not hardcode theme colors or edit tokens unless the task requires it. Keep the dark theme as the page's default via `class="dark"` on `<html>`.
- **Geometry:** grid skew (`skew-y-12`), cell size (40 px with 39 px cells), layer offsets (`-30%` / `200%`) and title `clamp()` values are duplicated in `src/lib/library-icon-cell.ts`; update geometry and tests together if any of them changes.
- **Code style:** TypeScript with `@/` imports, double quotes, 2-space indentation and organized imports (Biome). Prefer small function components; avoid global state stores for layout state.
- **Tests:** add or update Vitest coverage in `src/test/` for behavior changes and Playwright assertions in `e2e/smoke.e2e.ts` for visible layout behavior. Keep tests deterministic (no wall-clock/random assumptions; cell placement is deterministic).
- **UI invariants to preserve:** no page scrolling, tooltips always visible/upright and clear of title/cells/copy button, fixed icon cells stable across reloads, external links open with `rel="noreferrer"`, and the browser tab title stays `Workspace` unless a task changes it.
- **Git:** follow Conventional Commits (Commitlint); keep branches/PRs focused, link the issue with `Closes #N`, and do not commit `.env` files or secrets. Preserve unrelated uncommitted user work; `.opencode/opencode.json` is OpenCode workspace configuration.

## Verification before reporting done

Run the checks that apply, and report exact outcomes:

```bash
pnpm check
pnpm typecheck
pnpm exec vitest run
pnpm build
pnpm e2e
```

If a check cannot run, say so explicitly rather than claiming it passed.
