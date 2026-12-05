# hooks

you can store your Custom React hooks in this folder. File naming: `useXxx.ts` (e.g. `useAuth.ts`, `useFetch.ts`).

Each hook should follow the **single responsibility** principle—one hook, one task. Furthermore, the logic within a hook should be **reusable**; essentially, create a standalone function.

-----------------------------------------------------------------------------------------

> ⚠️ **Example only — `useFetch.ts` does not exist yet.**
> Copy the code below into `src/hooks/useFetch.ts` to use it.
> The `UserList` refactor at the bottom is optional — the current
> `UserList.tsx` works without it.

## Example 1 — `useFetch<T>` (data fetching hook)

A 4-state pattern (loading → error → empty → data) repeats throughout your app. `useFetch` abstracts this into a single place.

### `src/hooks/useFetch.ts`

```ts
import { useEffect, useState, useCallback } from "react";
import { api } from "@/services/api";

type State<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useFetch<T>(path: string) {
  const [state, setState] = useState<State<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const [trigger, setTrigger] = useState(0);

  const refetch = useCallback(() => setTrigger((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    const loadData = async () => {
      try {
        const data = await api<T>(path, {
          signal: controller.signal,
        });

        if (active) {
          setState({
            data, loading: false, error: null,
          });
        }
      } catch (e) {
        if (!active || controller.signal.aborted) return;

        setState({
          data: null, loading: false,
          error: e instanceof Error ? e.message : String(e),
        });
      }
    };

    void loadData();

    return () => {
      active = false; controller.abort();
  }, [path, trigger]);

  return { ...state, refetch };
}
```
# After creating the above hook 
``` ts
# you can replace your `src/user/UserList.tsx` file with below code

import { useFetch } from "@/hooks/useFetch";
import type { User } from "@/types/user";
import Spinner from "@/components/common/Spinner";
import EmptyState from "@/components/common/EmptyState";

const UserList = () => {
  const { data: users, loading, error, refetch } = useFetch<User[]>("/users");

  if (loading) return <Spinner />;
  if (error) return <EmptyState icon="⚠️" title="Error" description={error} />;
  if (!users || users.length === 0)
    return <EmptyState icon="📭" title="No users" />;

  return (
    <>
      <button onClick={refetch}>Refetch</button>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </>
  );
};
```

# Note: 
This is generic, but for production, TanStack Query or SWR are better choices—they come with built-in features like caching, deduplication, and revalidation. I kept it this way so that users have the flexibility to use whatever they prefer.