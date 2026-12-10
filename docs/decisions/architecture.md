# Decisions: architecture and styling

How the site is built: routing, the build, icons, the CSS system and its two themes, and the context files themselves. The state today is in `docs/architecture.md` and `docs/styling.md`.

## 2026-12-10

**A look that more than one component has is a shared class in `src/index.css`; each module keeps only what differs.**
Kevin's choice, for the consistency of the design, when asked whether the entry of 2026-10-07 below should be reopened: he prefers shared classes. That entry allowed one only for what every page has, and since then five looks had been copied from module to module: the content card (8 times), the icon tile (8), the primary button (5), the pill tab and the badge (2 each). They are now `card`, `icon-tile`, `button-primary`, `pill-tab` and `badge`, beside `eyebrow` and `button-secondary`, and the hero's second button is the secondary one at the size of the primary. A component names the shared class, then its own, which holds its layout, its padding and whatever it does differently (`docs/styling.md`). Nothing visible changed: the box and every computed style of all 26,538 elements were compared before and after, on every page, in both themes, at 390, 768 and 1280px, with the mobile menu open. They are identical but for two things no one can see: the hero's two buttons no longer list transitions for properties that never change on them, and the outline tile of `/ai` no longer shrinks in a row too narrow for it, which no width tested produces. The differences were not erased: the header's two button sizes, the 40px and 36px tiles, the paddings of the cards are overrides in their modules, and each is a question that waits on Kevin (`docs/claude-project.md`). Rejected: a cascade layer or `:where()` to make the shared rules weaker than any module rule, which would take the reset into a layer too, and the reset holds rules (the focus ring, the buttons) that modules beat by coming later; the order of the imports does the same with nothing new. Rejected: size variants as shared classes (`icon-tile-md`) before he has said which sizes are meant. What it costs: the look of a card is now read in two files, and a change to `.card` reaches eight places at once, which is the point and the risk. [It ends the rejection of shared classes in the entries of 2026-12-09 and 2026-10-07 below.]

**The repo stays public: GitHub Pages serves the site from it.**
The repo was made private for a few minutes that day, on the belief that it already was. GitHub removed the Pages site with it: the deploy of the next push failed with "Not Found", and the site answered 404. Making the repo public again did not bring Pages back: it was enabled again with the workflow as its source, and the failed deploy was run again. Kevin's choice was to put it back public. The other ways out were a GitHub plan that serves Pages from a private repo, or another host, which changes how the site is deployed. What it costs: everything in the repo can be read by anyone, which is why what is private stays in `.private/`.

## 2026-12-09

**How the site looks is written once, in `design-artifact/`, and published from there to the design system page; `docs/design.md` keeps only the rules.**
The page was first built as a copy with its source outside the repo, and the same look was then described twice, in `docs/design.md` (3,200 words) and in the page's brand book. Kevin chose to keep the page's source in the repo, as in another project of his: one text, versioned, readable by an agent without the connector. `scripts/design-artifact.mjs` rewrites the token values from the CSS and, with `--check`, says what is behind the last publish, from hashes kept in `synced.json`. Rejected: generating the brand book from `docs/design.md` (two formats for one text); keeping the page's index in the repo (the page writes to it, and an old copy would undo that). Cost: the previews and guidelines are hand-written, so a changed stylesheet is only flagged, not followed; and a pattern is now described outside `docs/`, which `docs/design.md` has to route to.

**The context files were reviewed for one home per fact: code, repo docs, `design-artifact/`, or the Claude Doc.**
Kevin asked for a complete review. The same fact stood in up to six files, ten statements no longer matched the code, and dated history sat in topic files. So: a rule of `AGENTS.md` is not repeated in a topic file; a topic file says what holds today and leaves dates and reasons to `docs/decisions/`; lists that restate the code went; `docs/blog.md` was folded into `todo.md`; the voice of the French and the Spanish joined the English one in `docs/content.md`; a question only Kevin can answer went to the Claude Doc. Cost: a topic file no longer tells its own history, so a "why" takes a second file. Four leftovers the review found in the code were fixed the same day, at Kevin's word: three unused template files deleted, `--shadow-xl` removed (used nowhere; the scale is four levels), two relative imports moved to `@/`, and the domain written once, in `src/constants.ts`.

