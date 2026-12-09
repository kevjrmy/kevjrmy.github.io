The hero terminal: a Claude Code session that answers `whoami`. It is the one deliberately dark element of the site, the same in both themes. Hand-written from `src/components/Home/CliPrompt/CliPrompt.module.css`; this preview shows it at rest, the site types it once on load.

- Its palette is its own (`term-bg`, `term-bar`, `term-text`, `term-muted`, `term-faint`, `term-edge`, `term-dot`), with the site red for the cursor and one green, `term-green`, for the two prompt signs: the `$` before the sent command and the pixel chevron of the prompt box.
- Surface: `term-edge` hairline, `radius-xl`, `ring-accent` then `term-shadow`, and a faint light along the top of the title bar.
- The session: the command, a plain `whoami` with no slash, is typed in a bordered prompt box at the bottom, after a small pixel chevron. Sent, it moves up into the transcript, where it stands after a shell's `$`; the answer prints line by line; a second prompt, `ready to build`, is typed into the box and left there with the cursor after it. The title bar carries the Claude Code mascot. A change of language does not replay it.
- Its shadow is shorter and denser than `shadow-lg`, as under a dark object, and stays clear of the frame line under the hero. On the dark page the shadow does not show: the edge and the lit title bar carry the window.
- Type: `font-mono` at `font-size-sm`, `leading-relaxed`. The whole session stays in English in every language.
- One per site. Do not turn other sections into terminal windows, and do not add a second blinking cursor.
- You provide nothing: its lines are facts about Kevin, kept in the component.
