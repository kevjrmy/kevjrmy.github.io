# TODO

Open work on the site, and what waits for Kevin.

## Waiting for Kevin

**What waits on Kevin rather than on code** (a wording to approve, a date, a choice between two looks) is the Claude Doc [Portfolio: waiting on Kevin](https://claude.ai/artifact/CVLnFBfkEatEfuzRhznFoV), not this file (`docs/claude-project.md`). An agent asks him during the session; what he does not answer then goes in the doc, and is removed once he has. An item below that depends on it names its section and keeps only what the code must do once it is answered. Nothing there is work to start without his answer.

- [ ] **Three wordings of 2026-12-09 are on the site before Kevin's yes** (the doc's "Wording to approve"): `projects.morgates`, `projects.sunspot`, `services.items.video`, each in the three languages. A change he asks for is made in all three.
- [ ] **Type and component sizes that differ for the same role are left as they are** (the doc's "Design choices"). When he picks one look: change the stylesheets, and where two values become one, the token in `src/index.css` and its row in `docs/styling.md`.

## Waiting

- [ ] **Final project screenshots.** The images in `public/images/projects/` are first-pass captures taken automatically from the live sites on 2026-10-04 (home page, above the fold). Replace any that are not good enough; keep the same filenames. See `docs/projects.md` for the format.
- [ ] **`fesma.webp` comes from a local run, not the live site.** fesma.art no longer resolves (2026-10-04), so the capture was taken from the Nuxt code in `Clients/Fesma`, last committed locally in September 2023. The GitHub repo has later pushes, so the real last version may look different.

## Open

- [ ] **Marcas Que Dejan Huellas is on the portfolio as upcoming.** Added 2026-11-21 in the "Coming soon" group, with no link. Its screenshot was recaptured the same evening from the test deployment (never linked), when the site went from a coming-soon page to a home page opening in stages, the interviews first. When marcasquedejanhuellas.com serves the new site: set `status: 'live'` and `link`, recapture the screenshot, decide whether it joins the homepage tabs, and update the excerpt in the three languages, which says the platform "opens in stages" (`docs/projects.md`, step 7). The 2024 WordPress entry is in git history.
- [ ] **Morgates is on the portfolio as upcoming.** Added 2026-12-09 in the "Coming soon" group, with no link, at Kevin's word. When he says it is open: set `status: 'live'` and `link`, recapture the screenshot, decide whether it joins the homepage tabs and where, and reread the excerpt in the three languages (`docs/projects.md`, step 7).
- [ ] **The studio's videos, when Kevin brings them.** His answer on 2026-12-09: no video is shown yet, he will add some in the near future. When he does: a portfolio entry for the studio with the videos he picks (a new type may be needed, `docs/projects.md` step 3), and only then a Video card on the homepage services. Neither is started before his videos are there.
- [ ] **Le Petit Cours is filed as a PWA before it works offline.** Its repo says the service worker is not installed yet, so the portfolio excerpt does not mention offline use. Once it is, the excerpt can say so.
- [ ] **AI page: things that would make it stronger.** Links from the journey to real work (the projects built with Claude Code), and something to show for the meetups (a photo, a talk).

## Later

- [ ] **The HTML files hold no content.** Since 2026-11-23 each page has its own file, served with a 200, its language, title and `hreflang` links (`docs/architecture.md`, Deep links), but the text is drawn by the script. Prerendering each page's HTML at build time would put it in the file, for crawlers that do not run JavaScript; it would matter for a blog.
- [ ] **One monospace everywhere.** The terminal and the slash labels use the visitor's system monospace, so they look different on each device. A self-hosted monospace would fix it; JetBrains Mono was used for the headline until 2026-10-05 and is in git history.
- [ ] **Codex config import.** A Codex config exists at `~/.codex/config.toml` and has not been imported into Claude Code. To pick it up: `/import` in Claude Code to list what is importable (MCP servers, slash commands, subagents, skills, instructions), then `/import --yes=<digest>` to apply. From a terminal: `claude import`.

## Carried over from the old home page spec

Planned items from the original spec (since removed) that were never built:

- [ ] Blog: `/blog` route. See `docs/blog.md`.