**What waits on Kevin lives in a Claude Doc, not in `todo.md`; the repo keeps only what the code must do once he has answered.**
Kevin asked for the arrangement his two other projects have: a Claude project beside the repo (`docs/claude-project.md`) and one doc for what a person must decide. It replaces the "Waiting for Kevin" list of `todo.md` (`docs/decisions/content.md`, 2026-11-19), whose first section is now a pointer and the code consequences. Reasons: he can read and tick it from anywhere, a Project session sees it without a push, and it is private where this repo is public, so a question can say what the repo cannot. Cost: an agent without the Claude Docs connector cannot open it and has to ask him; and an answer given in the doc reaches nothing here until a session is told. A `Stop` hook (`.claude/settings.json`) says when `main` is ahead of `origin`, since the Project reads `origin`.

**Type sizes, line heights, letter spacing, weights, control sizes and the two page layers are tokens, each holding a value the site already used; repeated rules stay copies.**
`src/index.css` had tokens for color, spacing, radius, shadow and motion, and none for type, so the 19 stylesheets held about 250 literal sizes, line heights, weights and letter spacings, and nothing said which were the same on purpose. Kevin asked for the design system to be improved as a whole, with no visible change. So a value used in several places became a token, and the stylesheets read it; a value used once (the hero headline, the footer's 0.85rem) stayed a literal. Nothing was rounded: 0.9375rem is `--font-size-body` as it stands. Checked by comparing the box and the computed styles of every element on every page before and after, in both themes at three widths: identical. Rejected, again: shared classes for the content card, the primary button, the icon tile, the pill tabs and the badge, which are copied 2 to 8 times. The decision of 2026-10-07 stands (a shared class is for what every page has), and their differences in size are open questions for Kevin (`docs/claude-project.md`, What waits on Kevin), not accidents to erase in passing. [Kevin chose shared classes on 2026-12-10, entry above; the differences in size are still his to settle.] In the same pass, hover nudges and press effects moved inside `prefers-reduced-motion: no-preference`: six stylesheets only removed the transition, so the arrow still jumped, and three of them cut their color fades too. Cost: a size token says nothing about the element it is for, so two things that share 0.9375rem today are tied until someone unties them.

## 2026-11-23

**Every page in every language is its own copy of the app shell (`portfolio.html`, `fr/about.html`), written by a Vite plugin after the build; `404.html` stays for unknown URLs.**
Deep links answered with a 404 status, so for a crawler only `/` existed. GitHub Pages serves `/portfolio` from `portfolio.html` with a 200, so a copy per page fixes the status with no change to the app, and each copy can carry its own `<html lang>`, title, canonical and `hreflang` links. Rejected for now: real prerendering (React rendered to HTML at build time, then hydrated), which would also put the text in the file but means checking every component for code that needs a browser, for a site Google already reads with JavaScript; folders with `index.html` (`portfolio/index.html`), on which Pages redirects `/portfolio` to `/portfolio/`. What it costs: 23 copies of a 2 KB file, and the text is still not in them. This ends the cost of the entry "Deep links: `BrowserRouter` plus a `404.html` copy" below.

## 2026-11-21

**A published LinkedIn post can have its text replaced by `npm run linkedin:edit`, never its images.**
MQDH moved on hours after its post went out, and Kevin wanted that post rewritten rather than a second one. The script now sends a partial update of the post's text, with the same preview and `--yes` as publishing. LinkedIn changes no image of a published post, through the API or on its own site, so the old screenshot stays; Kevin kept it rather than delete and repost, which loses the likes and comments. What it costs: the new text replaces the whole old one, tags and hashtags included, so people are tagged again by hand.

**LinkedIn posts are published through LinkedIn's API, by `scripts/linkedin.mjs` run on Kevin's device, after he says yes to the preview.**
Kevin wants posts to go out straight from this repo, which reopens the 2026-11-19 entry (now in `superseded.md`). He made a LinkedIn page (`kevjrmy`), only because a LinkedIn developer app must belong to one, and an app with "Share on LinkedIn", which posts to his own profile. The script has no dependencies: it signs in once in the browser (`npm run linkedin:auth`), and publishes a draft folder of the skill (`npm run linkedin:publish`), as a preview first and for real only with `--yes`. The app's keys are in `.env` and the token in `private/linkedin/token.json`, both git-ignored; the site itself still has no environment variables (Vite only exposes `VITE_` ones). Rejected: running it from GitHub Actions (the secret would leave the device, and nothing else needs it there); posting as the company page (the Community Management API needs LinkedIn's review). What it costs: a sign-in in the browser every 2 months, and people still cannot be tagged through the API (basic access gives no one else's id), so they are tagged after, by editing the post on LinkedIn; a company page can be, written `@[Exact Name](urn:li:organization:<id>)`. (First used the same day, for the MQDH post: preview, publish and the post's link all worked; Bladimir was tagged by hand after.)

