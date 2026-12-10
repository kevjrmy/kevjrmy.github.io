# Decisions: design

How the site looks and moves: the two references, the hero and its terminal, the header and its navigation, the theme switch, the selected works and their screenshots, and what the resume takes from all this. What the design is today is in `docs/design.md`.

## 2026-12-10

Four choices from one pass over every page, in both themes and at two widths, that Kevin asked for as "work on UX/UI". None was a request of his in those words: each applies a rule the site already had to something it had missed, and all four were shown to him the same day.

**Red words take `--text-accent`: the deeper red of the buttons on the light theme, the brand red on the dark one.**
The contrast of every piece of text was computed on every page. The brand red was still used for words at 12 and 13px: the client label of the selected work, the status of the two main tools on `/ai`, the code of the current language in the switch, and text links on hover (the footer, "Visit site", the info page). That is 3.7:1 on white, under the 4.5:1 the entry of 2026-11-19 set for text; that audit had only dealt with the red under white text. The new token is #e60000 on the light theme (4.8:1 on the page and on a card, 4.6:1 on a band) and #ff2a2a on the dark one (4.8:1 or more), so no new color: each is a red the theme already had. Marks keep `--clr-dark-red`: ticks, slashes, icons, the focus ring, the edge of an invalid field. Rejected: one value for both themes (#e60000 is 3.7:1 on a dark card), darkening the brand red (rejected on 2026-11-19 for the same reason), and grey labels (the red label is the accent of its card). What it costs: on the light theme a red word and a red mark side by side are two slightly different reds, and red text stays off `--surface-tertiary`, where neither value reaches 4.5:1.

**A link or a button answers on `--target-size` at least, 24px under a mouse and 44px under a finger; a small link grows an invisible area and keeps its look.**
Measured at 390px: the footer's language and legal links were 16px high, its two social icons 20px square and 16px apart, "Visit site" and the links of the stack strip 20 and 21px high, all under the 24px of WCAG 2.5.8, and the controls of the mobile bar 40px where a thumb wants 44. Each now carries a pseudo-element centered on it, as large as the token (`docs/styling.md`). Checked by pressing the corners of each area and by comparing every page before and after: no page changed height. The one thing that moved is the pair of social icons, from 16px to 24px apart, so that their two areas touch and do not overlap. Rejected: padding or a minimum height, which would grow the footer's rows and the cards; a shared class, since a shared class is for what every page has (2026-10-07) and this is two lines copied into seven stylesheets; 44px for every pointer, which would make areas overlap in the desktop header, where the controls are 4px apart. What it costs: the area cannot be seen, each of those links gives up its `::after`, and a new neighbour has to be checked against it.

**Headings balance their lines, and paragraphs avoid a last line of one word, on every page.**
Two headings had `text-wrap: balance` (the hero's and the award's); the others broke where the line ran out, so a phone showed "Have a project in / mind?" and "Working with AI since / 2022.". The rule is now global for `h1` to `h3`, with `text-wrap: pretty` for `p` and `li`, and the two local copies are gone. Rejected: adding it heading by heading, which is how two had it and the others did not. What it costs: a balanced heading can break at a hyphen ("SSR & production- / grade apps"), and Firefox ignores `pretty`, at no cost to it.

**The contact form shows its own errors, and the browser's bubble is cancelled.**
On a send with an empty field the browser drew its bubble over the page's own error for the first field, in the browser's language on a French or Spanish page, and a screen reader got both. Each `invalid` event is now cancelled, every invalid field shows its error, and the script moves the focus to the first one once the error is in the page, scrolling the whole field into view: focusing the input alone left its label under the sticky header on a phone. Without JavaScript nothing changes: the browser checks the fields and Formspree answers. Rejected: `novalidate` on the form, which stops the browser checking the fields at all, where the errors are read from its `:user-invalid`. What it costs: the focus is now the script's job, one more thing to keep working.

**The resume's skills are two rows of text, AI then classic, not pills.**
Kevin's request, on seeing the two stacks as two rows of pills, each behind its label: the rows did not line up and looked messy, pills might not be the right form, the AI row should stand out more, and JavaScript with TypeScript, then Laravel with PHP, should each be one entry. The rows now take the form of the resume's language rows: a code as wide as the icons of the sections below ("IA", then `</>`), so both start on the line of the titles under them; Claude Code and Cursor in bold, each with the role the `/ai` page gives it; the classic stack in plain grey on two lines, front end first, WordPress last. Rejected: the word "Classique" as the second code, which widens the column and breaks that line; Kevin kept `</>`.

