# Design

What a visual change has to respect. How the site looks is not described here: it is written once, in `design-artifact/`, and published as the design system page on claude.ai (`docs/claude-project.md`).

| To know                                                             | Read                                                      |
| ------------------------------------------------------------------- | --------------------------------------------------------- |
| Tone, color, surfaces by role, elevation, dark theme, type, motion  | `design-artifact/project/README.md`, the brand book       |
| How one component looks (button, card, tabs, terminal, navigation…) | `design-artifact/project/components/<Name>/README.md`     |
| Every token, with what it is for                                    | `design-artifact/project/tokens.json`, built from the CSS |
| How the CSS is put together                                         | `docs/styling.md`                                         |
| Why a choice was made                                               | `docs/decisions/design.md`                                |

The values are decided by `src/index.css`; when a text and the code disagree, the code is right and the text is fixed.

## The two references

- **laravel.com's home page, as it is live, is the main one.** It decides layout, spacing, color, type and components. No capture of it is kept. When a design question comes up, the answer is "what does the reference do".
- **Claude Code's terminal interface is the accent**: it says "this developer works with an AI agent", in small doses (slash-command eyebrows, the hero terminal, monospace for small meta text). When the two disagree, Laravel wins.

## Before a visual change ships

- Look at it in both themes, with the header switch. Light is the theme the design was drawn in; dark is the same design with the tokens swapped, never a second set of rules.
- A new color is checked against both pages: text at 4.5:1 or more, the greys included, and a focus ring or a meaningful icon at 3:1. Red words take `--text-accent`; `--clr-dark-red` is for marks, and fails as text on the light theme.
- A new link or button is checked for the area it answers on: 24px at least, 44px under a finger. One that is smaller on purpose gets it from `--target-size` (`docs/styling.md`), and its area must not reach a neighbour's.
- A new element takes its surface from the role table of the brand book (Surfaces). It does not get a treatment of its own.
- A link added to the header is checked at 768px with the French and Spanish labels: the row has to hold the links, both switches and Contact in every language.
- A new animation brings its own reduced-motion handling (`docs/styling.md`).
- After a change to a token, to the logo or to something the design system describes, update its guideline in the same change and run `npm run design:check`.

## Limits that are easy to break

- **One of each.** One accent color, red. One dark element on the light theme, the hero terminal: no other section becomes a terminal window. One blinking cursor, in it. One primary button per section at most, the header's Contact being the one that is always there; the services page has one for the whole page (`docs/content.md`, Services).
- **The home hero ends at the fold.** On a screen taller than its content it grows to fill the first screen, with the headline and the terminal centered in it as one group, so the stack strip starts under the fold and never shows cut off, nor does its frame line. On a shorter screen (most phones) it keeps its natural height and the terminal runs past the fold. It relies on `--header-height` (`docs/architecture.md`).
- **The hero terminal** stays in English in every language, and a change of language does not replay it. Its colors are local to its stylesheet, not global tokens.
- **Selected work.** The tabs stay on one row and scroll, never wrap. The card keeps one height for every project, so the page does not jump. A swipe slides, following the finger; a tab crossfades with a direction instead of scrolling past every project in between. Scroll-snap, as in the photo carousel, and no library.
- **A screenshot is never cropped** (`docs/projects.md`, Screenshots).
- **The stack strip does not move.** It replaced a marquee; do not bring motion back to it.
- **Only a card that leads somewhere lifts on hover**, and it neither moves nor changes color.
- **The theme switch saves only a choice that goes against the system.** Switching back to what the system says forgets it, and the site follows the system again, including when it changes on its own at night.
- **The grid texture** sits behind the hero and the call-to-action band, and nowhere else.
