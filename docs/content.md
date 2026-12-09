# Content

Who the site is about, what it says and how it sounds. Where each sentence is written, and how the three languages are served, is `docs/i18n.md`; the tools and the AI page are `docs/stacks.md`.

## Facts

- Kevin Jeremy Gautier, full-stack developer, based on the French Riviera, near Antibes (he was in Valencia, Spain, before, which is why several clients are there). The site says "French Riviera, near Antibes" and nothing more precise.
- Web Developer (Node.js) diploma from OpenClassrooms (RNCP-registered), freelance since 2021.
- Languages: French (native), English C1 (Cambridge), Spanish C1 (DELE).
- Core stack as presented: JavaScript (Node.js, React, TypeScript) and PHP (Laravel), plus Vue.
- The site is in English, French and Spanish, and English is the main one (`docs/i18n.md`). Client work is in French, Spanish, and English.

The site is about Kevin's development and consulting work, and nothing else. His resumes are broader: they may cover work that has no place here, so a line on a resume is not a reason to add it to the site. They are in `private/`, which git ignores: the resume is his to send, and the site neither shows it nor offers it for download. Where the two tell the same fact (those above, the stack, the award, the projects), a change on one side means a check of the other.

The resume also takes its skills from the picks of the stack, and its look from the site: the neutral greys, the hairline between sections, the timeline of the About page, small Tabler line icons, and the languages by their code, not a flag. The red, in all its forms, and the typeface stay on the site only. So a change to one of the things it takes is a reason to look at the resume, and nothing on the resume is a reason to change the site, unless Kevin asks for it. He did once: the rings of the journey on `/ai` come from the resume's timeline, with the site's red where the resume has its dark ring.

## Positioning

AI-first. Since this site was started, Kevin's work has moved from WordPress and hand-written code to building with AI agents, and the site should say so everywhere it describes how he works.

Which tool is shown where, and with what status, is in `docs/stacks.md`.

Rules:

- Write "Claude Code" or "AI agents", not a vague "AI" or "AI tools". The `/ai` page is the one place where plain "AI" is right, because it covers the whole field (images, chat, video, voice), not only agents; its nav label is "AI" for the same reason.
- A project built with Claude Code gets the `Claude Code` badge first in its `stack`.
- The framing: the agents write fast; Kevin directs, reviews, and answers for the result.
- **WordPress is last.** It stays on the site for history and for existing clients who still need it, but it goes at the end of every list (projects, services, toolkit, filters) and never in a highlighted spot such as the homepage service cards.

## Voice

Taken from the copy already on the site. Match it when adding more. The first list holds in the three languages; the two after it are what the French and the Spanish add.

- First person, direct, plain words.
- Short sentences. Headings that say something ("Built with agents. Crafted by me.", "No ghost clients") rather than label a section.
- Confident without being salesy. The CTA line is the reference: "no commitment, no pitch, just a conversation".
- AI agents do the typing; the craft and the responsibility stay with Kevin.
- **No em dash (—), anywhere on the site.** Kevin's rule (2026-10-07), for the three languages, and for alt texts and `aria-label`s as much as for visible text. Write the sentence so it does not need one: a colon before a list or an explanation, a comma for an aside, a full stop for a new idea, brackets for "(opens in a new tab)". Between two short labels (the footer line, the title of the hero terminal, a caption's place and date) the separator is the middle dot `·`.

**French**

- The reader is "vous". "Stack" is feminine ("la stack classique").
- Valencia keeps its Spanish name: "Valencia, en Espagne" where the English says Spain.
- A space before `? ! : ;` and inside `« »` is written `\u00a0` in the file, visibly, so the sign never starts a line on its own.

**Spanish**

- As written in Spain, and the reader is "usted", as in French. "Stack" is masculine ("el stack clásico"). "Portfolio", not "portafolio".

**In both translations**

- "agents IA" and "agentes de IA", never a vague "IA" (Positioning).
- Not translated: product names, the `/ai-agents` command of the headline, the whole hero terminal (its words are in `CliPrompt.tsx`, not in the messages), and "Grand Prize", which is what the certificate reads.
- A person whose gender is not known is written without one: "un membre de l'équipe", "una persona del equipo".
- Longer words must still fit: the header row at 768px (`docs/design.md`), and a label in a narrow column, which may wrap onto two lines rather than lose its meaning. The classic stack's "Hébergement et déploiement" and "Alojamiento y despliegue" are the literal titles, kept at Kevin's choice over shorter ones.

## Services

Two separate lists, edited independently:

- Homepage teaser, 3 cards: `src/components/Home/Services/Services.tsx`, words under `homeServices`.
- Full list: `src/pages/services/Services.tsx`, words under `services`.

