# The two stacks and the AI page

Which tools the site shows, and where. Three views read the same data: the home strip, the About toolkit and the `/ai` page. How each view looks is in `design-artifact/project/components/` (`StackStrip`, `Toolkit`, `AiStack`); the facts and dates behind the journey of `/ai` are in `docs/ai-journey.md`; why each tool is where it is, in `docs/decisions/stacks.md`.

## Two stacks

Kevin presents his stack as two, and the difference is the point: it shows that working with AI agents is a skill of its own, with its own tools, next to the code.

- **AI stack**: the agents and the tools around them. Claude Code goes here.
- **Classic stack**: languages, frameworks and platforms. Node.js goes here.

Every tool belongs to exactly one, and no list on the site mixes the two. "Classic" is Kevin's word for it; keep it.

**Graphics and video are not a stack.** Inkscape, GIMP, DaVinci Resolve, Kdenlive, Remotion and FFmpeg are what Kevin draws and makes video with. They have their own block on the About page, "Graphics & video", under the two stacks, and never go in the AI or the classic stack, nor on the home strip. Remotion and FFmpeg are there for his video studio (a private repo of his): Claude Code writes the videos as code with Remotion and finishes them with FFmpeg, and he reviews every render.

## What each view shows

- **The AI stack is the current three everywhere**: Claude Code, Cursor and Markdown, on the home strip, in the About toolkit, and as the only cards of `/ai`. A tool used before is history: it appears in the journey of `/ai`, with its logo, and nowhere else. A tool still to learn appears only on `/ai`, under "Learning next".
- **The classic group of the home strip is six picks**: Laravel, Vue, React, TypeScript, Node.js, Next.js. WordPress is not one of them.
- **The classic stack of the About page covers what the portfolio shows**: a technology that is a badge on a project belongs in it. Each framework sits beside the one built on it (Vue then Nuxt, React then Next.js). Its groups and their order are Kevin's (`docs/decisions/stacks.md`); a title is his wording ("Android Studio", not "Android").
- **Not to add, at his word**: Leaflet and Filament, although both are in projects of his; WooCommerce and plain JavaScript, which stay project badges only (WordPress and TypeScript stand in for them).
- **`/ai` says that Claude Code is extended** with plugins, skills and connectors, in one line under the cards. It names the three kinds and nothing more: the message is that he uses the ecosystem around the agent, "not a list". Do not name the plugins, skills or connectors one by one.
- **The site lists only what he has used, or says plainly that it is still to learn.** Zapier, n8n and the GitHub Copilot CLI are left out on purpose: he never used them.

## The tools of the AI stack

| Tool                                                            | Status                                                           | On the site                                                                                                                                                                                   |
| --------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code                                                     | `main`: the main agent, used daily                               | Named first, everywhere AI is mentioned. A card with the red glow                                                                                                                             |
| Cursor                                                          | `main`: the main editor, used daily                              | Named with Claude Code where there is room. A card with the red glow                                                                                                                          |
| Markdown                                                        | `daily`: the format of the context files the agents read         | Third and last of the current three. A card without the glow                                                                                                                                  |
| Codex, OpenCode, Antigravity, Google AI Studio, GitHub Copilot  | `before`                                                         | The journey only                                                                                                                                                                              |
| DeepSeek                                                        | `before`, "for the moment" in Kevin's words: it may come back    | The journey only                                                                                                                                                                              |
| Grok (voice mode)                                               | Still used, for personal things, not for coding                  | Not in the AI stack. It must stay mentioned somewhere, and that place is the journey, which says he still talks to it outside of work                                                         |
| Claude desktop app                                              | Used, outside the terminal                                       | A tag of the current step of the journey. Not a card: the current stack is three                                                                                                              |
| Hermes Agent (Nous Research), Orca (Stably AI)                  | Being learned by building. Not tools he works with yet           | Each a tag and a sentence in the current step of the journey, with its `local:` logo, and under "Learning next" as "learning now" (`learning: true`). No card before he says he works with it |
| Remotion                                                        | In the video studio: what the agent writes in, not an agent      | A tag and a sentence in the current step of the journey, and in "Graphics & video". Not in the AI stack. The copy names no video and no client of the studio                                  |
| Jev (TypeSafe AI), local and open-source LLMs (Ollama to start) | Planned, not started. Kevin has never run a model on his machine | On `/ai` only: under "Learning next" as "coming soon", with no logo, as the tags of the "Next" step, and in the `next` fact of the status line. Jev links to its own site                     |

A tool moves up a row when Kevin says so, not when a project seems to show it.

## The data

`src/data/stack.ts` is the one list of technologies. Do not declare a stack array in a component again.

- The AI stack carries a status per tool. `currentAiStack` (status `main` or `daily`) is what the three views show; a `before` tool only lends its logo to the journey.
- `upcomingAiTools` is the "Learning next" list, and `classicPicks` the six of the home strip.
- `creativeTools` is the "Graphics & video" block.
- What is a sentence is in the messages (`docs/i18n.md`): the role of a current tool (`ai.stack.roles`), the title of a classic group (`stack.groups`), the name and the one line of each tool still to learn (`ai.stack.upcoming`).
- The order of the journey's steps, the tools tagged under each and `currentStep` (the step with the red ring: it moves when the main agent changes) are in `src/pages/ai/Ai.tsx`.
- A journey tag carries the product's own mark when an installed icon set has one, else its maker's (OpenAI's for DALL·E 2 and Sora, Google's for Veo 3 and Google Flow, Gemini's for Nano Banana, Freepik's for Magnific), else none. Look again when the icon packages are updated: a product mark that appears replaces its maker's.
