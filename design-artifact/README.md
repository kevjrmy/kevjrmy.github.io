# The design system page, as files

The source of the design system page on claude.ai (`docs/claude-project.md`, The design system page). It says how the site looks; `docs/design.md` keeps the rules a change must not break, and `src/index.css` decides every value.

- `project/` mirrors the page's `project/` folder, path for path. `README.md` is the brand book. Each `components/<Name>/README.md` is a guideline, and seven have a `preview.html`, hand-written with the `kj-` classes of `components/bundle.css`. All of it is written here, by hand, and committed.
- `project/tokens.json` holds every token with a note on its use. Its values are rewritten from `src/index.css` and the terminal's stylesheet by `npm run design:build`; its names and notes are written by hand. A token added to the CSS is added here by hand too, in its family.
- `uploads.json`: the page's two uploads (the logo and the favicon), by the site file each one copies.
- `synced.json`: the version last published, with a hash of every file sent and of every stylesheet a preview was drawn from. `npm run design:check` compares them with the tree and says what is behind.
- Not here: the two font files, published from `public/fonts/`, and the page's index (`project/design-system.json`), which is read from the page at each publish, since the page writes to it.

The brand book's Content section is a summary for the page's readers: `docs/content.md` decides what the copy says and how it sounds.
