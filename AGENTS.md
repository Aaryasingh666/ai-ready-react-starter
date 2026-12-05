# AGENTS.md

## Project
React 19 + Vite 8 + TS 6 + React Router 8 + React Compiler.
Zero styling by design — user brings Tailwind/Bootstrap/CSS Modules.
no state lib, no DB, no auth — user brings their own (this is intentional, do not "improve" it).

## Commands
- `npm run dev` — dev server
- `npm run build` — tsc -b && vite build
- `npm run typecheck` — tsc -b --noEmit (CI)
- `npm run lint` / `npm run format:check`
- `npm run gen:page <Name>` — scaffold a page (Plop)
- `npm run gen:component <Name>` — scaffold a component (Plop)
- `npm run gen:service <Name>` — scaffold a service (Plop)
- `npm run gen:hook <Name>` — scaffold a custom hook (Plop)
- `npm run gen:crud <name>` — scaffold full CRUD (List + CreateForm + EditForm + service + types)
- `npm run format` / `npm run format:check` — Prettier
- `npm run preview` — serve `dist/` locally

## Conventions
- Imports: `@/components`, `@/pages` — never relative beyond 1 level
- New page: `src/pages/`, register route in `src/App.tsx`
- Errors: wrap risky subtrees in `<ErrorBoundary>`, no page-level try/catch for render errors
- API: go through `src/services/api.ts`, never raw `fetch()` in components
- **API pattern**: follow `src/services/users.ts` for new resources
- **Base URL**: `import.meta.env.VITE_API_URL` (falls back to JSONPlaceholder demo — see `docs/decisions/004-fake-api.md`)
- React Compiler is active — don't add `useMemo`/`useCallback` manually


## Boundaries — ask before changing
- Styling: DO NOT add a styling library (Tailwind, Bootstrap, shadcn, MUI, styled-components, or any CSS framework) unless user explicitly asks
- **ErrorBoundary**: Never edit `src/components/common/ErrorBoundary.tsx` without approval
- **Env files**: never edit `.env*` — read `.env.example` for variable names
- Don't modify `vite.config.ts` compiler wiring without approval
- **State**: no Zustand, Redux, Jotai, TanStack Query unless user explicitly asks
- **Compiler wiring**: `vite.config.ts` babel/plugin order — see `docs/decisions/002-react-compiler.md`
- **Demo API**: `src/services/users.ts` is a working example, NOT production code — don't extend it
- **Demo CRUD**: `npm run gen:crud <name>` creates a working example — user replaces fields per resource

## References
- Architecture: @docs/architecture.md
- Conventions: @docs/conventions.md
- Decisions: `@docs/decisions/` (001-zero-styling, 002-react-compiler, 003-agents, 004-fake-api, 005-plop)