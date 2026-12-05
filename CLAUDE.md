@AGENTS.md

## Claude-specific notes


- **Wide searches** (`src/legacy/`, `src/services/`): use `Explore` subagent — faster and doesn't pollute main context

- **Adding a new page**: run `npm run gen:page <Name>` then edit the generated file — route is auto-registered in `App.tsx`

- **Adding CRUD**: run `npm run gen:crud <name>` — generates service, types, and 3 components in one command

- **Adding a hook**: run `npm run gen:hook <Name>` — creates `src/hooks/use<Name>.ts`

- **Compiler questions**: read `docs/decisions/002-react-compiler.md` before touching `vite.config.ts`

- **API questions**: read `docs/decisions/004-fake-api.md` before modifying `src/services/`