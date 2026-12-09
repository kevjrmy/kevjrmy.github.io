Sections are separated by a full-width hairline with a small red tick at each end, against the edges of the page. From the section frame in `src/index.css`.

- The line is `border-default`, 1px. The ticks are `clr-dark-red`, 3px wide and `frame-tick` (7px) high, centered on the line, so half a tick reaches into the section above.
- It is drawn by `::after` on every section but the first. A section must be full width, with its `max-width` (`content-width`) on an inner wrapper, must leave its `::after` free and must not clip its overflow.
- It replaces alternating colored bands and `border-top`: do not add either.
- You provide the sections; each opens with an eyebrow, a heading in `heading` and a line in `subline`.
