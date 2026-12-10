# TODO

Open work on the site. What only Kevin can settle (a wording, a date, a choice between two looks) is not here but in the Claude Doc of what waits on him (`docs/claude-project.md`): an item below that depends on it names the doc's section and keeps only what the code must do once he has answered. Nothing there is started without his answer.

## Depends on Kevin's answer

- [ ] **Type and component sizes that differ for the same role are left as they are** (the doc's "Design choices"). When he picks one look: change the stylesheets, and where two values become one, the token in `src/index.css` and its entry in `design-artifact/project/tokens.json`. For a card, an icon tile, a button, a tab or a badge, the difference is an override in the component's module over the shared class (`docs/styling.md`): when the shared look is the one he picks, the override is deleted.
- [ ] **Project screenshots are first-pass captures**, taken automatically from the live sites on 2026-10-04 (the doc's "Portfolio"). Replace the ones he rejects, under the same filenames (`docs/projects.md`, Screenshots). `fesma.webp` is the exception: its site no longer resolves, so it was captured from a local run of the code, and the last version that was online may have looked different.
- [ ] **Marcas Que Dejan Huellas and Morgates are upcoming, unlinked.** When Kevin says one is open at its own domain: `docs/projects.md`, step 7. Whether it joins the homepage tabs, and where, is his call (the doc's "Portfolio"). The excerpt of the first says the platform "opens in stages".
- [ ] **The studio's videos, when he brings them** (his answer of 2026-12-09: none is shown yet). Then: a portfolio entry for the studio with the videos he picks (a new type may be needed, `docs/projects.md` step 3), and only then a Video card on the homepage services.
- [ ] **The blog** (the doc's "Blog": the format of a post and its language). See Later.

## Open

- [ ] **Le Petit Cours is filed as a PWA before it works offline.** Its service worker is not installed yet, so the excerpt does not mention offline use. Once it is, the excerpt can say so.
- [ ] **AI page: things that would make it stronger.** Links from the journey to real work (the projects built with Claude Code), and something to show for the meetups (a photo, a talk).
- [ ] **The tap area of a small control is still copied.** The pseudo-element that gives a link or a button its `--target-size` (`docs/styling.md`) is written in eight stylesheets. A shared class was rejected for it on 2026-12-10, under the rule that has since changed (`docs/decisions/architecture.md`): it can become one, with the header's desktop row as its one variant.

## Later

- [ ] **The HTML files hold no content.** Each page has its own file, served with a 200, with its language, title and `hreflang` links (`docs/architecture.md`, Deep links), but the text is drawn by the script. Prerendering each page at build time would put it in the file, for crawlers that do not run JavaScript.
- [ ] **A blog, at `/blog`.** Nothing is built. What is known:
  - The page goes in the `pages` array of `App.tsx`, which gives it its three language paths, and its nav entry in `navLinks` (`docs/architecture.md`, Routing): with six links, check the header at 768px in every language.
  - The site is static: posts are files in the repo, turned into pages at build time. A post gets its own HTML file, and so a 200 and a title, only if the `static-pages` plugin lists it: today it lists the keys of `titles`.
  - Posts are what search engines and shared links land on, so the prerendering above matters here first.
  - Long-form text has no styles yet. The rule that a missing translation fails the build is meant for interface copy, not for posts.
- [ ] **One monospace everywhere.** The terminal and the slash labels use the visitor's system monospace, so they look different on each device. A self-hosted one would fix it, if Kevin wants it (the doc's "Design choices"); JetBrains Mono was used for the headline until 2026-10-05 and is in git history.
