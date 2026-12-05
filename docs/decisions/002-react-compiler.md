# ADR 002: React Compiler enabled

## Status
Accepted

## Context
React 19 + Vite 8 starter kit. Manual memoization (`useMemo`, `useCallback`,
`React.memo`) is error-prone and adds noise.
Manual `useMemo` / `useCallback` / `React.memo` is error-prone, adds noise, and
is frequently applied to the wrong things. React 19 + React Compiler auto-memoizes
at build time.

## Decision
Enable React Compiler via `@rolldown/plugin-babel` + `reactCompilerPreset()`.

## Consequences
- Agents must NOT add manual `useMemo`,`useCallback` — the compiler handles it.
- `babel-plugin-react-compiler` is pinned to an exact version.
- Compiler runs before other transforms (babel() before react() in vite.config.ts).

## References
- https://react.dev/learn/react-compiler
- https://github.com/facebook/react/tree/main/compiler