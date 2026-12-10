# Styling

How the CSS is put together: the tokens, the two themes, the section frame, the fonts. This file is the mechanics. What a visual change has to respect is `docs/design.md`, and how the site looks is `design-artifact/`.

## The stylesheets

Plain CSS with CSS Modules, one `*.module.css` beside each component.

- `src/index.css` is the design system: color, type, spacing, radius, shadow, easing, size, layer and layout tokens as custom properties on `:root`, plus the reset. A value used in more than one place is a token; a value used once stays written where it is used (the hero headline's size, the terminal's own colors). Do not round a literal to the nearest token: reuse a token only when the value is meant to be the same. Type sizes are `--font-size-*` because `--text-*` is already the text colors. What each token is for is in its comment there and, with both themes' values, in `design-artifact/project/tokens.json`: a new token gets its entry and its note there (`docs/claude-project.md`).
- The dark theme is one `:root[data-theme="dark"]` block right under `:root`, which gives the color, shadow and texture tokens a second value. Component stylesheets hold no dark-mode rules: a color that goes through a token follows the theme by itself, and a literal color does not.
- `data-theme` on `<html>` is always set, to `light` or `dark`, from two places that must agree:
  - An inline script in `index.html` sets it before first paint (the stored choice, else the system setting), so the page never flashes the wrong theme. It has to stay inline and in `<head>`: the app's own script is a deferred module.
  - `src/hooks/useTheme.ts` takes over once React runs: the header switch, the `theme` key in `localStorage`, and a listener that follows the system while no choice is stored. Both read the same key.
- Three things outside the dark block have to be kept in step with it by hand:
  - The `theme-color` meta tags in `index.html` repeat the two `--surface-primary` values (after load, `useTheme.ts` rewrites them from the token itself).
  - The grid tile (`--grid-tile`) is an SVG data URI, which cannot read a custom property, so each theme carries its own copy with the stroke color written in.
  - Brand logos drawn in dark ink are listed in `src/data/inkLogos.ts`; `inkLogoClass()` gives them the global `.ink-logo` class, which inverts them on the dark theme. A new logo that disappears in dark mode goes in that list.
- Two pieces are written once in `src/index.css` and used as plain class names, because every page has them: `eyebrow` (the slash-command label above a heading) and `button-secondary` (the link button with the red arrow). A component adds only where its button sits: ``className={`button-secondary ${styles.cta}`}``. Do not paste them into a module again, and do not add a third shared class for something only two components share (`docs/decisions/architecture.md`).
- Global rules there affect every page. `main > section > h2` (and the `p` right after it) are centered. There is no global `prefers-reduced-motion` rule: one that cuts every duration to zero also cuts the color fades, which are not motion. Each motion is handled where it is written: the page transition, smooth scrolling and the press effect of buttons only exist inside `@media (prefers-reduced-motion: no-preference)`, and each component's own `@media (prefers-reduced-motion: reduce)` block stops its slides, nudges and reveals. A new animation needs one or the other. A hover nudge, a zoom or a press effect is written the first way, with the `transform` inside `no-preference`, nested in its rule: removing only the `transition` leaves a jump. Color, border and shadow fades are not motion and are never switched off.
- `h1` to `h3` balance their lines and `p` and `li` take `text-wrap: pretty`, from `src/index.css`: a module does not set either again.
- A link or a button answers on `--target-size` at least: 24px, and 44px inside `@media (pointer: coarse)`, the one token a media query changes. A control that is smaller on purpose (a footer link, "Visit site", the 40px buttons of the mobile bar) keeps its size and takes the area from a pseudo-element centered on it, written in its own stylesheet: `position: relative` on the control, then `::after { content: ''; position: absolute; inset: min(0px, calc((100% - var(--target-size)) / 2)); }`. The percentage is the control's own size, so the area is never smaller than the control. It takes the control's `::after`, and it must not reach the area of a neighbour: where two controls are closer than that, only `inset-block` grows (the header's desktop row).
- Animations are CSS, not script. A scroll reveal is a one-shot `IntersectionObserver` that adds a class, its stagger a `--card-delay` custom property set inline per card; an element that starts hidden needs its own visible fallback under reduced motion.
- The section frame is global too. Every direct `<section>` child of `<main>` except the first gets a hairline across its full width, with a red tick at each end, at its top, drawn by `main > section + section::after`; `main::after` draws the one under the last section. The ticks are `--frame-tick` high and the line is centered on the section's top edge, so half a tick reaches into the section above. Consequences:
  - A top-level section must be full width, with its `max-width` on an inner wrapper: the line is as wide as the section. Sections that constrain themselves (the hero, and the single sections of the portfolio, contact, and info pages) are fine only because they come first and so draw no line.
  - A top-level section must leave its own `::after` free (use `::before` for decoration, as the hero and the CTA band do) and must not set `overflow: hidden`, or the line is clipped.
  - Do not add `border-top` / `border-bottom` to sections; the frame is the separator.
- Breakpoints are mobile-first `min-width` queries at 640px, 768px, and 1024px. Two more switch at 900px: the home hero, with a `max-width` query in `src/pages/Home.module.css`, and the Startup Weekend section. Three one-offs exist: 480px (the hero buttons), 360px (the stack strip) and `max-width: 800px` (the footer). A media query cannot read a custom property, so these are written as numbers.
- Page width comes from `--content-width` (1100px) and `--content-padding`. A narrow column takes `--measure` (680px: prose, the hero terminal) or `--measure-narrow` (560px: a short centered page).

## Fonts

Self-hosted in `public/fonts/`, with its license file, and declared with `@font-face` at the top of `src/index.css`:

| Token         | Font                                    | Use                                             |
| ------------- | --------------------------------------- | ----------------------------------------------- |
| `--font-sans` | Instrument Sans (variable WOFF2)        | Everything                                      |
| `--font-mono` | The visitor's system monospace, no file | Terminal, slash labels, badges, small meta text |

Adding a font means downloading the file and its license into `public/fonts/`; do not link to Google Fonts or any CDN. Keep only the files the stylesheet loads, as WOFF2: everything in `public/` is deployed. The two variable files and `OFL.txt` are all Instrument Sans needs. The upright one is preloaded from `index.html`, so it arrives with the page rather than after the script: the preload's URL must be exactly the one in `@font-face`, query string included, or the browser fetches the font twice. The italic is declared but nothing uses it, so it is never downloaded.
