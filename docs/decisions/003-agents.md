# ADR 003: AGENTS.md as single source of truth

## Status
Accepted

## Context
Each AI coding tool historically read its own file (`.cursorrules`, `CLAUDE.md`,
`.windsurfrules`, `copilot-instructions.md`). Maintaining 6 copies drifts, and
drift makes agents misbehave.

## Decision
- Ship `AGENTS.md` as the single source of truth (~30 lines: commands, conventions, boundaries, references).
- Ship `CLAUDE.md` with first line `@AGENTS.md` for backward compat (Claude Code < v2.1.277).
- `docs/` holds deep content (architecture, conventions, decisions); `AGENTS.md` references it, doesn't inline it.

## Why not symlink?
Git checks out committed symlinks as plain text files on Windows unless
`core.symlinks` is enabled. Admin/Developer Mode required. Breaks for Windows users.

## Consequences
- One file to update. No drift.
- Users on Claude Code >= v2.1.277 can delete `CLAUDE.md` — `AGENTS.md` is read natively.
- Gemini CLI / Copilot / Cursor read `AGENTS.md` directly — no per-tool files.