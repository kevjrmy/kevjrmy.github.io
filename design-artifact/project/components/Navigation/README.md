The header: a logo, five quiet links, the two switches, and Contact as the one red button. From `src/components/Header/Header.module.css`. No preview.

- **Desktop**: links are quiet pills that turn `surface-tertiary` on hover. The current page is a raised pill, the look of a secondary button (`surface-elevated`, `border-default`, `shadow-xs`). Then the language switch, the theme switch, and Contact, the primary button, last.
- **Phone**: the top bar holds the logo, the two switches and the menu button. The three controls are 40px tall and answer on 44px under a finger (`target-size`). The menu is a full-screen sheet whose top row matches the header exactly, with large display-type rows separated by hairlines, a red tick on the current page (the tick of the section frame), and Contact as a full-width primary button at the bottom. The sheet fades in and its rows rise in a short stagger.
- **Sticky**: solid `surface-primary` at the top of the page. Once the page scrolls it turns translucent with a backdrop blur, over `duration-slow`. No shadow, no change of height: it is `header-height` tall on every screen.
- You provide the links. The row holds five links, both switches and Contact from 768px in the three languages: a sixth link is checked with the French and Spanish labels.
- Contact is never a plain link, and nothing else in the header is red.
