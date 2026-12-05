# services

API calls / external service wrappers yahan rakho.
- `api.ts` — base fetch wrapper (env-based base URL) Currently calls JSONPlaceholder as demo
- Feature-wise files add karo: `users.ts`, `products.ts`, etc.

folder structure
src/services/
├── api.ts        ← transport wrapper
├── users.ts      ← DEMO example (delete when starting your project)
└── README.md     ← "how to add a new service" pattern

### Swapping fetch → axios (optional)

The HTTP client is isolated in `src/services/api.ts`. To switch to axios:

1. `npm install axios`
2. Replace `src/services/api.ts`:

```ts
import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

client.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(new Error(err.response?.data?.message ?? err.message))
);

export async function api<T>(path: string, opts?: { method?: string; data?: unknown; signal?: AbortSignal }): Promise<T> {
  const res = await client.request<T>({ url: path, ...opts });
  return res.data;
}
```

|         Question          |            Answer                                      |
|---------------------------|--------------------------------------------------------|
| Why not use Axios?   | Starter kit philosophy — 0 dependency, native fetch enough  |
| Is services/ the right place for api.ts? | ✅ Yes, `services/` bad for `utils/`/ `lib/`      |
| When to use utils/?       | Only for pure functions                                |
| When to move to lib/axios.ts? | ⚠️ when we have multiple third-party wrappers     |

### Service layer
- `api.ts` — transport wrapper (don't edit unless swapping HTTP client)
- `users.ts` — **example service** for JSONPlaceholder `/users`
  (⚠️ delete this and write your own: `products.ts`, `orders.ts`, etc.)

Pattern for a new domain:
1. Create `services/<domain>.ts`
2. Import `api` from `./api`
3. Define typed functions: `getX`, `createX`, `updateX`, `deleteX`
4. Use them in components/hooks — never call `api()` directly from components