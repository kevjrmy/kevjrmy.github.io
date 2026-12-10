# Contact and privacy

How a visitor reaches Kevin, how the contact form works, and what the site promises about the data it handles. The two go together: the form is the one place where the site receives anything from a visitor, and the privacy page has to say so. What the rest of the copy says is `docs/content.md`; how the form looks in each state is `design-artifact/project/components/Form/README.md`.

## Contact

LinkedIn is the only contact link, and the contact page's form is for those who don't use it. No phone, WhatsApp or email is offered as a way to reach Kevin. The email stays on `/info`, where the legal notice and the privacy rights need it, and GitHub stays in the footer as a profile, not a channel. Every call to action leads to `/contact`: the header's button, the hero's and the CTA band's.

- The form posts to Formspree, which emails each message to Kevin. Its endpoint, with the form id (public by design), is `FORM_ENDPOINT` at the top of `src/pages/contact/Contact.tsx`. Formspree's own settings decide where the email goes, so the address is not in the code. reCAPTCHA stays off in those settings: it blocks a form posted from script. Spam is caught by Formspree's honeypot field, `_gotcha`.
- A sent message is confirmed in place of the form, in the same card and at its height: it thanks the visitor by name and shows the address the reply will go to, so a typo can be caught. Focus moves to its heading. A failed send keeps what was typed and says so above the button.
- The page promises a reply within 24 hours, as the home About section does (`replies`): if that changes, change both, in the three languages.
- Errors show only once the visitor has left a field or tried to send, from the same state as `aria-invalid`, and an error the visitor meets on leaving a field is announced through one polite live region (the `modern-web-guidance` guides `forms` and `accessible-error-announcement`). A send stopped by an invalid field shows each field's own error and moves the focus to the first: the browser's bubble is cancelled, since it covered that error and spoke the browser's language, not the page's. How the form looks in each state is `design-artifact/project/components/Form/README.md`.
- The LinkedIn address, the GitHub profile and the email are the same in every language, so they are not in the messages: they are hard-coded in the components that show them (the contact page, the footer, the info page). Search for the old value and change every one together.

## Privacy page

`/info` states that the site uses no cookies, analytics, accounts, or third-party fonts, icons, or scripts; that the contact form is delivered by Formspree, in the United States, with a link to its privacy policy; and that the one thing it saves in the browser is the light or dark choice made with the header switch (`localStorage`, key `theme`). That is true today. Adding any of those (an analytics script, a second service that receives what a visitor types, a font or icon loaded from a CDN, anything else saved in the browser) makes the page wrong: update the `info` section of the three message files in the same change, and its "Last updated" line. The language is not saved in the browser: it is in the URL (`docs/i18n.md`), and it has to stay that way for the page to stay true.

The page opens with a legal notice (`#legal`), what French law (LCEN) asks of a professional site: publisher (Kevin's name), location ("French Riviera, near Antibes, France", nothing more precise), contact (his email) and host (GitHub, Inc., with its public address). It has no street address and no registration number: Kevin's choice on 2026-11-19, until he gives them. His business status stays out of the repo (`.claude/memory/`).

The page is translated, and the English version prevails: each language says so under the date (Kevin's choice, 2026-11-19). The link to GitHub's privacy statement goes to GitHub's English version in every language, and the French and Spanish link text says so.
