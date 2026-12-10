Tabs and filters sit in a rounded track; the chosen one is a raised pill. Hand-written from `src/index.css` (`.pill-tab`, which the portfolio filters use too) and, for the track and its chevrons, `src/components/Home/FeaturedWorks/FeaturedWorks.module.css`.

- **Track**: `surface-secondary`, `radius-track`, an inset of `space-xs` and a hairline ring.
- **Tab**: `radius-full`, `control` type, `text-light`, `text-dark` on hover.
- **Chosen tab**: `surface-elevated`, `border-default`, `shadow-xs` and `text-dark`, the look of the header's current page.
- Always one row. When the tabs do not fit, the track scrolls sideways; it never wraps. No underline.
- The side with hidden tabs fades out and carries a small round chevron, a control one level higher than the tabs (`shadow-sm`, `shadow-md` on hover). No chevron on a touch phone, where the row is swiped. A clicked tab is brought to the center, which reveals its neighbours.
- You provide the labels and which one is chosen.