## 2026-11-19

**The mobile menu is a native modal `<dialog>`.**
It was an `<aside role="dialog" aria-modal="true">` with a hand-written Escape listener and a scroll lock on `<body>`, and its comment promised a focus trap that did not exist: Tab walked out of it into the page behind, and closing it did not return focus to the menu button. `showModal()` gives all of that for free and puts the sheet in the top layer. The page under it can no longer scroll through `overscroll-behavior` on the dialog and its backdrop, the guide's recommendation over locking `<body>` (which shifts the layout and can jump the scroll position); Safari does not honour it on content that does not overflow, which is harmless since the sheet hides the whole page. Rejected: keeping the `<aside>` and writing the focus trap.

**After a navigation, focus moves to the new page, and each page has its own title.**
Before, every page in every language was titled "Kevjrmy", and focus stayed on the link just used: a screen reader said nothing when the page changed. `MainLayout` now sets `document.title` and focuses the `#anchor` target or the `<h1>` (not on the first load, and not on a change of language, which is the same place). A skip link to the same `<h1>` is the first Tab stop. The focused heading gets no ring: it is not a control. Rejected: an `aria-live` announcer, which tells the change without moving the reader to it.

**Reduced motion is handled rule by rule, not by one global switch.**
The global `@media (prefers-reduced-motion: reduce)` rule cut every animation and transition to 0.01ms, which the guide warns against: it stops the color fades too, which are not motion. The few animations it alone was covering are now written inside `@media (prefers-reduced-motion: no-preference)` (page-in, smooth scrolling, the press effect) or stopped in their component's own block (three hover nudges). What it costs: a new animation is not caught by a safety net any more (`docs/styling.md`).

**The font is WOFF2, and the upright face is preloaded.**
The TrueType files were 193 KB and 201 KB and were only requested once the CSS had loaded, after the script. WOFF2 halves them, and the preload starts the download with the HTML. Rejected: `font-size-adjust: from-font`, which the guide suggests against the shift when the font swaps in. It takes the measure of the font already shown, so it changes nothing during the swap; a fixed value would also resize the system monospace of the slash labels and the terminal. With the preload the font is normally there before React first paints.

**The scrollbar is the browser's own width, with a thumb that stands out.**
`scrollbar-width: thin` and the 8px `::-webkit-scrollbar` made a small target, and the thumb was 1.4:1 against its track. Only `scrollbar-color` is left, with `--text-muted` on `--surface-secondary`.