## 2026-11-23

**Each element gets the surface that fits its role (the Surfaces table, now in `design-artifact/project/README.md`), and only a card that leads somewhere lifts on hover.**
After the shadow scale was reworked, Kevin asked for the next step: a border where a border is right, a shadow, a background step or a mix elsewhere, the right treatment for the right element. An inventory of the 19 stylesheets found the same kind of element treated several ways: icon tiles with or without a background and with two shadow levels, selected tabs without the hairline the header's current page has (so on the dark theme the pill and its track were one step apart), a hero button without the hover shadow its twin has, cards lifting on hover with nothing to click. Now: cards that are not links stay still (Kevin's choice; the services, values and practices cards), icon tiles are flat with a background, selected tabs and filters take the control look, the photo gallery gets the border the other featured panels have, and the skip link floats at the dropdown's level. The hero terminal takes its own shadow instead of `--shadow-xl`: it is dark in both themes, the xl shadow reached about 90px and crossed the frame line under the hero, and on the dark theme the token's lit edge was hidden under its title bar, which now carries it. Rejected: one recipe for every raised thing (the problem this solves), and dropping borders for shadows (they vanish on the dark theme). What it costs: the cards that used to respond to the pointer no longer do. This amends the elevation entry below, which made every card lift.

**Shadows are layered and pulled under the surface, and on the dark theme each level carries a light top edge.**
The old scale was one or two small blurs at 4 to 8% black: against the hairline borders the cards read as outlined, not raised, and a hover from `sm` to `md` barely changed anything. On the dark theme, black on near-black showed nothing at all. Now each level is a contact shadow plus wider ones with a negative spread, darker the higher the level, and the dark theme adds an inset white line at the top edge. The home services cards stopped turning grey on hover (on the dark theme that was darker than the card, so they looked pressed) and lift like every other card. Rejected: moving cards up on hover (the reference does not, and the animation stays conservative), and tinted shadows (the greys stay neutral). What it costs: the resting cards changed little on purpose, so the difference is mostly seen on hover and on the big panels.

## 2026-11-19

**Text and controls meet the WCAG AA contrast minimums in both themes, at the cost of a deeper red on primary buttons.**
An audit against Google's modern web guidance, which Kevin asked to apply, measured: white on the brand red 3.7:1 (2.4:1 on the lighter hover), `--text-muted` 2.5:1 on the light page and 4.0:1 on the dark one, the focus ring (`--clr-medium-red`) 2.4:1 on white, and the keys of the hero terminal 2.7:1. Text needs 4.5:1, a focus ring 3:1. So: primary buttons take `--clr-button-red` (#e60000, 4.8:1) and darken on hover (#cc0000) instead of lightening; `--text-muted` is #707070 on light and #858585 on dark, and `--text-light` steps to #6b6b6b so that it stays the darker of the two; the focus ring is the brand red (3.7:1 light, 5.3:1 dark); the terminal's `--term-faint` is #808080. The brand red is unchanged everywhere it is not under white text (ticks, slashes, the cursor). Rejected: darkening the brand red itself (every red mark of the site would change for the sake of four buttons), and bold or larger button text (the large-text threshold is 24px, or 18.7px bold). What it costs: the light theme's two lightest greys are now close to each other, and the buttons are a slightly different red from the rest of the page.

## 2026-10-09

**The journey on `/ai` takes its rings from the resume.**
Kevin's request: the dots of the journey should take after those of the resume's timeline. They were the red dots of the About timeline, solid with a thin circle around, hollow for the step that has not happened yet. They are now rings, 9px with a 1.5px line and the page color inside: grey for a step that is behind, red for the one still going (Claude Code), dashed grey for "Next". The resume has two states, dark for a job still going and grey for one that has ended; the site has a third, a step still to come, and takes the dashed line its "Learning next" outlines already use. The current ring is red, not dark as on the resume: red is what the site marks "current" with (the tick of the current page, the code of the current language), and it is the only red left in the journey. It is the first thing to travel from the resume to the site, at his request; the rule that the resume is no reason to change the site holds otherwise. What it costs: the two timelines of the site no longer match, the About one keeping its red dots since he asked for the journey only, and the journey is quieter, with one red mark where it had ten.

