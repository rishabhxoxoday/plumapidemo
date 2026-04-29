# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — production build
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint over the project

There is no test runner configured in this repo.

## Architecture

This is a Vite + React 19 single-page app that demos Xoxoday's Gift Card REST API. There is no real backend — every API call is intercepted and answered by an in-process mock router so the UI shows exact request/response payloads.

### Request flow

1. UI screens call `useMockApi()` (`src/hooks/useMockApi.js`), which exposes `call(queryName, variables)` and `callAuth(queryName, body)`.
2. `call` wraps the variables in the Xoxoday GraphQL-style envelope (`{ query: 'plumProAPI.mutation.<queryName>', tag: 'plumProAPI', variables: { data } }`) before dispatching.
3. Both go through `logCall` in [src/context/ApiLogContext.jsx](src/context/ApiLogContext.jsx), which records the call, applies a per-query artificial latency, invokes the matching handler from `mockRouter`, and pushes the completed call into `history` (capped at 20 entries) for the inspector panel to render.
4. `mockRouter` ([src/mock/index.js](src/mock/index.js)) maps query names → handler functions in `src/mock/handlers/*`, which in turn pull canned values from `src/mock/data/*`.

### UI shell

[src/App.jsx](src/App.jsx) owns the entire navigation state (a manual `screen` + `stack` history, no router) and the B2C ↔ Loyalty `mode` toggle. The layout is a phone mockup on the left (`PhoneMockup` wraps the active screen from `src/components/screens/`) and the live `ApiInspector` on the right; on mobile the inspector becomes a floating overlay (`MobileApiBtn`). Everything is wrapped in `ApiLogProvider` so any screen can trigger a call and have it appear in the inspector.

### Adding a new product category

`src/categories/` is set up to host per-category configs (currently just `giftcard/config.js`). The convention — documented in [src/categories/README.md](src/categories/README.md) — is: add `src/categories/<name>/config.js`, add handlers in `src/mock/handlers/<name>.js`, add fixtures in `src/mock/data/<name>.js`, and register the new query names in `mockRouter`. Reuse existing store/loyalty screens with a different `categoryType` where possible.

### When the upstream API docs change

Update request/response shapes in `src/mock/handlers/`, values in `src/mock/data/`, and add or rename entries in `mockRouter` if query names change — the rest of the app keys off those names.

## Conventions

- Plain `.jsx` with React 19; styling is mostly inline styles plus Tailwind v4 (`@tailwindcss/vite`) for the few utility classes (`hidden-mobile`, `mobile-only`, `phone-scale-wrapper`) defined in `src/index.css`.
- ESLint flag: `no-unused-vars` ignores identifiers starting with an uppercase letter or underscore (`varsIgnorePattern: '^[A-Z_]'`) — keep that in mind when naming intentionally unused imports/vars.