A service that appears in both must be kept consistent by hand, in each language.

**No prices, and one call to action.** The services page is not a price list. It is an invitation: the visitor reads what Kevin does, then is asked once, under the cards, to tell him about their project, idea, business, task or gig. So:

- No figure on a card, and no "from", "Let's talk" or "on request" in its place either.
- No button or link on a card, and none in the page header. The one call to action is the band under the grid (`Cta`, with a heading and subline of its own on this page), and it speaks for every service.
- The terms on `/info` say the same thing: nothing is listed, each job is quoted after a conversation.

**AI Automation** is the lead service, first on the services page and on the homepage. What it sells: taking manual, repetitive work (typically a spreadsheet someone fills in by hand) and replacing it with a custom tool, built with AI agents. The reference case is Limpiezas El Imperio: the owner kept his accounts in an Excel workbook he rewrote every month, and it became a full accounting app (the "El Imperio Contabilidad" project).

- It is called "automation", not "integration": nothing in that case plugs an AI model into the client's software. The AI is in how the tool gets built; the tool itself is ordinary software. Do not write that the client's app "uses AI" unless a project really has a model inside it.

**Video** (added 2026-12-04) sells videos for social media and promotion, from the brief to the final cut, made in code with AI agents, in a version for each platform. It comes from Kevin's video studio (`docs/stacks.md`), and the studio is first of all a service he offers: since 2026-12-09 the card is second, right after AI Automation, and names the studio and the kinds of video (reels, app demos, announcements). It still names no video and no client. With nine cards the grid is three across from 1024px, at Kevin's word: four left WordPress alone on a row.

## Contact

LinkedIn is the only contact link, and the contact page's form is for those who don't use it. No phone, WhatsApp or email is offered as a way to reach Kevin. The email stays on `/info`, where the legal notice and the privacy rights need it, and GitHub stays in the footer as a profile, not a channel. Every call to action leads to `/contact`: the header's button, the hero's and the CTA band's.

- The form posts to Formspree, which emails each message to Kevin. Its endpoint, with the form id (public by design), is `FORM_ENDPOINT` at the top of `src/pages/contact/Contact.tsx`. Formspree's own settings decide where the email goes, so the address is not in the code. reCAPTCHA stays off in those settings: it blocks a form posted from script. Spam is caught by Formspree's honeypot field, `_gotcha`.
- Errors show only once the visitor has left a field or tried to send, from the same state as `aria-invalid`, and an error the visitor meets on leaving a field is announced through one polite live region (the `modern-web-guidance` guides `forms` and `accessible-error-announcement`).
- The LinkedIn address, the GitHub profile and the email are the same in every language, so they are not in the messages: they are hard-coded in the components that show them (the contact page, the footer, the info page). Search for the old value and change every one together.

## Privacy page

`/info` states that the site uses no cookies, analytics, accounts, or third-party fonts, icons, or scripts; that the contact form is delivered by Formspree, in the United States, with a link to its privacy policy; and that the one thing it saves in the browser is the light or dark choice made with the header switch (`localStorage`, key `theme`). That is true today. Adding any of those (an analytics script, a second service that receives what a visitor types, a font or icon loaded from a CDN, anything else saved in the browser) makes the page wrong: update the `info` section of the three message files in the same change, and its "Last updated" line. The language is not saved in the browser: it is in the URL (`docs/i18n.md`), and it has to stay that way for the page to stay true.

The page opens with a legal notice (`#legal`), what French law (LCEN) asks of a professional site: publisher (Kevin's name), location ("French Riviera, near Antibes, France", nothing more precise), contact (his email) and host (GitHub, Inc., with its public address). It has no street address and no registration number: Kevin's choice on 2026-11-19, until he gives them. His business status stays out of the repo (`.claude/memory/`).

The page is translated, and the English version prevails: each language says so under the date (Kevin's choice, 2026-11-19). The link to GitHub's privacy statement goes to GitHub's English version in every language, and the French and Spanish link text says so.

## Startup Weekend

Kevin's team, Cuanto Cuesta, won the Grand Prize at Techstars Startup Weekend Valencia in June 2026 (54 hours, team of six). Cuanto Cuesta is price comparison for local services in Spain; its public site is https://cuantocuesta.eu. The homepage has a section for it with a photo carousel.

- Photos are in `public/images/startup-weekend/`, each as `<name>.webp` (1440x960) and `<name>-720.webp`, cropped to 3:2. The originals are not kept with the project: a new crop starts from Kevin's own copies.
- Lead with "1st place": the award's official name, "Grand Prize", does not say on its own that it was a competition or that the team came first. The official name stays in the supporting text, since it is what the certificate in the photos reads.
- Only say about Cuanto Cuesta what its public site says. The project's working notes are private.
