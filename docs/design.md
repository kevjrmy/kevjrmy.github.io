# Design

The look and feel the site is aiming for. The tokens themselves are in `src/index.css`; this file is the intent behind them. A browsable copy of the system (tokens in both themes, type, the main components) is kept as a design system page on claude.ai, built from this repo on 2026-12-09 (`docs/claude-project.md`): the code is the source, and the page is rebuilt from it, never the other way.

## Reference

The visual reference is the laravel.com home page, as it is live: no capture of it is kept with the project (the one there was went on 2026-10-07). When a design question comes up, the answer is "what does the reference do". Its vocabulary, as applied here:

- **Section frame.** Sections are separated by a full-width hairline with a small red tick at each end, against the edges of the page. No alternating colored bands needed to tell sections apart. Implemented once, in `src/index.css` (see `docs/styling.md`).
- **Display headings.** Hero and CTA headings are large, weight 400, very tight tracking (-0.045em), centered. Section and page headings are weight 500, tracking around -0.03em, left-aligned.
- **Eyebrows.** Styled as a slash command typed into a CLI agent: monospace, lowercase, grey, with a red `/` in front, as in `/about me`. The slash comes from `::before`, not from the text. One shared class, `eyebrow` (`docs/styling.md`). This one comes from Claude Code, not from Laravel, whose labels are bracketed and uppercase.
- **Buttons.** Two kinds only. Primary: solid red, white text, medium radius, with an arrow. Its red is a deeper one than the brand red, `--clr-button-red`, and it darkens on hover (`--clr-button-red-hover`): white text on the brand red reads at 3.7:1, under the 4.5:1 that text needs. Secondary: white, hairline border, faint shadow; when it leads somewhere it carries a red up-right arrow (the shared class `button-secondary`, `docs/styling.md`). No pill buttons, no tinted buttons.
- **Pill tab bar.** Tabs and filters sit in a rounded track; the active one is a raised white pill with a hairline, the look of the header's current page. No underlines. Always a single row. When the tabs do not fit, the track scrolls sideways, the side with hidden tabs fades out, and a clicked tab is brought to the center, which reveals its neighbours. A small round chevron also appears on that side, except on touch phones, where the row is swiped.
- **Selected work.** The projects under the tab bar are one swipeable row inside the card: on a phone a swipe moves to the next project, one per swipe, and the tab bar follows. The card itself stays put and keeps one height for every project, so the page does not jump. Its screenshot is always shown whole, never cropped (`docs/projects.md`, Screenshots); the text sits under it below 1024px and beside it from there. A swipe slides, following the finger. A tab crossfades instead of scrolling past every project in between: the project in view fades out and drifts a little towards the side it is left on (140ms), then the chosen one fades in from the side it sits on (`--duration-slow`). Opacity and transform only, so it is smooth on a phone too, and the direction tells where in the row the project is. Same mechanism as the photo carousel (scroll-snap), no library.
- **Cards.** White, hairline border, large radius, soft shadow. A featured card can take a soft red ring (the featured-works panel).
- **Elevation.** Five shadow levels, `--shadow-xs` to `--shadow-xl`, each one higher off the page: controls `xs`, cards `sm`, a hovered clickable card `md`, photos, dropdowns and featured panels `lg`. Each level is layers, a tight contact shadow and softer ones that reach further down, pulled under the surface so they do not halo its sides. Only a card that leads somewhere lifts on hover (the portfolio cards): it goes one level up and its border darkens; it does not change color, which would read as pressed, and it does not move. A card that is not a link stays still, since a lift promises a click.
- **Surfaces.** A shadow is not the answer everywhere: each element gets the treatment that fits its role, sometimes one, sometimes a mix.

  | Role | Treatment | Why |
  |---|---|---|
  | Section band | background step (`--surface-secondary`) only | A zone, not an object |
  | Separator in a list | hairline, `--border-light` (`--border-default` on a band, where the light one vanishes) | Divides without raising |
  | Content card | `--surface-elevated`, `--border-default`, `--shadow-sm`; still unless it is a link | Sits on the page |
  | Clickable card | the same, then `--border-strong` and `--shadow-md` on hover | The lift is the promise of a click |
  | Featured panel (the featured work, the Startup Weekend photos, the main tools of `/ai`) | ring first, then border, then `--shadow-lg` | The one thing to look at in its section |
  | Control (secondary button, current nav pill, selected tab or filter) | `--surface-elevated`, `--border-default`, `--shadow-xs`; hover `--border-strong` and `--shadow-sm` | Pressable; the border holds the edge on the dark theme, where shadows fade. The tab bar's chevron floats over the track, so it sits a level higher (`sm`, `md` on hover) |
  | Primary button | solid red, no border, no shadow | The color is its weight |
  | Quiet control (icon buttons, nav links, list rows of the language menu) | transparent, `--surface-tertiary` on hover | Chrome, not objects |
  | Icon tile | `--clr-light-red` border on `--surface-elevated`, no shadow | A mark inside a card or a row: elevation inside elevation is noise |
  | Inline tag (badge, chip, `code`) | a tint, with a hairline for badges and chips, no shadow | Part of the line of text |
  | Input (the prompt box of the hero terminal) | border only | An input is outlined |
  | Floating overlay (language menu, skip link) | `--surface-elevated`, border, `--shadow-lg` | Above everything; the shadow carries the height |

  The hero terminal is its own case: dark in both themes, it takes its own shadow (see Direction).
