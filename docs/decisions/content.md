# Decisions: content

What the site says: positioning, voice, services, the terms page, what is on the portfolio. The rules in force are in `docs/content.md`, and in `docs/contact.md` for the contact form and the privacy page.

## 2026-12-10

**The three wordings written on Kevin's behalf on 2026-12-09 have his yes: the Morgates label and excerpt, the SUNspot excerpt, the Video service card.**
They were on the site before he had read them, and waited in the Claude Doc. He approved the three as they stand; the yes was given on the English and covers the French and the Spanish. Nothing on the site changed. What each says and why is in the entries of 2026-12-09 below, and in `stacks.md` for the Video card.

**The device-only folder is `.private/` again.**
Kevin's rule, for all his projects: a folder named `private/` is committed, and only where the repo is private; where the repo is public the folder is `.private/`, gitignored, and stays on the device. This repo is public, so he renamed the folder back, and the ignore rule, the LinkedIn script and skill and the docs followed. It reverses the name of 2026-10-08, not its reason: what is in it still never reaches the repo.

**The resume is in French only.**
Kevin's request: he does not send a resume in Spanish, so the Spanish file is no longer kept and `export-pdf.sh` exports one resume, from `.private/resume/` to `.private/pdf/`. The same day the resume was brought back in step with the site where it had drifted: its muted grey is the site's again, and the keys of its header, which are text, take that grey instead of a fainter one. What it costs: a Spanish-speaking client gets the site in Spanish and no resume.

## 2026-12-09

**LinkedIn is the only contact link, and a form on `/contact` is there for those who don't use it.**
Kevin's words: remove the phone, email and GitHub as contact methods, "just LinkedIn stays", with a custom form for those without a LinkedIn account or who don't want to use it. So WhatsApp, GitHub and the email left the contact page, and the CTA band, which opened WhatsApp, now leads to `/contact` (it replaces the entry of the same name under Earlier, now in `superseded.md`). The email stays on `/info` for the legal notice and the privacy rights, and the GitHub icon stays in the footer as a profile: both his choice. The form posts to Formspree, his choice over Web3Forms (more free messages) and a function of his own on Vercel or Supabase (more to maintain), and over a `mailto:` form, which fails without a mail app. What it costs: the site's first third party that receives visitor data, said on the privacy page, and Formspree's free tier of 50 messages a month.

**Morgates is on the portfolio as upcoming, unlinked, and its copy is vague on purpose.**
Kevin's words: "coming soon, no links", then, on reading the first excerpt, "be more vague". So the card has a capture of its home page and says only that it is a marketplace in three languages built with Claude Code and Laravel: nothing about what it offers, to whom, or how far along it is. Rejected: a link to a test address; detail before he says it is open.

**SUNspot's excerpt ends on the handover.**
Kevin built the MVP for two founders and handed it over; the live app is no longer his work. The excerpt is in the past tense and says nothing about what the app does today or where the project goes. It keeps the label "Startup MVP" and no link.

## 2026-12-04

**Le Petit Cours is shown in English.**
Its excerpt names English speakers since the course opened to them, so its screenshot was recaptured in English (its home and a model lesson), in a phone frame drawn in code so that a recapture matches the last one.

**The About page's headline is "Built with agents. Crafted by me."**
It says how Kevin works rather than labelling the page, and `docs/content.md` uses it as an example of the voice.

## 2026-11-21

**Projects that are not online yet go in a "Coming soon" group below the portfolio grid, unlinked, and Marcas Que Dejan Huellas is the first.**
Kevin wanted the new MQDH (a Next.js platform for entrepreneurs in Valencia, built with Claude Code for Bladimir Morales) on the site before a LinkedIn post about it, while marcasquedejanhuellas.com does not serve it yet. Its card has a screenshot of the coming-soon page and no link: `mqdh.vercel.app` is only for testing. The group sits below the grid, outside the filters, with the anchor `#upcoming` that a post can link to, and it is not on the homepage tabs, which stay delivered work. Its copy says only what the coming-soon page says publicly; the product brief, in a private repo, stays out. Rejected: linking the test deployment; a homepage tab; a badge on a card inside the main grid, which would mix it with delivered work. What it costs: when the site goes live, the entry moves to `live` with its link and a new screenshot (`docs/projects.md`). (The same evening the test deployment became a home page opening in stages, interviews first: the screenshot and the excerpt followed, and the card stayed upcoming.)

## 2026-11-19

