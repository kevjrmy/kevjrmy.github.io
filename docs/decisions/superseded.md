# Decisions: superseded

Decisions that are no longer in force, kept for their figures and their reasons. Do not apply them. Each one says, or the entry that replaced it says, what ended it.

- The price entry ended on 2026-10-07, when the services page stopped listing prices (`content.md`).
- The marquee entry ended on 2026-10-06, when the home marquee became a still strip (`stacks.md`).
- The port 5180 entry ended on 2026-11-19, when the dev server went back to Vite's default 5173 (`architecture.md`).
- The entry on posting to LinkedIn by hand ended on 2026-11-21, when posts started going out through LinkedIn's API (`architecture.md`).
- The entry on the CTA band opening WhatsApp ended on 2026-12-09, when LinkedIn became the only contact link and the band started leading to `/contact` (`content.md`).

## 2026-10-04

**The dev server runs on port 5180, not Vite's default 5173.**
Other local projects that use `vite-plugin-pwa` leave a dev service worker registered on `localhost:5173`. It stays active after that project stops and serves its own `index.html` for `/`, so this site showed a blank page with "@vitejs/plugin-react can't detect preamble". A port of its own gives this project an origin no other project's service worker can claim. `strictPort` is on so it never silently falls back to a shared port.

## 2026-10-06

**The services page listed "from" prices, raised twice that day.**
First doubled, then set to figures a friend suggested, with two services left at "Let's talk". The figures are in git history; none is in force, and no price is on the site since 2026-10-07 (`content.md`).

**The marquee repeats its lists instead of adding tools to fill the width.**
Split in two, each row is shorter than a wide screen, and a marquee copy narrower than the screen shows a gap. Padding the AI row with every tool from the journey would have turned "my stack" into "everything I tried".

## 2026-11-19

**LinkedIn posts are drafted by the `/linkedin-post` skill, and Kevin posts them himself.**
The first one (Deissy Olarte's two sites) was posted through Claude in Chrome at Kevin's request: tags and images worked, but LinkedIn's editor made every edit slow, and he finished it by hand faster. Rejected: Claude in Chrome as the default; LinkedIn's API (an app, a token to renew every 60 days, and tagging a person needs an id the basic access does not give); a scheduling tool (one more third party with access to his account); a Playwright script (LinkedIn's terms forbid automating its site). What it costs: a couple of minutes by hand per post. Worth revisiting if he starts posting often.

## Earlier

Carried over from the original home page spec. Dates were not recorded.

**The CTA band opens WhatsApp, not `/contact`.** The original spec had it link to the contact page; the built version goes straight to a WhatsApp chat. The reason was not recorded.