- **Grid texture.** The faint isometric tile appears behind the two centered moments: the hero and the CTA band.
- **Navigation.** Desktop: links are quiet pills that grey on hover, the current page is a raised white pill (the secondary-button look), then the two switches, language and theme, and Contact is the one primary red button at the end. Mobile: the top bar holds the logo, the two switches and the menu button; the menu is a full-screen sheet whose top row matches the header exactly, with large display-type rows separated by hairlines, a red tick on the current page (the section-frame tick), and Contact as a full-width primary button at the bottom. The sheet fades in and its rows rise in a short stagger.
- **Language switch.** As quiet as the theme switch beside it: the code of the language being read (`EN`, `FR`, `ES`) in monospace capitals with a small chevron, no border, grey until hovered. It opens a small raised list (`--surface-elevated`, hairline, shadow) of the three languages, each with its code in front; the code of the current one is red. Codes, not flags (`docs/i18n.md`). The footer repeats the three names on one centered line, separated by middle dots, the current one darker. The row has to hold five links, both switches and Contact from 768px in every language: check it with the French and Spanish labels when a link is added.
- **Sticky header.** Solid white at the top of the page. Once the page scrolls it turns translucent with a backdrop blur, over a slow fade (`--duration-slow`). No shadow, no height change.
- **Photo carousel.** One slide per view in a rounded card, thin white chevrons on the sides, a caption over a bottom fade with a monospace place-and-date line. Taken from the events block above the reference's footer; used for the Startup Weekend section.
- **Checklist.** Short facts with a red check mark, as in the reference's feature sections.
- **One dark element** (on the light theme). The hero terminal, as the reference has its dark testimonial cards.

Not taken from the reference: testimonials, newsletter form, multi-column footer, logo wall of clients. The site has no content for them.

## Second inspiration: Claude Code

Claude Code's terminal interface is the second source, after Laravel. Laravel decides layout, spacing, color, type, and components. Claude Code supplies the terminal accent that says "this developer works with an AI agent", in small doses.

Taken from it so far:

- Eyebrows written as slash commands: `/about me`, `/services`.
- The hero terminal, laid out as a Claude Code session: the command, a plain `whoami` with no slash, is typed in a bordered prompt box at the bottom after a small pixel chevron, moves up into the transcript when sent, where it stands after a shell's `$`, the answer prints line by line, and a second prompt ("ready to build") is then typed into the box and left there with the cursor after it. Its title bar carries the Claude Code mascot. The whole session stays in English in every language, as a real terminal would (Kevin's choice, 2026-11-19), and a change of language does not replay it.
- Monospace for small meta text: captions' place and date, counters, years, and the language code of the header switch (`EN`, `FR`, `ES`: codes, not flags, `docs/i18n.md`).
- Claude Code named on the page, with its mascot icon, in the home stack strip, the toolkit, and project badges (`docs/stacks.md`).
- A status line of short facts under the intro of the `/ai` page (`since 2022`, `main agent Claude Code`): monospace, grey keys, no box around it.

