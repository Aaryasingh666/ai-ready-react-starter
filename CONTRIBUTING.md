# Contributing

Thanks for considering a contribution.

## Reporting bugs

Open an issue with:
- What you expected vs what happened
- Steps to reproduce
- Your OS, Node version (`node -v`), and `npm -v`

## Suggesting features

Open an issue with a **use case**, not just a feature request. "I want X because Y" beats "add X".

## Submitting changes

1. Fork and clone
2. Follow **Local setup** below
3. Create a branch: `git checkout -b feat/short-description`
4. Make changes — keep commits focused
5. Run `npm run typecheck && npm run lint && npm run format:check`
6. Open PR with a clear description

## Local setup

```bash
nvm use          # reads .nvmrc (Node 22.13.0)
npm ci
cp .env.example .env
npm run dev





## Step 1 After clone Starter kit and before run on local
## 🛠️ Kit Setup — Packages & install commands

### 1. Runtime dependencies

```bash
# Required
# Client-side routing
npm i react-router

# Declarative error boundary (with fallback UI)
npm i react-error-boundary

# Node types — vite.config.ts me path aliases resolve karne ke liye
npm i -D @types/node

# React Compiler (optional) — auto memoization, manual useMemo/useCallback ki zarurat kam
npm i -D babel-plugin-react-compiler @rolldown/plugin-babel @babel/core @types/babel__core

# Toast notifications
npm i react-hot-toast

# Icons
npm i react-icons

# Prettier — code formatting + CI me check
npm i -D prettier

# rolldown for bebal
npm i -D rolldown

# Plop.js for gen commands
npm i -D plop


# One-liner (sab ek saath)

npm i react-router react-error-boundary react-hot-toast react-icons
npm i -D prettier @types/node babel-plugin-react-compiler @rolldown/plugin-babel @babel/core @types/babel__core
```