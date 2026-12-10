# The Claude project

What sits on claude.ai beside this repo: the project, the doc of what waits on Kevin, and the design system page. Nothing in it is served by the site.

## The project

<https://claude.ai/code/project/chan_01PcD9rNgsdsrgA8gyzu9vG4>, on Kevin's account.

- **Claude Code is for the code, the Project for everything around it**: positioning, what to show next, a question about the site that is not a change to the tree. Brainstorming about the code still happens in Claude Code. What the Project produces comes back as text and is built here.
- **It reads `origin`'s `main`**, through its own clone: not the local folder. An unpushed commit is invisible to it, and a Project session opened before a push keeps its older checkout: start a new one, or have it pull. What keeps it current is what keeps a `git clone` current, so `AGENTS.md`, `docs/` and `todo.md` are updated before the push, not after.
- **An unpushed commit is flagged, not prevented**: the `Stop` hook in `.claude/settings.json` prints how many commits `main` is ahead of `origin` at the end of every turn. It reads the local refs, never fetches, never pushes. Pushing stays a decision: a push to `main` deploys the site.
- **A Project session writes nothing to the repo**: no commit, no branch. A second writer would diverge from the local checkout.
- **It sees only what is public.** The repo holds nothing private (`AGENTS.md`), and `.private/` is not in git, so the Project never has it.

## What waits on Kevin

The Claude Doc [kevjrmy.github.io docs](https://claude.ai/artifact/CVLnFBfkEatEfuzRhznFoV) (slug `5d098a6d-0a9f-44c6-8806-abfda53e3d98`, made on 2026-12-09) has one tab per topic of Kevin's work. This site's is [Portfolio site](https://claude.ai/artifact/CVLnFBfkEatEfuzRhznFoV#116f8741-3e5c): it holds the wordings to approve, the dates and the choices only he can settle. **The repo keeps what the code must do; the doc keeps what a person must decide.**

- "The doc", here and in `todo.md`, means that tab. The first tab, Presentation, only lists the tabs, and the others are not about this site: a session on this repo leaves them as they are.
- One other tab follows this site: [AI](https://claude.ai/artifact/CVLnFBfkEatEfuzRhznFoV#2eba32af-d0d7), made on 2026-12-10. It says what `/ai` says, what Kevin works with and learns, and tracks his courses. A change to `/ai`, to the AI stack or to the journey is carried to it in the same session, and what Kevin decides there comes back here the same way.
- An agent asks Kevin during the session. What he does not answer then goes in the tab, under the section it belongs to; a new kind of question gets a new section.
- A line in `todo.md` that depends on it names the doc's section and keeps only the code consequence.
- An answer reaches the repo through a Claude Code session, told by Kevin: the session removes the item from the doc and records the outcome here (the change, and `docs/decisions/` when it is a choice), in one commit.
- Claude Code and a Project session read and edit it through the Claude Docs connector, by its link. An agent without that connector cannot open it: it asks Kevin, and tells him what to add there.
- It is private where the repo is public, so a question that touches something private is written there and never copied here.
- Anything written on Kevin's behalf (a wording, a translation, a date) is still shown to him before the session ends: the doc is where it waits, not a way around telling him.

## The design system page

[kevjrmy.github.io design](https://claude.ai/artifact/FUxPPQFGUxtJKZBcDNry1X) (slug `754727e5-8958-44a2-b4f3-a61cb006fb36`), made on 2026-12-09 from claude.ai's "Design System" type: the tokens in both themes, the type scale, the two font files, the logo, the brand book, and seventeen component guidelines, eight of them with a hand-written preview.

- **Its source is `design-artifact/`, in this repo**, and the page is what is published from it. The brand book and the guidelines there are the one text for how the site looks: `docs/design.md` keeps only the rules a change must not break, and points to them. `design-artifact/README.md` says what each file is.
- **The CSS still decides every value.** `npm run design:build` rewrites the values of `tokens.json` from `src/index.css` and the terminal's stylesheet. The previews and the guidelines are written by hand: nothing rebuilds them.
- **`npm run design:check` says what is behind**, and exits with an error when anything is: a value of `tokens.json` that differs from the CSS, a token cited in a guideline or a preview that the CSS no longer declares, a file changed since the last publish, a stylesheet changed since a preview was drawn from it. It reads `design-artifact/synced.json` and never goes to the network, so it cannot see a change made on the page itself.
- **The page is not edited by hand.** A change made there is overwritten by the next publish: make it in `design-artifact/`.

Re-sync, through the artifacts connector, when the check reports something or after editing `design-artifact/`:

1. `npm run design:build`. For a token it reports as missing on either side, add or remove its entry in `tokens.json` by hand, with its note.
2. For each stylesheet the check names, reread the guideline and the preview drawn from it (`tokens.json`, `meta.components`, says which) and bring them in line. Render a changed preview in both themes before sending it.
3. `list_files` on the page, for its current version. Read the type's `SKILL.md` there if this is the session's first publish.
4. `publish_files`, mode `patch`, with that version: each changed file of `design-artifact/project/` under the same `project/…` path, and a font from `public/fonts/` under `project/fonts/` if it changed. A deleted file goes in `remove`.
5. A changed logo or favicon is uploaded again (`upload_asset`), and its record updated in `design-artifact/uploads.json`.
6. Last, the index: read `project/design-system.json` from the page, change only its `lastChange` (and the asset records of step 5), in place with `edit_version` and its `path`. It is never sent from an older copy, since the page writes to it.
7. `node scripts/design-artifact.mjs --synced <version>`, with the version the last publish returned, then `npm run design:check`, which must report nothing. `synced.json` goes in the same commit as the change.
