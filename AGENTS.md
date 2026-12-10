# AGENTS.md

Guidance for coding agents working in this repository. `CLAUDE.md` imports this file, so this is the single source: edit here, not there.

This file holds what applies to every task. Depth lives in `docs/` and is read on demand: see [Context files](#context-files).

## What this is

Personal portfolio site of Kevin Jeremy Gautier (kevjrmy), served at https://kevjrmy.github.io, in English, French and Spanish. React 19 + TypeScript + Vite SPA, fully static: no backend and no environment variables. The one call out is the contact form, which posts to Formspree (`docs/contact.md`). (The `.env` at the root holds the keys of a local LinkedIn script; the site never reads it.)

Goals: a clean, fast, professional portfolio that is mobile-first and accessible, and that presents Kevin as a developer who builds with AI agents (Claude Code first).

## Commands

```bash
npm run dev       # Vite dev server with HMR, on http://localhost:5173
npm run build     # tsc -b (type-check) then vite build -> dist/
npm run lint      # eslint .
npm run preview   # serve the built dist/
npm run memory:link    # point Claude Code's memory at .claude/memory/ (npm install already does it)
npm run design:build   # rewrite the token values of design-artifact/ from the CSS
npm run design:check   # say whether the design system page is behind the site
```

There is no test runner. `npm run build` and `npm run lint` are the only checks, and both pass clean, so keep them that way.

The type-check is strict enough to fail the build on things that are easy to miss:

- `noUnusedLocals` / `noUnusedParameters`: an unused import breaks the build.
- `verbatimModuleSyntax`: type-only imports must use `import type`.
- `erasableSyntaxOnly`: no `enum`, no parameter properties, no namespaces.

## Deployment

Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`. There is no staging step, so a broken build on `main` is a failed deploy. The repo has to stay public: made private, it loses GitHub Pages and the site goes offline (`docs/decisions/architecture.md`, 2026-12-10).

## Rules that always apply

- No semicolons in TS/TSX. ESLint does not enforce this, so it has to be done by hand.
- Import from `src/` via the `@/` alias.
- Plain CSS with CSS Modules, one `*.module.css` beside its component. No Tailwind, no CSS-in-JS. A look that more than one component has is a shared class in `src/index.css` instead (`eyebrow`, the two buttons, `card`, `icon-tile`, `pill-tab`, `badge`): use it, never copy its rules, and keep in the module only what differs (`docs/styling.md`).
- Use the design tokens (custom properties) from `src/index.css` instead of literal values.
- The site has a light and a dark theme: the visitor's system setting decides, and a switch in the header overrides it. Anything raised above the page (card, secondary button, active pill) takes `--surface-elevated`, not `--surface-primary`, and every visual change is checked in both themes. Text keeps 4.5:1 contrast on its background in both, a focus ring or a meaningful icon 3:1 (`docs/design.md`).
- Prefer CSS-only and pseudo-element solutions over extra DOM nodes.
- Icons are `<Icon icon="prefix:name" />` with the name written as a complete string literal. Tabler first (`tabler:*`), then MDI (`mdi:*`). Do not use Lucide.
- Animation is conservative and must respect `prefers-reduced-motion`, rule by rule: there is no global switch, so a new animation brings its own (`docs/styling.md`).
- Decorative visuals get `aria-hidden="true"`; sections are labelled with `aria-labelledby`.
- Sections that sit directly in `<main>` get their separator line from a global rule: no `border-top` / `border-bottom`, no `overflow: hidden`, and leave `::after` free (`docs/styling.md`).
- Everything is served from the site itself: no fonts, scripts, icons, or analytics from a third party. The privacy page promises it. The contact form posts to Formspree and loads nothing from it; a second service that receives visitor data is Kevin's call, and changes the privacy page.
- This repo is public on GitHub. Nothing private about Kevin or a client goes in it: not in a doc, a comment, a commit message, or a memory file. What has to stay on the device goes in `.private/`, which git ignores, and a secret (an API key) in `.env`, which git ignores too.
- In copy, say "Claude Code" or "AI agents", and put WordPress last in any list (`docs/content.md`, Positioning).
- No em dash (—) in anything the visitor reads or a screen reader says, in any language (`docs/content.md`, Voice).
- Every page has one `<h1>` and a tab title in the `titles` messages: after each navigation, focus moves to that `<h1>` (`docs/architecture.md`).
- The site is in English, French and Spanish. No sentence is written in a component: copy lives in `src/i18n/messages/`, one file per language, and a change of copy is made in all three. Link to a page with `Link` from `@/i18n/LocaleLink`, not from `react-router-dom` (`docs/i18n.md`).
- The stack is two stacks, AI and classic, and a tool belongs to one of them. Both are in `src/data/stack.ts`; never mix them in one list (`docs/stacks.md`).
- Where the `modern-web-guidance` skill is installed (it is per device, not in the repo), consult it before HTML, CSS or client-side JS work. Where it disagrees with a rule here, the rule here wins: no third party, tokens, CSS Modules.

## Map

- `src/App.tsx`: every page, registered once per language, all children of `layouts/MainLayout` (Header, `<main>`, Footer).
- `src/pages/`: one component per page.
- `src/components/Home/<Name>/`: the sections stacked by `pages/Home.tsx`.
- `src/data/` and `src/types/`: content as typed data. There is no CMS.
- `src/i18n/`: the languages, and every sentence of the site in `messages/en.ts`, `fr.ts` and `es.ts`.
- `src/index.css`: design tokens and global rules (section frame, page transition).
- `public/`: what is served as it is: the fonts, the images, the logo and the favicons.
- `design-artifact/`: how the site looks, as the source of the design system page on claude.ai. Not served by the site.
- `vite.config.ts`: two local plugins, one bundling icons and one writing an HTML file per page and language for GitHub Pages.

## Context files

Read the file that matches the task before starting. Each is the single home for its topic, so two tasks take two files: changing copy is `docs/content.md` (what it says, in each language) with `docs/i18n.md` (where it is written); a visual change is `docs/design.md` with `docs/styling.md`.

| File                                    | Read it when                                                                                                                                       |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/architecture.md`                  | Adding or moving a page, route, or component; touching `vite.config.ts`, icons, or images                                                          |
| `docs/styling.md`                       | Writing CSS: tokens, the two themes, the section frame, reduced motion, breakpoints, fonts                                                         |
| `docs/design.md`                        | Any visual change. The two references, the checks before it ships, the limits that are easy to break; it routes to `design-artifact/` for the look |
| `design-artifact/`                      | Needing to know how something looks: the brand book, a component's guideline, a token's use. Its `README.md` says what each file is                |
| `docs/content.md`                       | Deciding what the copy says and how it sounds in each language: positioning, voice, services, the award                                            |
| `docs/contact.md`                       | Touching the contact page, its form or a contact link; adding anything that collects or saves visitor data: the privacy page must stay true        |
| `docs/i18n.md`                          | Changing any copy (it is written three times), adding a link between pages, or touching the language switch                                        |
| `docs/stacks.md`                        | Adding, moving or removing a tool; touching the home strip, the About toolkit or the `/ai` page                                                    |
| `docs/ai-journey.md`                    | Editing the journey on `/ai`: what Kevin told, and which dates are certain                                                                         |
| `docs/projects.md`                      | Adding or editing a portfolio project or its screenshot                                                                                            |
| `docs/decisions/`                       | Before reversing a choice, and after making one. One file per topic; its `README.md` says which                                                    |
| `todo.md`                               | Looking for open work, or recording something left unfinished                                                                                      |
| `docs/claude-project.md`                | Asking Kevin something he does not answer in the session; re-syncing the design system page; before a push the Claude project should see           |
| `.claude/memory/`                       | Never by hand in Claude Code, which loads it once `npm install` has linked it; another agent starts from its `MEMORY.md`                           |
| `.claude/skills/linkedin-post/SKILL.md` | Kevin asks for a LinkedIn post about something that landed on the site (`/linkedin-post` in Claude Code). It holds its own commands                |
| `.claude/settings.json`                 | Wondering where the end-of-turn line about unpushed commits comes from: a `Stop` hook (`docs/claude-project.md`)                                   |

`README.md` is the short human introduction and is never needed for a task.

Three things that are not in a topic file:

- **What only Kevin can settle is asked in the session.** What he does not answer then goes in the Claude Doc of what waits on him (`docs/claude-project.md`), and `todo.md` keeps only what the code must do once he has. Anything written on his behalf (a wording, a translation, a date) is shown to him before the session ends.
- **The memory in `.claude/memory/` is the only copy**, committed so that it follows to another device. If a session's memory path is anywhere else, run `npm run memory:link` and save nothing until it points here.
- **A push is what the Claude project reads**, and it deploys the site: update these files before it, not after.

Keeping them useful:

- When a change makes one of these files wrong, fix the file in the same change.
- One home per fact. Code says what is; a topic file says the rule and what cannot be read from the code (intent, constraints, gotchas); `docs/decisions/` says why and when; `design-artifact/` says how it looks; the Claude Doc holds what a person must decide. The others point to it and do not repeat it: no dated history and no question for Kevin in a topic file, and no list of components, files or pages, which the code already gives.
- A rule stated in this file is not restated in a topic file.
- One topic per file, short enough to read whole: about 1,600 words here and 1,500 in a topic file. When a file passes that or starts holding two topics, split it. When the site gains a new area (a blog, legal pages), give it its own file in `docs/` and a row above.
- A Markdown table is aligned: pipes in columns, every cell padded to its column's width.
