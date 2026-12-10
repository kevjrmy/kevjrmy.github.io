The portfolio of Kevin Jeremy Gautier, a full-stack developer who builds with AI agents, Claude Code first. Clean, fast, warm and plain: neutral greys, one red, one typeface, and a small terminal accent that says how the work is done. The site's code is the source of this system; when the two disagree, the code is right.

Two references. The laravel.com home page decides layout, spacing, color, type and components: when a design question comes up, the answer is what it does. Claude Code's terminal interface supplies the accent, in small doses. Not taken from the first: testimonials, a newsletter form, a multi-column footer, a wall of client logos. The site has no content for them.

## Content

- First person, direct, plain words. Short sentences.
- A heading says something, it does not label: "Built with agents. Crafted by me.", "No ghost clients".
- Confident without selling. The reference line: "no commitment, no pitch, just a conversation".
- Write "Claude Code" or "AI agents", never a vague "AI tools". The agents write fast; Kevin directs, reviews and answers for the result.
- In any list of tools, projects or services, WordPress goes last.
- No em dash, anywhere, in any language. Use a colon, a comma, a full stop or brackets. Between two short labels, a middle dot: `Laravel · Vue · React`.
- No emoji. Sentence case for copy; eyebrows are lowercase; language codes (`EN`, `FR`, `ES`) are the only capitals set in mono.
- The site is in English, French and Spanish: every sentence exists three times.

## Color

- Red is the single accent. `clr-dark-red` is for marks: the eyebrow slash, icons in tiles, the ticks of the section frame, the focus ring, the edge of an invalid field. It is not a text color on the light theme (3.7:1).
- Red words take `text-accent`: a client label, the status of a main tool, the code of the current language, a text link on hover. It is the button's deeper red on the light theme and the brand red on the dark one, so the words read at 4.5:1 or more in both. Small labels only: no red paragraph, and an error message stays `text-dark` beside a red icon.
- A solid red fill is `clr-button-red`, with `text-inverse` on it, and only on the primary button.
- Everything else is neutral grey, on a white page or a near-black one. No blue, no tinted greys, no gradients. Claude's orange appears only inside its own logo, and green only on the two prompt signs of the terminal.
- Text: `text-dark` for headings and labels, `text-medium` by default, `text-light` for copy under a heading, `text-muted` for mono meta. All four hold 4.5:1 on `surface-primary`, `surface-secondary` and `surface-elevated` in both themes; keep `text-muted` off `surface-tertiary`.

## Surfaces

Each element takes the treatment that fits its role. A shadow is not the answer everywhere.

| Role                                                               | Treatment                                                                                 | Why                                                                        |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Page                                                               | `surface-primary`                                                                         | The ground everything sits on                                              |
| Section band, tab track                                            | `surface-secondary` only                                                                  | A zone, not an object                                                      |
| Separator in a list                                                | `border-light` (`border-default` on a band, where the light one vanishes)                 | Divides without raising                                                    |
| Content card                                                       | `surface-elevated`, `border-default`, `radius-lg`, `shadow-sm`; still unless it is a link | Sits on the page                                                           |
| Clickable card                                                     | the same, then `border-strong` and `shadow-md` on hover                                   | The lift is the promise of a click                                         |
| Featured panel                                                     | `ring-accent` first, then `border-default`, `radius-xl`, `shadow-lg`                      | The one thing to look at in its section                                    |
| Control (secondary button, current nav pill, chosen tab or filter) | `surface-elevated`, `border-default`, `shadow-xs`; hover `border-strong`, `shadow-sm`     | Pressable; the border holds the edge on the dark theme, where shadows fade |
| Primary button                                                     | `clr-button-red`, no border, no shadow                                                    | The color is its weight                                                    |
| Quiet control (icon button, nav link, row of a menu)               | transparent, `surface-tertiary` on hover                                                  | Chrome, not objects                                                        |
| Icon tile                                                          | `clr-light-red` hairline on `surface-elevated`, no shadow                                 | A mark inside a card or a row: elevation inside elevation is noise         |
| Badge, chip, inline code                                           | `surface-tertiary` tint, a hairline for badges and chips, no shadow                       | Part of the line of text                                                   |
| Input (a form field, the prompt box of the terminal)               | border only; on a form field it is `text-muted`, which reaches 3:1 against the card       | An input is outlined                                                       |
| Menu, overlay, skip link                                           | `surface-elevated`, `border-default`, `shadow-lg`                                         | Above everything; the shadow carries the height                            |

A new element takes the row of its role; it does not get a treatment of its own.

## Elevation

- Four shadow levels, `shadow-xs` to `shadow-lg`, each one higher off the page: controls take `shadow-xs`, cards `shadow-sm`, a hovered clickable card `shadow-md`, photos, menus and featured panels `shadow-lg`.
- Each level is layers: a tight contact shadow and softer ones that reach further down, pulled under the surface so they do not halo its sides.
- Only a card that leads somewhere lifts on hover: one level up, and its border darkens. It does not change color, which would read as pressed, and it does not move. A card that is not a link stays still, since a lift promises a click.
- The control that floats over a track (the chevron of the tab bar) sits one level higher than the controls in it.

## Dark theme