What else it offers, when a new element needs a voice: prompt lines, terse lowercase labels, status-line rows of short facts, plain monospace panels.

Limits, so it stays an accent:

- Red remains the only accent color. Claude's orange appears only inside its own logo, and green only on the two prompt signs of the hero terminal (the `$` and the pixel chevron).
- One blinking cursor on the site, in the hero terminal.
- The hero terminal stays the one dark element. Do not turn other sections into terminal windows.
- When the two sources disagree, Laravel wins.

## Direction

- Inspiration: laravel.com first (see Reference), Claude Code second (see above), and nextjs.org. Clean, modern, professional.
- Minimalist and elegant, with a warm and welcoming tone.
- Soft colors, generous whitespace, friendly and readable typography.
- Two themes, light and dark: the visitor's system setting decides, and a switch in the header overrides it (see Dark theme). Light is the one the design was drawn in.
- Red is the single accent (`--clr-dark-red`, `--clr-medium-red`, `--clr-light-red`, and the deeper `--clr-button-red` of primary buttons), on neutral greys.
- Contrast: text is 4.5:1 or more on its background in both themes, the greys included (`--text-light`, `--text-muted`), and the focus ring (the brand red) is 3:1 or more. A new color is checked against both pages before it ships.
- Typeface: Instrument Sans, self-hosted from `public/fonts/`.
- The hero headline ends in `/ai-agents`, a slash command set in the same face as the rest of the headline. What marks it is the red slash, which is not a glyph: it is drawn in CSS as four pixels climbing a staircase, a flat echo of the cubes of the logo. It was the only pixelated mark on the page until the prompt box of the hero terminal got a pixel chevron; the eyebrow slashes stay typed.
- Monospace is `--font-mono`, the visitor's system monospace. No code font is loaded.
- The hero terminal (`CliPrompt`) is the one deliberately dark element. Its palette is neutral near-black, the site red for the cursor, and one green for its two prompt signs: the `$` before the sent command, as in a real shell, and the chevron of the prompt box, drawn as five pixels; the colors are defined locally in its stylesheet, not in the global tokens. It gets the same soft red ring as the featured cards. Its surface is its own too, the same in both themes since the window is always dark: a hairline edge, a shadow shorter and denser than `--shadow-xl`, as under a dark object, that stays clear of the frame line under the hero, and a faint light along the top of its title bar, as a raised dark surface catches it. On the dark page the shadow does not show, and the edge and the lit title bar carry the window.
- Body copy under headings is grey (`--text-light`), not black.
- The home hero ends at the fold. On a screen taller than its content it grows to fill the first screen, with the headline and the terminal centered in it as one group, so the stack strip starts under the fold and never shows cut off (nor does its frame line). On a screen shorter than its content (most phones) it keeps its natural height and the terminal runs past the fold.

## Dark theme

Some visitors have their system in dark mode, and the site follows it. A switch in the header lets anyone pick the other theme.

- **The switch.** A quiet icon button with one icon for both themes: a disc in two tones, not a sun and a moon. On desktop it sits after the nav links and the language switch, just before Contact, so Contact stays the last and only loud thing in the row. On mobile it sits beside the menu button, after the language switch, and again in the menu sheet, whose top row has to match the header. It is not a nav link and not a second primary button: no border, no label. The disc is drawn for the site: a circle in two tones of the text color, split on a diagonal that climbs like the hero slash. Its solid half is the tone a click leads to, light on the dark theme and dark on the light one, which happens by itself since both tones come from the text color. Keep it that quiet: tones of one color, no red.
- **What it remembers.** Only a choice that goes against the system setting is saved. Switching back to what the system says forgets it, and the site follows the system again, including when the system changes on its own at night.

