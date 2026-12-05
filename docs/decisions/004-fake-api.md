# ADR 004: Ship a working CRUD example (JSONPlaceholder)

## Status
Accepted

## Context
An empty `src/services/` folder forces users (and AI agents) to invent a pattern for
every API call. Without a working example, ErrorBoundary / loading / error-handling
conventions aren't demonstrated end-to-end.

## Decision
Ship a working CRUD demonstration backed by `jsonplaceholder.typicode.com`:

- `src/services/api.ts` — thin `fetch` wrapper (~30 lines)
- `src/services/users.ts` — GET list, GET one, POST, PUT, DELETE
- `src/components/user/` — UI consuming those services (UserList, UserCreateForm, UserEditForm)
- `react-hot-toast` for user-facing feedback

## Why JSONPlaceholder (and not a local mock or a full backend)
- **Real HTTP calls** — exercises fetch wrapper, error paths, `AbortSignal`
- **Zero backend setup** — user clones and runs, no Docker, no DB
- **Honest** — clearly labeled demo; no pretend "production API"

## Why NOT a "Mock adapter + REST adapter" pattern
- Adapter pattern is enterprise overkill for a starter kit
- Adding an interface abstracting **one** implementation is premature abstraction
- Users swap to their own backend by editing **one line** in `api.ts` (see below)

## Consequences
- **Not persistent** — POST/PUT/DELETE return a fake success; data is NOT saved server-side
- **Not authenticated** — no auth headers, no user isolation
- **Rate-limited / occasionally unavailable** — it's a public service; acceptable for demo
- **AI agents must NOT extend `users.ts`** as if it were production code
- Loading/error/toast patterns in `src/components/user/` are meant to be **copied**, not extended

## Swapping to a real backend
1. Add `VITE_API_URL=https://your-api.example.com` in `.env`
2. In `src/services/api.ts`:
   ```ts
   const BASE_URL =
     import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com";
```

If backend is on a different port during dev, uncomment the server.proxy block in vite.config.ts

For auth: add Authorization header inside request() in api.ts

Delete src/services/users.ts and src/components/user/ — replace with your own resources