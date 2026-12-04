# TODO

Open work on the site, and what waits for Kevin.

## Waiting for Kevin

Wording, dates and choices only he can settle. An agent asks him during the session; what he does not answer then goes here, and is deleted once he has. Nothing here is work to start without his answer.

- [ ] **Can the Laravel app for the French client go on the portfolio as upcoming?** Asked 2026-12-04. It is now online at its own domain, not indexed, in a beta on a payment sandbox. If yes: add it like Marcas Que Dejan Huellas (`status: 'upcoming'`, no link, a capture of the site), in the three languages, and close the item further down that waits for it to be shown (`docs/projects.md`, step 7).

## Waiting

- [ ] **Final project screenshots.** The images in `public/images/projects/` are first-pass captures taken automatically from the live sites on 2026-10-04 (home page, above the fold). Replace any that are not good enough; keep the same filenames. See `docs/projects.md` for the format.
- [ ] **`fesma.webp` comes from a local run, not the live site.** fesma.art no longer resolves (2026-10-04), so the capture was taken from the Nuxt code in `Clients/Fesma`, last committed locally in September 2023. The GitHub repo has later pushes, so the real last version may look different.

## Open

- [ ] **Marcas Que Dejan Huellas is on the portfolio as upcoming.** Added 2026-11-21 in the "Coming soon" group, with no link. Its screenshot was recaptured the same evening from the test deployment (never linked), when the site went from a coming-soon page to a home page opening in stages, the interviews first. When marcasquedejanhuellas.com serves the new site: set `status: 'live'` and `link`, recapture the screenshot, decide whether it joins the homepage tabs, and update the excerpt in the three languages, which says the platform "opens in stages" (`docs/projects.md`, step 7). The 2024 WordPress entry is in git history.
- [ ] **Le Petit Cours is filed as a PWA before it works offline.** Its repo says the service worker is not installed yet, so the portfolio excerpt does not mention offline use. Once it is, the excerpt can say so.
- [ ] **AI page: things that would make it stronger.** Links from the journey to real work (the projects built with Claude Code), and something to show for the meetups (a photo, a talk).

## Later

- [ ] **The HTML files hold no content.** Since 2026-11-23 each page has its own file, served with a 200, its language, title and `hreflang` links (`docs/architecture.md`, Deep links), but the text is drawn by the script. Prerendering each page's HTML at build time would put it in the file, for crawlers that do not run JavaScript; it would matter for a blog.
- [ ] **One monospace everywhere.** The terminal and the slash labels use the visitor's system monospace, so they look different on each device. A self-hosted monospace would fix it; JetBrains Mono was used for the headline until 2026-10-05 and is in git history.
- [ ] **Codex config import.** A Codex config exists at `~/.codex/config.toml` and has not been imported into Claude Code. To pick it up: `/import` in Claude Code to list what is importable (MCP servers, slash commands, subagents, skills, instructions), then `/import --yes=<digest>` to apply. From a terminal: `claude import`.

## Carried over from the old home page spec

Planned items from the original spec (since removed) that were never built:

- [ ] Blog: `/blog` route. See `docs/blog.md`.
- [ ] Add the Laravel app for the French client to `projects.ts` once it can be shown. See `docs/projects.md`.