- It is the same design with the tokens swapped, not a second design. Layout, type, spacing and components do not change.
- Neutral near-black page (`#0a0a0a`), light grey text, the same red. No blue or tinted greys.
- Depth is reversed. On the light theme a card is the page color lifted by a shadow; on a dark page a shadow shows nothing, so raised surfaces are a step lighter than the page instead (`--surface-elevated`). Bands and tracks (`--surface-secondary`) sit between the two. The shadow tokens add a faint white line along the top edge (an inset shadow), brighter the higher the level, as a raised surface catches the light: it is what shows a hovered card rising there.
- `--clr-dark-red` and `--clr-medium-red` are the same in both themes. `--clr-light-red` is the faintest tint, so on the dark theme it becomes a deep red: it is the hairline around icon tiles and the text selection color, not a "light" color there.
- `--text-inverse` stays white in both themes: it is text on a red button or over a photo, not the opposite of the page.
- The hero terminal keeps its own palette and is no longer the only dark thing; there it reads as one more raised panel, marked by its red ring.
- Screenshots and photos are shown as they are, not dimmed.
- Brand logos keep their colors. The few drawn in dark ink (Cursor, Codex, Grok, Express and so on) are inverted so they stay visible; the list is in `src/data/inkLogos.ts`.

Checking a change: use the header switch.

## The resume

Kevin's resume is not part of the site (`docs/content.md`, Facts), but it is drawn from it, so that the two read as the same person's. What it takes: the neutral greys, the hairline between sections, the timeline of the About page (dates, a rule, a mark per entry, the entry), small line icons from Tabler, and the languages by their code, not a flag. What stays on the site only: the red, in all its forms (the ticks of the section frame, the slash of the eyebrows, the ring of the featured panels), and the typeface. The resume keeps three fonts of its own, and the logo is the only color on it.

So a change to one of the things it takes is a reason to look at the resume, and nothing on the resume is a reason to change the site, unless Kevin asks for it. He did once: the rings of the journey on `/ai` come from the resume's timeline (`docs/stacks.md`, Journey rings), with the site's red where the resume has its dark ring. The timeline of the About page keeps its red dots. Its files and its own notes are in `private/`, which is not in git.

## The two stacks and the AI page

The layout of the home strip, the About toolkit, the `/ai` cards and the journey tags is in `docs/stacks.md`, with the rules for what they show.

## Animation

Conservative by default: subtle signals, not theatrical entrances.

- The hero typewriter is the one on-load attention effect. Hero text only fades in (opacity, 300ms, no slide, no delay) so it does not compete.
- Scroll reveals use a one-shot `IntersectionObserver` that adds a class. Stagger comes from a `--card-delay` custom property set inline per card.
- Page transition: on every navigation the new page fades in and rises 8px over 250ms. Enter only; the old page does not animate out.
- Prefer CSS animations over JS-driven ones.
- Everything must respect `prefers-reduced-motion`, rule by rule: there is no global switch (`docs/styling.md`). Movement stops; color fades stay. Elements that start hidden need their own visible fallback.

## Implementation habits

- Prefer CSS-only and pseudo-element solutions over extra DOM nodes. The hero grid background is a single `::before` with an SVG data URI and a composed mask.
- Mobile-first: write the small-screen layout, then widen at 640px, 768px, and 1024px.

## Avoid

- Stock photos.
- Long paragraphs above the fold.
- More than one primary button in the same section. The red Contact button in the header is the one that is always there; each section adds at most one of its own. The services page goes further and has one for the whole page, under the cards (`docs/content.md`, Services).
- Em dashes, in copy and in the layout alike. Between two short labels the separator is the middle dot (`docs/content.md`, Voice).
- Listing every technology known: pick the 5 or 6 that matter most. The journey on the `/ai` page is the exception, since it is a history and not a skills list: its tools are small tags, never cards.