**The resume takes its look from the site, and the site's red stays on the site.**
Kevin's request: the resume should get its design from the website, with its own fonts kept. Its navy and lavender gave way to the site's greys, its sections got the hairline, its experience became the timeline of the About page, its colored icons became Tabler line icons and its flags became language codes. The site's red signatures were tried on it and he had each one removed: the ticks at the ends of the hairlines ("only for the website"), the slash-command eyebrow above his name, the soft red ring, the red dots of the timeline. A line saying the page was laid out with Claude Code went too: it could be taken for a watermark. What is left of the brand on the resume is the logo, its only color. Rejected: the site's typeface for the body text, tested on one paragraph, which made a fourth font on the page. What it costs: nothing checks the two against each other; the rule is in `docs/content.md`, Facts, and the resume itself is in `private/`, outside git.

## 2026-10-06

**In the hero terminal the command is a plain `whoami`, and the prompt box has a pixel chevron.**
Two requests from Kevin after the green `$`. The slash went: `$ whoami` is what a shell shows, and the slash commands stay in the eyebrows and the headline. The `$` left the prompt box, which is the agent's input and not a shell, for a chevron drawn as five pixels in an inline SVG, 6 by 10 so each pixel is two screen pixels and stays sharp. It kept the green of the `$`: the two are the prompt signs. It is the second pixel mark on the home page, after the slash of the headline.

**A project screenshot is never cropped, and a website keeps its desktop capture on a phone.**
It began as a regression from making the works swipeable: the cards took one height, the image box could grow, and it filled the spare height by cropping the sides of the screenshot. Kevin saw it on Fraichup; eight of the ten projects had it. He then set the rule: Fraichup, Rachel Blot, Ethica and Pickleball Valencia show their desktop screenshot on every device, and the picture must not be cut. On a phone the box is 16:9 again and the spare height goes to the text. The older crop went too: between 768px and about 1150px the side-by-side card had always cut the sides (down to a square at 768px). The card now stays stacked up to 1024px, and beside the text the screenshot is fitted, not cropped. Rejected: a mobile capture for small screens, which he ruled out, and keeping `cover` with a taller card.

**The prompt sign of the hero terminal is a green `$`, not a red `>`.**
Kevin's request, to look more like a real terminal. Both signs changed, the one in the transcript and the one in the prompt box, so the two stay the same glyph. It is the one green on the site and it is local to the terminal's stylesheet; the cursor and "working…" stay red. The space after the sign went from one character to one and a half, since a `$` fills its cell where a `>` did not. In the same change the name moved closer to the command it answers (8px instead of 16px) and got a little more room under it (8px instead of 4px).

**A tab of the selected works crossfades with a direction; it does not scroll the row.**
The first swipeable version jumped on a tab: the old project vanished and the new one rose in. Kevin asked for a better, very smooth transition on phone and desktop. Rejected: a smooth scroll to the chosen project, which is right between neighbours but drags four or five screenshots across the card on a longer jump, and whose speed and easing the browser decides. The crossfade lasts the same whatever the distance. So that the screenshot of a far project is already there when it fades in, all screenshots load at the first sign of interest in the widget (pointer over it, touch, focus) instead of lazily.

**The selected works on the home page can be swiped.**
Kevin asked for it on mobile. The panel used to render the one active project; it now renders every featured project as a slide in a scroll-snap row, and the active one is read back from the scroll position, as the Startup Weekend carousel does. That makes it work with a trackpad on desktop too, at no extra cost. Rejected: listening for touch events and switching on a threshold, which does not follow the finger. The cost: all slides are in the page, so the screenshots after the first load lazily, the slides not in view are `inert`, and every card is as tall as the tallest one.

**About is in the navigation, as the last link.**
It had been left out on purpose and reached only from the homepage About section. Kevin asked for the link. The order is Home, Portfolio, Services, AI, About, then the theme switch and Contact: About comes after the pages that sell, and Contact stays the last and only loud thing in the row. Five links still fit the desktop row from 768px, and the mobile sheet scrolls on a short phone, as it already could.

## 2026-10-05

**The theme switch has one icon in both themes: a custom two-tone disc, not a sun and a moon.**
It started as Tabler's moon and sun. Kevin wanted none of Tabler's suns (`sun`, `sun-high`, `sun-filled`, `brightness-up`, `sun-low`), nor a first custom one (a ring with eight pixel rays), and asked for a duotone circle. A disc beside a literal moon was the weak pairing, one picture and one symbol, so the moon went too. Sun and moon is the more intuitive pair, and Kevin chose the disc knowing it: quieter and his own, at the price of being a symbol visitors read as "theme" rather than "light" or "dark". The label for screen readers still says which theme a click leads to. The disc is one half in the text color and the other at 40% of it, split on a diagonal that echoes the hero slash; both tones come from `currentColor`, so the solid half is light on the dark theme and dark on the light one with no rule of its own. Rejected: an upright split, a ring with one solid half, a bright core in a soft halo (a radio button at 20px), red for one of the tones (the switch must stay quieter than Contact), and turning the disc when the theme changes (it would undo the inversion the colors already give). It is an inline SVG in the header rather than a local icon set wired into the `bundled-icons` plugin: one icon does not justify the plumbing.

