# ADR 001: Zero styling by design

## Status
Accepted

## Context
Starter kits that bundle Tailwind / styled-components force a choice on users who
prefer Bootstrap, CSS Modules, vanilla-extract, or nothing at all. Removing a
pre-bundled styling library costs more time than adding one.

## Decision
Ship no styling library. Users add what they want, documented in README.

## Consequences
- AI agents must **not** add a styling library unless the user explicitly asks.
- Demo pages look bare — that's intentional and documented.
- README "Styling" section links to Tailwind / Bootstrap / CSS Modules install snippets.