# Conventions

## Imports
- Use `@/components`, `@/pages`, `@/services` — never relative imports beyond 1 level
- Import order: external → internal → types → styles (Prettier doesn't enforce order, but be consistent)

## Components
- One component per file, named export + default export at bottom
- Files: `PascalCase.tsx`; folders: `camelCase/`
- `layout/` for structural, `common/` for reusable primitives

## Component boundaries
- `common/` — no business logic, props-driven, dependency-free
- `layout/` — structural, imports from common only
- feature folders (e.g. `user/`) — domain logic, imports from common + layout

## Pages
- One page per route, placed in `src/pages/`
- Register the route in `src/App.tsx` (not inside page files)
- Scaffold with `npm run gen:page <Name>` — creates the page AND registers the route
- Scaffold a component: `npm run gen:component <Name>`
- Scaffold a service: `npm run gen:service <name>` — creates `src/services/<name>.ts` + `src/types/<name>.ts`

## Scaffolding (Plop)

- `npm run gen:page <Name>` — page + auto-route in `App.tsx`
- `npm run gen:component` — component in `src/components/<folder>/` (interactive folder prompt)
- `npm run gen:service <name>` — `src/services/<name>.ts` + `src/types/<name>.ts`
- `npm run gen:hook <Name>` — `src/hooks/use<Name>.ts`
- `npm run gen:crud <name>` — 5 files: types + service + `List`, `CreateForm`, `EditForm` components

### Caveats
- Running `gen:page <Name>` twice adds the `<Route>` line twice — delete existing route from `App.tsx` before regenerating
- Kebab-case routes by default — manually edit `App.tsx` for root (`/`) or custom paths
- `gen:crud` uses generic `name` + `description` fields — replace them in `src/types/<name>.ts` after generation

## API calls
- **Never call `fetch()` directly in a component**
- Go through `src/services/` — `api.ts` is the base wrapper
- Follow the pattern in `src/services/users.ts` for new resources:
  - Export typed functions: `getUsers`, `getUser`, `createUser`, `updateUser`, `deleteUser`
  - Accept `signal?: AbortSignal` for GETs
  - Return `Promise<T>` — let errors throw
- Handle loading/error states in the **page or component**, not the service
- Show user-facing errors with `react-hot-toast`: `toast.error(err.message)`

## Error handling
- Wrap risky subtrees in `<ErrorBoundary>`, not every component
- No page-level `try/catch` for render errors — ErrorBoundary handles it
- Service-level errors  throw; consumer decides how to display (e.g. `ApiError`)

## React Compiler
- React Compiler is active — **do not add `useMemo` / `useCallback` manually**
- Only add manual memoization if you have profiler evidence AND a comment explaining why

## Styling
- No styling library is included by design
- If adding one, create `docs/decisions/00X-styling.md` first

## Demo code (users, posts, etc.)
- `src/services/users.ts` + `src/components/user/` are **examples**, not production
- They exist to demonstrate API + loading + error + toast patterns
- Copy the pattern, don't extend the demo for new resources