**The home hero is at least one screen tall, and the header has a fixed height for it.**
On any screen taller than about 910px the top of the stack marquee showed at the bottom of the first screen, cut off. The hero now takes `100svh` minus `--header-height`, plus half a frame tick so the hairline of the next section is under the fold too. `svh` rather than `dvh`: it is the height on arrival, with the mobile browser bars shown, and it does not change while scrolling. The header used to be as tall as its content (69px on mobile, 69.5px on desktop); it is now held to the token. The room this adds on a tall screen is split above and below the headline and the terminal, which stay together as one group. Rejected: a maximum height for very tall screens (the cut-off marquee would come back there), and fitting the whole marquee above the fold instead (the hero content leaves no room for it on a laptop).

**The slash of the hero headline is drawn as pixels, flat rather than isometric.**
It ties the headline to the logo, which is built from cubes. A solid red staircase was kept over versions shaded with the logo's lighter reds, which turned muddy at phone sizes. It comes from a `::before` with background gradients, so the `/` is no longer in the text of the heading.

**"ai-agents" in the headline went back to the headline's own face, and JetBrains Mono was removed.**
Once the slash was drawn as pixels it carried the slash-command idea by itself, and a second typeface on two words was one signal too many. Nothing else used JetBrains Mono, so its file, `@font-face` and `--font-code` token went with it (about 40 KB less to load).

**The site has a dark theme; the system setting chooses it and a header switch overrides it.**
The site was light only. The first version followed the system through a media query and had no switch; Kevin asked for one the same day. That brought the three costs the first version avoided: a control in the header, a stored preference (now stated on the privacy page), and an inline script before first paint against a flash of the wrong theme.

**The theme switch sits just before Contact on desktop, and beside the menu button on mobile.**
Rejected: after Contact (Contact is meant to be the last thing in the row and the only loud one), inside the mobile menu only (two taps for something that should take one), and the footer (Kevin asked for the header).

**The theme switch has two states, and only a choice against the system is stored.**
Rejected a three-way control (system / light / dark): it needs a menu or a cycling icon to explain a state most visitors never think about. Clearing the stored choice when it matches the system gives the same result, since "follow the system" comes back by itself.

## 2026-10-04

**The laravel.com home page is the design reference, and the site was restyled to it.**
Applied across all pages: the section frame with red ticks, monospace eyebrows (bracketed at first, slash commands since), lighter and tighter headings, left-aligned section intros, two button kinds only, pill tab bars, and the grid texture behind the CTA band. The grey band behind the homepage services section was dropped in favor of the frame. Details in `docs/design.md`.

**Claude Code is the second design inspiration; Laravel stays the main one.**
Kevin wants the site to show that he works the AI way. Claude Code's terminal look supplies accents (slash-command eyebrows, the hero terminal, monospace meta text) while Laravel keeps deciding layout, color, and components. The limits are in `docs/design.md`.

**The homepage project tabs stay on one row and scroll; they do not wrap.**
Nine tabs do not fit the content width. Wrapping onto a second row was tried and rejected. The row scrolls sideways instead, with a fade and a small chevron on the side that hides tabs, and a clicked tab is brought to the center.

**Contact is a button in the navigation, not a link.**
On desktop it is the red button at the end of the row; on mobile it is the full-width button at the bottom of the menu. It gives every page one constant call to action.

**The hero headline ends in `/ai-agents`, in JetBrains Mono with a red slash.** (The typeface was dropped on 2026-10-05; the slash command stays.)
Four pixel fonts (Pixelify Sans, Doto, Silkscreen) and two monospaces (Geist Mono, JetBrains Mono) were tried on the words "AI agents". The slash-command version won because it ties the headline to the slash labels and to the `/whoami` terminal under it. The fonts not kept were removed.

## Earlier

Carried over from the original home page spec. Dates were not recorded.

**`CliPrompt` replaced `BootSequence` in the hero.** The boot-log terminal was kept in the tree for reference until 2026-10-07, when unused code was removed; it is in git history.

**Hero text fades in only (opacity, 300ms, no slide, no delay).** It must not compete with the terminal typewriter, which is the one on-load attention effect.
