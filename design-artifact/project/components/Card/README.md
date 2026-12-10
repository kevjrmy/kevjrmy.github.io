A content card: something that sits on the page, with an icon tile, a title and one or two lines. Hand-written from `src/index.css` (`.card` and `.icon-tile`), with the padding of `src/components/Home/Services/Services.module.css`.

- **Card**: `surface-elevated`, `border-default`, `radius-lg`, `shadow-sm`, padding `space-lg` by `space-xl`. It stays still: only a card that is a link lifts on hover, to `border-strong` and `shadow-md`, without moving or changing color.
- **Featured panel**: the one thing to look at in its section (the selected work, the award photos, the two main tools of the AI page). `ring-accent` first, then `border-default`, `radius-xl` and `shadow-lg`.
- **Icon tile**: a square of `icon-tile-lg` (44px) with a `clr-light-red` hairline on `surface-elevated`, `radius-md`, the icon in `clr-dark-red` at 22px. No shadow: elevation inside elevation is noise.
- **Text**: title in `card-title` and `text-dark`, description in `small` and `text-light`.
- You provide a Tabler icon, a title of one to three words and a short sentence.
- No colored left border, no gradient, no emoji in place of the icon.
