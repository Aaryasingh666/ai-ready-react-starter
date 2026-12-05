# ADR 005: Plop for code scaffolding

## Status
Accepted

## Context
Hand-writing boilerplate for pages, components, and services is repetitive. More
importantly, AI agents benefit from a convention-enforcing generator: instead of
inventing file structure, an agent runs `npm run gen:page About` and gets the
correct file + route registration.

## Decision
Use [Plop.js](https://plopjs.com) — industry-standard micro-generator — for 5
generators:

| Generator | Command | Creates |
|---|---|---|
| Page | `npm run gen:page <Name>` | `src/pages/<Name>.tsx` + route in `App.tsx` |
| Component | `npm run gen:component` | `src/components/<folder>/<Name>.tsx` (folder prompt) |
| Service | `npm run gen:service <name>` | `src/services/<name>.ts` + `src/types/<name>.ts` |
| Hook | `npm run gen:hook <Name>` | `src/hooks/use<Name>.ts` |
| CRUD | `npm run gen:crud <name>` | 5 files: types + service + `List`, `CreateForm`, `EditForm` |

Templates live in `generators/templates/`, config in `plopfile.js`.

## Why Plop (not custom scripts)
- Interactive prompts with validation
- Handlebars templates — easy to customize per project
- Multi-file generators (service + types in one go)
- Actively maintained, widely adopted in the React ecosystem

## Why auto-register the route for pages
- One command produces a **working page** — user doesn't forget to register the route
- Inserted before `</Routes>` in `App.tsx` — safe, deterministic
- If a project uses nested `<Routes>` or route objects, users can remove the
  `append` action from `plopfile.js` (documented, 1-line change)

## Consequences
- **AI agents should prefer `npm run gen:*`** over manual file creation
- Users can edit `generators/templates/*.hbs` to match their preferences
- Not opinionated about folder structure beyond defaults — easy to fork
- If users rename folders, they update `plopfile.js` paths (documented)

## Customization
- **Edit a template**: change `generators/templates/<name>.hbs`
- **Add a generator**: add a `plop.setGenerator(...)` block in `plopfile.js`
- **Change output path**: edit `actions[].path` for that generator
- **Disable route auto-registration**: remove the 2nd action from the `page` generator

## References
- https://plopjs.com
- Pattern reference: `src/services/users.ts`