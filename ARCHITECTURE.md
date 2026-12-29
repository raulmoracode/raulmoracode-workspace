# Architecture

## Overview

`raulmoracode-workspace` is a single-page React 19 application built with Vite. It renders a full-viewport animated grid canvas with a skewed two-line title, fixed grid-cell icon links with tooltips, and a copy-link button. There is no backend, API, router or server-side state; the entire page is client-rendered and locked to the viewport so the grid fills the screen without scrolling.

## Runtime composition

```text
src/main.tsx -> src/App.tsx
  App
  ├── AnimatedGridPatternDemo
  │   └── AnimatedGridPattern
  ├── CopyLinkButton
  ├── LibraryIconCell (Create, Icon, Light, Plugin)
  └── WorkspaceTitle
```

### Composition and layout

- `src/App.tsx` reads the viewport size through `useViewportSize`, computes fixed icon cells with `getLibraryIconCells`, computes the copy-link cell with `getCopyLinkCell` and `getGridCellPagePosition`, and composes the layers inside a `h-dvh w-full overflow-hidden` `<main>`.
- `src/components/animated-grid-pattern-demo.tsx` wraps the grid in a full-height container, passes the fixed icon cells and `LIBRARY_ICON_CELL_RADIUS`, and applies the shared `skew-y-12` transform to a 200%-height SVG layer.
- `src/components/ui/animated-grid-pattern.tsx` is the adapted Magic UI SVG grid. It supports pointer hover highlighting with fade-out, respects `prefers-reduced-motion`, and accepts opt-in `focusCells`/`focusRadius` so random animated squares cluster around the icon cells without landing on them.
- `src/components/workspace-title.tsx` is a pure presentational `<h1>` with two block spans (`raulmoracode` and `workspace`), the grid's `skew-y-12` transform, the `--clr-main` token and a responsive `clamp()` font size.
- `src/components/library-icon-cell.tsx` renders the skewed icon layer. The four 39×39 cells link to the Create, Icon, Light and Plugin repositories, open in a new tab, and are labelled by always-visible upright tooltips via `aria-labelledby`. Each tooltip uses a CSS arrow whose tip sits at the midpoint of the chosen cell face.
- `src/components/copy-link-button.tsx` renders a 39×39 white, rounded, skewed button with the `Link` icon, centred on the copy-link grid cell. Clicking it copies `window.location.href` to the clipboard and shows short status feedback (`Link copied` or `Unable to copy link`).

### Geometry and styling

- `src/lib/library-icon-cell.ts` owns deterministic viewport-aware geometry. It mirrors the grid layer transform (`top: -30%`, `height: 200%`, `skew-y-12`, 40 px cells) to place the four icon cells in fixed spread positions, clamp them inside the viewport, and compute the copy-link cell beside the final `e` of `workspace`.
- `src/hooks/use-viewport-size.ts` is a minimal `useState`/`resize` hook used only to recompute the fixed cell positions when the viewport changes.
- `src/index.css` is the Tailwind CSS v4 entry. It defines the light and `.dark` CSS variable tokens (`--background`, `--clr-main`, `--clr-border-card`, `--clr-bg-badge`, etc.) and locks `html`, `body` and `#root` to `height: 100%` with `overflow: hidden`.
- `index.html` sets `<html lang="en" class="dark">` and the document title `Workspace`, so the page uses the dark tokens.
- `src/lib/utils.ts` provides `cn` via `clsx` and `tailwind-merge`; `src/hooks/use-mobile.ts` is a small shared media-query hook available to UI components.

## Key decisions and trade-offs

- **Deterministic fixed cells instead of random placement.** Icon cells are stable across reloads (F5) and require no state store or reroll hook; geometry lives in `src/lib/library-icon-cell.ts`. The trade-off is that grid constants, cell size, title `clamp()` values and skew must stay in sync with that module.
- **CSS-only tooltips.** Tooltips stay upright inside the skewed cells with `-skew-y-12` and are positioned above the top-row cells and below the bottom-row cells with static CSS. This removes the previous DOM-measurement, candidate-search and store complexity, at the cost of relying on the fixed cell layout for placement.
- **Viewport-locked page.** The `h-dvh`/`overflow-hidden` root and base CSS keep the 200%-height skewed layers clipped to one screen; offline scroll is not supported by design.
- **Dark theme via existing tokens.** `index.html` statically applies `.dark`; the light token set remains defined in `src/index.css` but there is no theme toggle yet.
- **Clipboard-only copy-link button.** The previous Web Share API path was intentionally removed in favour of a predictable `navigator.clipboard.writeText` call with visible status feedback.

## Testing and CI

- Unit/component tests live in `src/test/` and run with Vitest + Testing Library in jsdom (`vitest.config.ts`): deterministic cell geometry, icon links/tooltips, copy-link behavior, grid focus/hover/reduced-motion and title rendering.
- End-to-end tests live in `e2e/smoke.e2e.ts` and run in Chromium via Playwright. `playwright.config.ts` starts Vite directly (`./node_modules/.bin/vite --port 5173`) and asserts layout bounds, dark theme, title/copy-button transforms, tooltip contrast/centering, no-scroll behavior and reload stability.
- `.github/workflows/ci.yml` runs `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm typecheck`, `pnpm test`, `pnpm build`, Playwright browser install and `pnpm e2e`.