**Deissy Olarte's two sites are on the portfolio while still in progress, fourth and fifth.**
Kevin asked for turesiliencia.org (her non-profit association, Next.js, Spanish and English) and turesiliencia.com (her personal site, Astro with a blog in Sanity), both built with Claude Code, unfinished and already live, and then for them to go above Pickleball Valencia. They take `status: 'wip'`, which nothing displays, so each excerpt ends "and still in progress" (`docs/projects.md`). Their copy says only what the two sites say publicly: the notes kept about that client are private, outside this repo. Rejected: waiting until they are finished, which would hide two of his most recent Claude Code projects; one card for both, when they are two sites with two stacks and two voices. What it costs: two excerpts to update when the sites are done, and twelve tabs on the homepage.

**Kevin is presented as based on the French Riviera, near Antibes, and `/info` opens with a legal notice under French law.**
He moved back to France from Valencia. The site says "French Riviera, near Antibes" ("Côte d'Azur, près d'Antibes", "Costa Azul, cerca de Antibes"), his choice among three wordings; the Valencia clients and the Startup Weekend stay as they are, being past work, and the privacy page now names France's CNIL instead of Spain's AEPD. French law (LCEN) expects a professional site to give its publisher's identity. Asked twice, he chose a notice with his name, his area (the same wording as the rest of the site), his email and the host, and no street address or registration number for now; those are added if and when he gives them, and nothing about his status is written in the repo. Rejected: keeping Valencia, which would now be untrue, and a wording that keeps Valencia as a past ("after five years in Valencia").

**`to-confirm.md` is gone: questions for Kevin are asked in the session, and what he leaves open waits in `todo.md`.**
It had grown to a dozen items, some from October, because nothing made anyone go through it. He answered all of them in one session on 2026-11-19, and asked for the file to go. Rejected: keeping it as an empty template, which is how it filled up the first time. [Since 2026-12-09 what he leaves open waits in a Claude Doc, not in `todo.md`: `docs/decisions/architecture.md`.]
## 2026-10-08

**The resume is not on the site, and its folder is not in the repo.**
Kevin's request: the resume is for him to send, not for a visitor to download, so the site has no resume page and no PDF in `public/`. It is in `private/`, which sits beside the site so that a change to one prompts a check of the other, and which git ignores: the repo is public and a resume carries a phone number. The folder began the day as `resume/` at the root with an ignore rule of its own, and was merged with the ignored `.private/` so that everything kept off the repo is in one place; Kevin then renamed that folder `private/`, without the dot, and the ignore rule followed. The site covers his development and consulting work only; the resumes may be broader, so they are not expected to match it line for line. Rejected: a `/resume` page built from the site's data, with the PDFs exported from it, which was proposed and which he turned down; and an English resume, which he does not want. What it costs: the folder does not follow to another device, and nothing but the note in `docs/content.md` keeps the two in step.

## 2026-10-07

**No em dash on the site.**
Kevin's request. There were about thirty, all in the English copy (the project excerpts and their alt texts, the About lead and timeline, the "opens in a new tab" labels) plus two in the layout: the footer line and the title bar of the hero terminal. Each sentence was rewritten with a colon, a comma or a full stop, not swapped for a hyphen; the two layout ones took the middle dot the site already uses between short labels. The French and Spanish had been written without any. Comments in the code keep theirs: they are not on the site.

**The services page lists no prices and has one call to action.**
Kevin's request: the page is not a price publication but an invitation to contact him, so that a client can share a project, an idea, a business, a task or a gig. Every figure went, and so did the "Let's talk" that two services showed in place of one: he did not want a contact prompt on each card either, only one for all the services. That one is the band under the grid, with copy of its own on this page; the "Get in touch" button in the page header went with the prices, since it made two. The terms on `/info` now say that nothing is listed and each job is quoted after a conversation. This ended the three price entries of 2026-10-06 (the friend's figures, the doubling, no "+ VAT"), which are now in `superseded.md`: the last figures are kept there in case prices come back. Rejected: "on request" or "Let's talk" on every card, which is the same prompt eight times.

## 2026-10-04

**The site is positioned AI-first; WordPress moves to the back.**
The work shifted from WordPress to building with AI agents while this site was being made. WordPress stays for history and for clients who still need it, but last in every list and never in a highlighted spot. The wording rules are in `docs/content.md`, Positioning; the tool list is in `docs/stacks.md`.

**The AI service is called "AI Automation", not "AI Integration".**
The reference case (Limpiezas El Imperio) replaced a hand-filled spreadsheet with a custom app built with AI agents; no AI model runs inside the client's software. "Integration" would promise that. See `docs/content.md`, Services.

**The terms and privacy page is short and plain, and does not list a tax ID or postal address.**
Same choice as on a client's site. Spanish law (LSSI) normally expects a site that offers paid services to identify its owner more fully; this was noted as a question for Kevin. [Answered 2026-11-19: he now works from France, so the question is French law's; see the entry of that day.]

**Marcas que dejan huellas was taken off the portfolio rather than shown without a working link or image.**
Its domain expired. [Back since 2026-11-21, rebuilt, as the first upcoming project: above.]