**The dev server uses Vite's default port, 5173.**
Kevin asked to drop the custom port. This replaces the 2026-10-04 choice of port 5180, which existed so a leftover `vite-plugin-pwa` service worker on `localhost:5173` could not serve another project's page. The cost of that port was a number nobody expects, written into the commands and the docs. If that blank page comes back, unregister the service worker for `localhost:5173` in the browser.

## 2026-10-09

**A mark no icon set has goes in a small set of the site's own, `local:`.**
Kevin asked for the Hermes logo on its journey tag. No installed set has it: their `hermes` is a JavaScript engine in one and a brand in the other. The mark is the favicon that ships with Hermes Agent, redrawn from a 116 KB path to 3 KB of polygons, and it sits in `src/icons/local.json`, which the `bundled-icons` plugin reads as one more set. So the tag names its icon as every other does, the build still fails on a name that does not exist, and the day Hermes gets a card its data needs nothing new. Its white tile is kept: the art is black on white, and inverting a face for the dark theme, as the ink logos are, gives a negative. Rejected: the file as shipped (a quarter of the bundle's icons for a 14px mark), an image in `public/` beside the tag (a second way to show a logo), an inline SVG in the page as for the theme switch (that one is drawn in the text color and used once; a brand mark is data), and the `hermes` of the installed sets. What it costs: a redrawn mark has to be redone by hand if the project changes its logo, and the theme switch's note that one icon did not justify this plumbing no longer holds for brand marks.

## 2026-10-07

**Unused code is deleted, not kept for reference, and what every page repeats is written once.**
A cleanup Kevin asked for. Out went the two things kept "for reference" (the `BootSequence` terminal and `AltLayout`), the commented-out lines that pointed at them, the commented blog link of the header, an icon sprite left by the Vite template, the unused `.content` rule and `--font-serif` token, and the 24 static font files beside the two variable ones (1.7 MB that every deploy published and no page requested). Two styles copied from module to module became shared classes in `src/index.css`: the eyebrow (eight copies) and the secondary link button (six), and the tech icon map of the two project views (two copies) became `src/data/techIcons.ts`. The pages were captured before and after, in both themes and at two widths, and are pixel for pixel the same. Not touched, on purpose: the project fields nothing shows yet (`status`, `lang`, `tags`), which are content waiting for a filter, the project types no project uses yet, and the primary buttons, which differ in size from place to place. Rejected: a shared class for every repeated rule, which would trade the one-stylesheet-per-component habit for a second system. [No longer rejected: since 2026-12-10 a look that more than one component has is a shared class, entry above.]

**Claude Code's memory is in the repo, in `.claude/memory/`.**
Kevin's request: a change of device must not lose it. By default it sits under `~/.claude/projects/`, on one machine and under a name made from the path of the checkout. The `autoMemoryDirectory` setting moves it; it wants an absolute path and is not read from the committed settings file, so `scripts/link-memory.mjs` writes it to `.claude/settings.local.json`, which git ignores, and `npm install` runs that script (`prepare`), which makes a fresh clone link itself. Rejected: a symlink from the default location, which depends on that generated name; copying the files into the repo now and then, which is a step to forget. The cost is that memory is now published with the repo, which is public. The one memory there was held a fact Kevin wants kept private, so it was rewritten to state the rule without the fact, and the original went to `.private/`, which is not in git and does not travel; Kevin had it deleted from there the same day, so the status is written nowhere and is asked for when needed. So that the two cannot drift apart, the default location on the first device was emptied and holds one line that points here.

**The context files were reorganised by topic, so that a task reads less.**
Kevin asked for them to be optimised. Three files had grown into catch-alls: the decision log (one chronological file of 5,000 words, read in full to check one topic), `docs/content.md` (who Kevin is, the copy rules, and the whole of the stacks and the AI journey), and `todo.md` (work to do mixed with questions for Kevin). The log became `docs/decisions/`, one file per topic, plus `superseded.md` for what is no longer in force. The stacks and the `/ai` page got `docs/stacks.md` and `docs/ai-journey.md`, which also took their layout notes from `docs/design.md` and their data notes from `docs/architecture.md`. The CSS mechanics left `docs/architecture.md` for `docs/styling.md`, the table of where copy lives moved to `docs/i18n.md`, the list of what the portfolio should cover moved to `docs/projects.md`, and the questions for Kevin moved to `to-confirm.md`. Text was moved as written, apart from references that pointed "above", "below" or to a file that changed. Rejected: folding each decision into its topic file, which would make every task read the history; an index line per decision, which is a second list to keep in step; path-scoped rule files, which only one of the agents used on this repo reads.

## 2026-10-05

**The theme is a `data-theme` attribute on `<html>`, always set, not a media query plus an override.**
Keeping the media query would have meant writing the dark tokens twice, once for the system case and once for the override. The site cannot render without JavaScript anyway, so letting a script resolve the theme costs nothing.

**Dark is the same tokens with second values, not a set of per-component overrides.**
One block in `src/index.css` redefines the color, shadow and texture tokens. To make that enough, raised surfaces were moved from `--surface-primary` to `--surface-elevated` (the two are the same white on the light theme), and the last literal colors were turned into tokens (`--ring-accent`, `--grid-tile`). Rejected: `light-dark()` in every declaration (noisier, newer browser support, and no help for shadows or the grid tile).

**Dark-ink brand logos are inverted with a CSS filter rather than swapped for light variants.**
Swapping needs either two icons in the DOM or JavaScript watching the theme. A filter (`invert` plus a hue rotation that restores colored parts) is one rule; the cost is a hand-kept list of which logos need it, in `src/data/inkLogos.ts`.

## 2026-10-04

**`AGENTS.md` is the single source of agent guidance; `CLAUDE.md` only imports it.**
Several coding agents are used on this repo and most read `AGENTS.md`. One file avoids two copies drifting apart.

**Agent context is split: essentials in `AGENTS.md`, depth in `docs/`.**
`AGENTS.md` is loaded on every task, so it stays short. Topic files are read only when the task needs them.

**Deep links: `BrowserRouter` plus a `404.html` copy of `index.html`.**
Rejected `HashRouter`, which would put `#/` in every URL. The cost is that deep links return a 404 status. Prerendering would remove that cost and has not been done. [Since 2026-11-23 each page has its own HTML file and a 200; `404.html` serves only unknown URLs.]

**Icons are bundled at build time, keeping the string API.**
Previously every icon was fetched from the Iconify API at runtime. A small Vite plugin now extracts the icons used from the `@iconify-json/*` packages. Rejected importing whole icon sets (thousands of icons in the bundle) and rejected switching to per-icon component imports (would have meant rewriting every data array that stores an icon name).

**Page transitions are a CSS enter animation on a re-keyed `<main>`, not the View Transitions API.**
React has no built-in equivalent of Vue's `<Transition>`. React Router can drive the browser's View Transitions API (old page fades out as the new one fades in), but only with its data router (`createBrowserRouter`) and a `viewTransition` prop on every link; this app uses `BrowserRouter`. The other route is an animation library such as Motion. A keyed `<main>` with a CSS animation costs four lines and no dependency, at the price of having no exit animation. [Looked at again on 2026-11-19, with the View Transitions API now in every major browser: still true, since it would mean moving to the data router for a crossfade.]

**The section frame is one global rule, not a per-component border.**
Every page gets it without each stylesheet repeating it, and a new section cannot forget it. The cost is the constraint on top-level sections described in `docs/styling.md`.

## Earlier

Carried over from the original home page spec. Dates were not recorded.

**CSS Modules, no Tailwind.** A stated preference for vanilla CSS with design tokens.

**Lucide dropped from the icon sets in use.** Tabler first, MDI second.
