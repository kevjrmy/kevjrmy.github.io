# The Claude project

What sits on claude.ai beside this repo: the project, the doc of what waits on Kevin, and the design system page. Nothing in it is served by the site.

## The project

<https://claude.ai/code/project/chan_01PcD9rNgsdsrgA8gyzu9vG4>, on Kevin's account.

- **Claude Code is for the code, the Project for everything around it**: positioning, what to show next, a question about the site that is not a change to the tree. Brainstorming about the code still happens in Claude Code. What the Project produces comes back as text and is built here.
- **It reads `origin`'s `main`**, through its own clone: not the local folder. An unpushed commit is invisible to it, and a Project session opened before a push keeps its older checkout: start a new one, or have it pull. What keeps it current is what keeps a `git clone` current, so `AGENTS.md`, `docs/` and `todo.md` are updated before the push, not after.
- **An unpushed commit is flagged, not prevented**: the `Stop` hook in `.claude/settings.json` prints how many commits `main` is ahead of `origin` at the end of every turn. It reads the local refs, never fetches, never pushes. Pushing stays a decision: a push to `main` deploys the site.
- **A Project session writes nothing to the repo**: no commit, no branch. A second writer would diverge from the local checkout.
- **It sees only what is public.** The repo holds nothing private (`AGENTS.md`), and `private/` is not in git, so the Project never has it.

## What waits on Kevin

The Claude Doc [Portfolio: waiting on Kevin](https://claude.ai/artifact/CVLnFBfkEatEfuzRhznFoV) (slug `5d098a6d-0a9f-44c6-8806-abfda53e3d98`, made on 2026-12-09) holds the wordings to approve, the dates and the choices only he can settle. **The repo keeps what the code must do; the doc keeps what a person must decide.**

- An agent asks Kevin during the session. What he does not answer then goes in the doc, under the section it belongs to; a new kind of question gets a new section.
- A line in `todo.md` that depends on it names the doc's section and keeps only the code consequence.
- An answer reaches the repo through a Claude Code session, told by Kevin: the session removes the item from the doc and records the outcome here (the change, and `docs/decisions/` when it is a choice), in one commit.
- Claude Code and a Project session read and edit it through the Claude Docs connector, by its link. An agent without that connector cannot open it: it asks Kevin, and tells him what to add there.
- It is private where the repo is public, so a question that touches something private is written there and never copied here.
- Anything written on Kevin's behalf (a wording, a translation, a date) is still shown to him before the session ends: the doc is where it waits, not a way around telling him.

## The design system page

[Kevin Jeremy Gautier Portfolio](https://claude.ai/artifact/FUxPPQFGUxtJKZBcDNry1X) (slug `754727e5-8958-44a2-b4f3-a61cb006fb36`), made on 2026-12-09 from claude.ai's "Design System" type: the tokens in both themes, the type scale, the two font files, the logo, a brand book, and seven components shown as hand-written previews (button, eyebrow, card with icon tile, pill tabs, badge, section frame, terminal).

- **It is a copy, never the source.** `src/index.css`, `docs/design.md` and `docs/styling.md` decide every value; its `tokens.json` names the commit it was built from.
- **It goes stale silently.** Nothing checks it. After a change to a token, to one of those seven components or to the logo, tell Kevin it may need a re-sync; Claude does one through the artifacts connector, file by file, following the type's own instructions.
- Its source files are not kept in this repo.
