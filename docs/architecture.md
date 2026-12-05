# Architecture

## Folder layout

- `src/components/layout/` — Navigation, Footer, Layout (structural, one-per-app)
- `src/components/common/` — Reusable, dependency-free primitives (ErrorBoundary, Spinner, EmptyState)
- `src/components/user/` — **Demo CRUD UI** (UserList, UserCreateForm, UserEditForm) — copy patterns, replace for real resources
- `src/components/<resource>/` — Generated CRUD components (via `npm run gen:crud <name>`): `List`, `CreateForm`, `EditForm`
- `src/pages/` — Route-level components, one per route
- `src/hooks/` — Custom React hooks, one hook per file
- `src/context/` — React Context providers, one Context providers per file
- `src/services/` — API layer (api.ts is the base fetch wrapper, `users.ts` example CRUD)
- `src/utils/` — Pure utility functions (no React imports)
- `src/types/` — Shared TypeScript types
- `src/constants/` — App-wide constants

## Data flow

main.tsx
└── StrictMode
    └── BrowserRouter
        └── App
            └── ErrorBoundary ← fallback UI on any crash below
                └── Routes → Pages → Components

## Why aliases?

`@/` resolves to `src/`. Deep relative imports (`../../../services`) become unreadable
and break on file moves. Configured in both `vite.config.ts` (resolve.alias) and
`tsconfig.app.json` (paths) — **both must stay in sync**.

## Why ErrorBoundary at App level?

Wraps `<Routes>` so a crash in any page shows a fallback instead of a white screen.
The boundary sits **inside** `BrowserRouter` so the fallback can still use `<Link>`.

**Exception**: wrap *additional* `<ErrorBoundary>` around risky subtrees (e.g. forms
that call APIs) if you want local recovery without losing the whole page.

## Why no styling / state / DB / auth by default?

Positioning: **Unopinionated Developer Starter Foundation**. We make 4 decisions
(Router, ErrorBoundary, API pattern, AI conventions) and zero decisions on rest all of things.
