# AI-Ready React Starter

> **No styling lock-in. AI-agent instructions. Plop scaffolding. Working CRUD. MIT.**
>
> An unopinionated React 19 starter kit that leaves **styling,state management, backend integration, and authentication** choices to developers — while providing AI coding-agent instructions, working CRUD examples, and convention-based scaffolding out of the box.

[![CI](https://github.com/Aaryasingh666/ai-ready-react-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/Aaryasingh666/ai-ready-react-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)]()
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)]()
[![Node](https://img.shields.io/badge/Node-22.13+-339933?logo=nodedotjs&logoColor=white)]()

⭐ **Star this repo if you find it useful — it helps others discover it.**

---

## A React Starter That Leaves the Choices to You

Starter kits vary in their approach. Some provide a minimal foundation, while others bundle styling frameworks, state management libraries, backend integrations, or predefined architectural conventions.

This kit keeps those technology choices open while providing the essential development foundation, AI-agent instructions, working CRUD examples, and convention-based scaffolding.

| Area |  Common in Opinionated Starters | This Kit |
|---|---|---|
| **Styling** | May include Tailwind or a UI component library | **Zero styling** — bring your own |
| **State Management** | May include Zustand, Redux, or another state library | **Bring your own** — choose what fits |
| **Backend** | Some starters include API, database, or ORM integrations | **Demo CRUD** (JSONPlaceholder) — switch the API in one line in `api.ts` |
| **AI Agent Support** | Agent-specific instructions may need to be added | **AGENTS.md + CLAUDE.md + docs/ + docs/decisions + docs/guides** included |
| **Scaffolding** | May rely on manual file creation, some provide generators | **5 Plop generators** |

**Positioning:** *An Unopinionated, AI-Ready React Starter Foundation.*
---

## Comparison

| Feature | This Kit | `create-vite` | `bulletproof-react` |
|---|---|---|---|
| React 19 + TS 6 + Vite 8 | ✅ | ✅ (latest) | Version-dependent |
| React Router 8 | ✅ | ❌ | ❌ |
| React Compiler (wired) | ✅ | Optional (dedicated template) | ❌ (not baseline) |
| Path aliases (`@/*`) | ✅ | ❌ | ✅ |
| ErrorBoundary wrapper | ✅ (app-level) | ❌ | ✅ (feature-level) |
| Runnable application examples | ✅ (self-contained CRUD demo) | ✅ (minimal React starter) | ✅ (3 sample implementations) |
| AI instructions (`AGENTS.md`) | ✅ | ❌ | ✅ |
| Plop generators | ✅ (5 generators) | ❌ | ✅ (component only) |
| Styling framework | None | None | Tailwind + Radix UI patterns |
| feature-based architecture | Not enforced | Not enforced | ✅ |
| CI + typecheck + Prettier | ✅ | ❌ | ✅ |
| Linting | ✅ ESLint | ✅ Oxlint | ✅ ESLint |
| Authentication patterns | ❌ (developer choice) | ❌ | ✅ (JWT + RBAC) |
| API layer architecture | Basic CRUD | ❌ | ✅ (fetcher + React Query) |
| State management setup | None (BYO) | None | TanStack Query + Zustand |
| Testing infrastructure | None (BYO) | BYO | Comprehensive (Vitest + Playwright + MSW) |

> **Honest note:** `bulletproof-react` is an excellent choice if you want feature-based structure and opinionated patterns. This kit uses a conventional, layer-oriented folder structure without enforcing feature-based architecture. Its conventions focus on AI-readiness and scaffolding.
> `bulletproof-react` is an opinionated React architecture guide with three runnable sample implementations, not a drop-in starter template or boilerplate.
>
> This kit, by contrast, is a ready-to-run React starter with working CRUD examples, AI-agent instructions, and convention-based scaffolding. Different purposes — both valid.


---

## Who is this for?

- Developers who want **AI-agent instructions** without Tailwind/shadcn lock-in
- Teams that want **zero styling decisions** but need working CRUD patterns
- Anyone starting a React project who doesn't want to **remove** pre-bundled libraries

**Not for you if** you want feature-based structure, auth, DB, or a design system pre-installed. Use `bulletproof-react`, `create-t3-app`, or `refine.dev` instead.

---


## Quick Start

**Prerequisites:** [Git](https://git-scm.com/install/) · Node.js **22.13+ (LTS)** or **24.x** · npm 10+

**Node version managers:**
- [NVM for macOS / Linux](https://github.com/nvm-sh/nvm#installing-and-updating)
- [NVM for Windows](https://docs.nvm-windows.com/)

### 1. Clone the repository

```bash
git clone https://github.com/Aaryasingh666/ai-ready-react-starter.git
cd ai-ready-react-starter
```

### 2. Select Node.js version

**macOS / Linux (NVM)**

```bash
nvm install  # Reads .nvmrc and installs the specified version
```

**Windows (NVM for Windows)**

```powershell
nvm install 22.13.0
nvm use 22.13.0
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Configure environment variables

**macOS / Linux (Bash / Zsh)**

```bash
cp .env.example .env
```

**Windows (PowerShell)**

```powershell
Copy-Item .env.example .env
```

### 5. Start development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.


**Windows users:** `nvm use` uses NVM for Windows — commands differ slightly from Unix nvm. See [nvm-windows](https://github.com/coreybutler/nvm-windows).

---
## What's included

- ✅ React 19 + Vite 8 + TypeScript 6 + React Router 8
- ✅ **React Compiler** wired (auto-memoization via `@rolldown/plugin-babel`)
- ✅ Path aliases (`@/*` → `src/*`)
- ✅ ErrorBoundary with dev-mode error detail + retry
- ✅ Working CRUD demo (JSONPlaceholder): list, create, edit, delete
- ✅ **`AGENTS.md` + `CLAUDE.md` + `docs/`** — architecture, conventions, ADRs
- ✅ **5 Plop generators** — `gen:page`, `gen:component`, `gen:service`, `gen:hook`, `gen:crud`
- ✅ Typecheck + ESLint + Prettier + EditorConfig
- ✅ **CI on Ubuntu/Windows/macOS** (Node 22.13)
- ✅ Zero styling framework, zero state lib, zero DB, zero auth

---

## Preview

Screenshots and a demo GIF will be added shortly after the initial release. 
For now, clone and run locally — see **Quick Start** above.

---

## Project Structure
```
ai-ready-react-starter/
├── src/
│   ├── components/
│   │   ├── layout/      Navigation, Footer, Layout
│   │   ├── common/      ErrorBoundary, Spinner, EmptyState
│   │   └── user/        Demo CRUD UI (UserList, CreateForm, EditForm, Tabs)
│   ├── pages/           Route-level pages (Home, About, Contact, Policy, NotFound)
│   ├── hooks/           Custom React hooks
│   ├── context/         React Context providers
│   ├── services/        api.ts (base fetch wrapper) + users.ts (demo CRUD)
│   ├── utils/           Pure utility functions
│   ├── types/           Shared TypeScript types
│   ├── constants/       App-wide constants
│   ├── App.tsx
│   ├── index.css        Minimal CSS reset
│   └── main.tsx
│
├── generators/
│   └── templates/       Handlebars templates for Plop
├── docs/
│   ├── architecture.md
│   ├── conventions.md
│   └── decisions/       ADRs (001-005)
│   └── guides/       security,development || developer choice
│
├── .github/workflows/   CI
├── AGENTS.md            AI agent instructions (30+ tools)
├── CLAUDE.md            Claude Code-specific notes (imports @AGENTS.md)
├── plopfile.js          5 generators
├── .editorconfig
├── .env.example
├── .gitattributes
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc.json
├── CONTRIBUTING.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite-env.d.ts
└── vite.config.ts
```
Each source folder has its own `README.md` with purpose, conventions, and a working example.

## Scaffolding (Plop)

**5 generators** — no manual boilerplate:

```bash
npm run gen:page <Name>       # src/pages/<Name>.tsx + auto-route in App.tsx
npm run gen:component         # src/components/<folder>/<Name>.tsx (folder prompt)
npm run gen:service <name>    # src/services/<plural>.ts + src/types/<name>.ts
npm run gen:hook <Name>       # src/hooks/use<Name>.ts
npm run gen:crud <name>       # 5 files: types + service + List, CreateForm, EditForm
```

**Example:**
```bash
npm run gen:page About
# → ✓ src/pages/About.tsx created
# → ✓ src/App.tsx updated (import + <Route path="/about" />)
```

**Caveats:**
- Running `gen:page` twice adds the route twice — delete the existing route before regenerating
- Kebab-case routes by default — edit `App.tsx` for custom paths or root (`/`)
- `gen:crud` uses generic `name` + `description` fields — replace in `src/types/<name>.ts` after generation

**Customization:** Edit templates in `generators/templates/*.hbs`, or add generators in `plopfile.js`. See `docs/decisions/005-plop.md`.

---

## AI Agent Instructions

This kit ships with **`AGENTS.md`** — a single source of truth read by 30+ coding agents (OpenAI Codex, GitHub Copilot, Cursor, Gemini CLI, Aider, Zed, Windsurf, more). **`CLAUDE.md`** imports it via `@AGENTS.md` for backward compatibility with Claude Code < v2.1.277.

**What's inside:**
- Commands (dev, build, typecheck, lint, format, generators)
- Conventions (imports, API patterns, error handling)
- **Boundaries** — "do not add styling / state / DB / auth" — protects your architecture choices
- References to `docs/` (architecture, conventions, ADRs)

**For Claude Code users (v2.1.277+):** You can safely delete `CLAUDE.md` — `AGENTS.md` is read natively. The `@AGENTS.md` import is only for backward compatibility.

**Reference:** [AGENTS.md spec](https://agents.md) · [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)

---

## Working CRUD demo (swap with your backend)

Ships a **fully-wired** CRUD demonstration — real fetch, real error handling, real loading states:

| File | What it does |
|---|---|
| `src/services/api.ts` | Base fetch wrapper — error handling, JSON, `AbortSignal` |
| `src/services/users.ts` | Typed CRUD functions — the pattern to copy |
| `src/components/user/UserList.tsx` | List + delete + loading + error + empty |
| `src/components/user/UserCreateForm.tsx` | Form → `POST` → toast → reset |
| `src/components/user/UserEditForm.tsx` | Form → `PUT` → toast |

**Backend:** [`jsonplaceholder.typicode.com`](https://jsonplaceholder.typicode.com) — public fake API.
- POST/PUT/DELETE return fake success — data is **not saved**
- No auth, no user isolation
- Good enough to demo the pattern, not production

**Swapping to your backend — 3 steps:**

1. Set `VITE_API_URL` in `.env`:
   ```bash
   VITE_API_URL=https://your-api.example.com
   ```
2. `api.ts` falls back to JSONPlaceholder if env var missing — no code change needed
3. For dev on a different port, uncomment the proxy block in `vite.config.ts`:
   ```ts
   server: {
     proxy: {
       "/api": { target: "http://localhost:5000", changeOrigin: true },
     },
   }
   ```

**Auth:** Add `Authorization` header inside `request()` in `api.ts`.

**Note:** `api.ts` assumes JSON responses. For 204 No Content, add `if (res.status === 204) return undefined as T;` before `res.json()`.

Full rationale: `docs/decisions/004-fake-api.md`.

---

## Styling

**No styling framework is included** — by design. Pick your own:

| Technology | Official docs |
|---|---|
| Tailwind CSS v4 | https://tailwindcss.com/docs/installation/using-vite |
| Tailwind CSS v3 | https://v3.tailwindcss.com/docs/guides/vite |
| Bootstrap 5 | https://getbootstrap.com/docs/5.3/getting-started/vite/ |
| shadcn/ui | https://ui.shadcn.com/docs/installation/vite |
| CSS Modules | https://vite.dev/guide/features.html#css-modules |
| styled-components | https://styled-components.com/docs |
| vanilla-extract | https://vanilla-extract.style/documentation/integrations/vite/ |
| Plain CSS | https://vite.dev/guide/features.html#css |

**Note:** A minimal CSS reset (`src/index.css`) is included. No CSS framework, no design system.

**If you add a styling library**, modify `docs/decisions/001-styling.md` file name and content and change the reference form AGENTS.md, documenting the choice — helps AI agents follow the same convention.

---

## Path Aliases

All `@/*` imports resolve to `src/*`. Configured in **both** `vite.config.ts` and `tsconfig.app.json` — both must stay in sync.

```typescript
import { useFetch } from "@/hooks/useFetch";
import { getUsers } from "@/services/users";
import type { User } from "@/types/user";
import Layout from "@/components/layout/Layout";
```

**Why:** Deep relative imports (`../../../services`) break on file moves and are unreadable.

---

## Error Boundary

`<ErrorBoundary>` wraps `<Routes>` at App level — a crash in any page shows a fallback instead of a white screen.

```tsx
// App.tsx — whole route tree
<ErrorBoundary>
  <Routes>...</Routes>
</ErrorBoundary>
```

**Reusable** — wrap any risky subtree for local recovery:

```tsx
<ErrorBoundary>
  <UserData />
</ErrorBoundary>
```

**What it catches:** rendering errors in descendants. **Not:** event handlers, async callbacks, server-side errors.

**Dev mode:** Shows the actual error message. **Prod:** Generic fallback + retry button.

---

## Environment Variables

Copy `.env.example` → `.env`. Only `VITE_*` variables are exposed to the browser bundle.

```env
VITE_API_URL=https://jsonplaceholder.typicode.com
```

⚠️ **Never store secrets in `VITE_*` variables.** They are **public** in the client bundle. Use server-side env vars for API keys, JWT secrets, DB credentials.

**Reference:** [Vite env docs](https://vite.dev/guide/env-and-mode.html)

---

## Route-level Code Splitting

For large apps, lazy-load routes. Two approaches — **recommendation:** start with single Suspense boundary (simpler); split per route if independent loading matters.

**Option 1 — Single boundary (recommended default):**
```tsx
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import Spinner from "@/components/common/Spinner";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  );
}
```

**Option 2 — Per-route boundaries:**
```tsx
<Routes>
  <Route path="/" element={
    <Suspense fallback={<Spinner />}>
      <Home />
    </Suspense>
  } />

  <Route path="/about" element={
    <Suspense fallback={<Spinner />}>
      <About />
    </Suspense>
  } />

</Routes>
```

**Reference:** [React.lazy](https://react.dev/reference/react/lazy) · [Suspense](https://react.dev/reference/react/Suspense)

---

## Development Proxy

If your backend runs on a different port, uncomment the proxy block in `vite.config.ts`:

```ts
server: {
  proxy: {
    "/api": {
      target: "http://localhost:5000",
      changeOrigin: true,
    },
  },
},
```

**Notes:**
- Dev-server only — production proxying must be configured separately (reverse proxy, CDN, etc.)
- API client must use the matching `/api` prefix
- Reference: [Vite proxy docs](https://vite.dev/config/server-options.html#server-proxy)

---

## Developer Tooling

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (Vite, port 5173) |
| `npm run build` | `tsc -b && vite build` → `dist/` |
| `npm run typecheck` | `tsc -b --noEmit` — CI-friendly, faster than build |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format` | Prettier write |
| `npm run format:check` | Prettier check (CI) |
| `npm run preview` | Serve `dist/` locally |

**EditorConfig** (`.editorconfig`) — consistent indentation, line endings, charset across VSCode / WebStorm / Vim. Complements Prettier (different purpose — EditorConfig handles editor behavior, Prettier handles code style).

**Node engines:** `^22.13.0 || ^24.0.0`. Enforced via `package.json#engines` + `.nvmrc`. Node 20 will install but `@rolldown/plugin-babel` requires 22.12+.

**CI:** GitHub Actions on Ubuntu / Windows / macOS. Runs `npm ci` + typecheck + lint + format:check + build.

---

## Roadmap

- **v1.0** (current) — Foundation + AI-ready + Plop + CRUD demo

---

## Contributing

Bug reports, feature suggestions, PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

**Note:** This kit is intentionally opinionated about what it **does not** include. PRs adding styling libraries, state management, or databases will be closed — those are design decisions, not gaps. See `docs/decisions/` for rationale.

---

## License

MIT © Aarya