- The same design with the tokens swapped: layout, type, spacing and components do not change. The visitor's system decides, and a switch in the header overrides it.
- Depth is reversed. A raised surface is a step lighter than the page (`surface-elevated`), since a shadow shows nothing on near-black. Never put `surface-primary` on something raised.
- Bands and tracks (`surface-secondary`) sit between the page and what is raised.
- The shadow tokens add a faint light along the top edge on the dark theme, brighter the higher the level, as a raised surface catches it: it is what shows a hovered card rising there. Use them as they are.
- `clr-light-red` is the faintest tint, so on the dark theme it is a deep red: the hairline around icon tiles and the text selection, not a light color there. `text-inverse` stays white in both themes: it is text on a red button or over a photo, not the opposite of the page.
- The hero terminal keeps its own palette. On the dark page it is no longer the only dark thing: it reads as one more raised panel, marked by its red edge and the red glow under it.
- Photos and screenshots are shown as they are, not dimmed. Light is the theme the design was drawn in.

## Type

- One family, Instrument Sans (`font-sans`), self-hosted, with its stylistic sets `ss02` and `ss09` on. No font is loaded from a third party.
- `font-mono` is the visitor's system monospace, for the terminal, eyebrows, badges and small meta text (years, counters, place and date).
- Hero and call-to-action headings: `display`, weight 400, very tight, centered. Page titles: `title`. Section headings: `heading`, weight 500. One `h1` per page.
- The hero headline ends in `/ai-agents`, a slash command set in the same face as the rest. Its red slash is not a glyph: it is drawn in CSS as four pixels climbing a staircase, a flat echo of the cubes of the logo. The eyebrow slashes stay typed.
- Copy under a heading is grey (`text-light`), not black. Card titles are `card-title`; long copy is `body` at line height 1.7.
- Sizes come from the `font-size-*` tokens, line heights from `leading-*`, letter spacing from `tracking-*`. Do not round a size to a neighbour.
- A heading balances its lines, so no word is left alone on the last one. A paragraph avoids a last line of one word, where the browser knows how.

## Layout and spacing

- Mobile first. The layout widens at 640px, 768px and 1024px.
- A page is `content-width` wide with `space-lg` at the sides. Prose and the terminal take `measure`; a short centered page takes `measure-narrow`.
- Sections have `space-4xl` above and below, and are separated by the section frame: a hairline with a red tick at each end. No alternating bands, no `border-top`.
- Each section opens with an eyebrow, a heading and one line. Generous whitespace; no long paragraph above the fold.
- Radii: `radius-md` for buttons and tiles, `radius-lg` for cards, `radius-xl` for featured panels and photos, `radius-full` for pills and badges.
- A link or a button answers on `target-size` at least: 24px under a mouse, 44px under a finger. A small link (the footer's, "Visit site", the links of the stack strip) keeps its look and grows an invisible area around it; two such areas may touch, never overlap.

## Motion

- Conservative: subtle signals, no theatrical entrances. Hover fades take `duration-fast`; a new page fades in and rises 8px over `duration-normal`; reveals take `duration-slow`.
- The typing of the hero terminal is the one effect that asks for attention on load, and its cursor is the one thing that blinks. The hero text only fades in (opacity, no slide, no delay), so it does not compete.
- Cards reveal once as they enter the screen, a little after one another. A new page enters; the old one does not animate out.
- Every movement respects `prefers-reduced-motion`: slides, nudges, zooms and reveals stop; color, border and shadow fades stay.

## Icons and imagery

- Icons are Tabler line icons (stroke 2, round caps), then Material Design Icons when Tabler has none. 16 to 18px in buttons, 22px in an icon tile. Not Lucide, not emoji.
- Brand logos keep their own colors. Those drawn in dark ink are inverted on the dark theme.
- The mark is in the Logos assets. No stock photos: only real screenshots of the projects, never cropped, and real photos of events.
- A faint isometric diamond grid sits behind the two centered moments, the hero and the call-to-action band, and nowhere else.

## The Claude Code accent

- Eyebrows written as slash commands, the hero terminal, mono for small meta text, and status-line rows of short facts. Small doses.
- Claude Code is named on the page with its mascot: in the stack strip, the toolkit and the project badges.
- When a new element needs a voice, it offers prompt lines, terse lowercase labels, status-line rows and plain monospace panels.
- The terminal is the one dark element (on the light theme) and there is one of it. When this accent and the main design disagree, the main design wins.

## Avoid

- Stock photos, and long paragraphs above the fold.
- More than one primary button in a section.
- Em dashes, in copy and in the layout alike.
- Listing every technology known: five or six that matter. The journey of the AI page is the exception, since it is a history, and its tools are small tags, never cards.

## Not synced

The previews are hand-written renditions of the site's React components, each named in its guideline with its source file; no component bundle was built. Nine patterns have a guideline and no preview: Navigation, LanguageSwitch, ThemeSwitch, SelectedWork, PhotoCarousel, Checklist, StackStrip, Toolkit and AiStack. Left out of the tokens: `ring-hairline` and the two `ease` curves (they need `var()` or a function, and live in `components/bundle.css`), the grid tile (an image), and the single-use sizes of the hero and call-to-action headings. Not described at all: the footer, the timeline of the About page, the project card of the portfolio page, the left column of the contact page.
