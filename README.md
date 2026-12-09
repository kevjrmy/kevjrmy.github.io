# kevjrmy.github.io

Personal portfolio of Kevin Jeremy Gautier, full-stack developer on the French Riviera, near Antibes. Live at https://kevjrmy.github.io, in English, French (`/fr`) and Spanish (`/es`).

A static single-page app: React 19, TypeScript, Vite, React Router, plain CSS Modules. No backend, no tracking, nothing loaded from third parties.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, then build to dist/
npm run lint
```

There are no tests: the build and the lint are the checks. Every push to `main` publishes to GitHub Pages.

## Working on it with an AI agent

The site is built with AI agents, Claude Code first, and its context is part of the repo:

- `AGENTS.md` is where an agent starts (`CLAUDE.md` imports it). It holds the rules and routes to the rest.
- `docs/` has one file per topic, and `docs/decisions/` the reasons behind the choices.
- `design-artifact/` describes how the site looks: a brand book, the tokens and the components.
- `todo.md` is the open work.
- `.claude/memory/` is what Claude Code remembers between sessions, kept in the repo so that it follows to another device.

The repo is public, so nothing private is written in any of them.
