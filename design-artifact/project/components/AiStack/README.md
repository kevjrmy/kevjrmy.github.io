The AI page shows three levels, and each looks different: what is used today, what was used before, and what is still to learn. From `src/pages/ai/Ai.module.css`. No preview.

- **Today**: a small card with a status in `font-mono`, and only the current three get one. The main agent and the main editor take `ring-accent` and a status in `text-accent`; the third says it is used every day, without the ring. Raised means current.
- **Plugged in**: right under the cards and attached to them, one full-width panel: a mono key, one sentence, and three small tags with a line icon. One line of fact, not a fourth card.
- **Status line**: under the intro, short facts in mono with grey keys and no box around them.
- **Learning next**: a dashed outline with no fill, no shadow and no logo, labelled `coming soon`, or `learning now` once started, with one line saying what it is. Two by two from 640px, one column below.
- **Journey**: what was used before is a tag in a timeline, never a card. Each tool of a step is a small mono tag with its logo in front, at text size: the product's own mark, else its maker's, else a plain tag. The step that has not happened yet has plain tags.
- **Journey rings**: each step has a ring on the rule, in the page color so that the rule stops at it: grey for a step that is behind, `clr-dark-red` for the one still going, dashed grey for the next.
