The featured projects of the home page: pill tabs over one card that holds a screenshot and a few lines. From `src/components/Home/FeaturedWorks/FeaturedWorks.module.css`. No preview; its tabs are PillTabs and its tags are Badge.

- **Card**: a featured panel (`ring-accent`, `border-default`, `radius-xl`, `shadow-lg`). It stays put and keeps one height for every project, so the page does not jump.
- **Text**: the client label first, in small capitals and `text-accent`, then the title, a short excerpt in `text-light`, the stack as badges, and a last row with the year in `font-mono` and the link to the site.
- **Screenshot**: shown whole, never cropped, in a 16:9 box. The text sits under it below 1024px and beside it from there.
- **Moving between projects**: on a phone the projects are one swipeable row, one per swipe, and the tab bar follows. A tab crossfades instead: the project in view fades out and drifts a little towards the side it is left on, then the chosen one fades in from the side it sits on (`duration-slow`). Opacity and transform only.
- You provide, per project: a title, a client label, a short excerpt, the stack as badges, a year and a 16:9 screenshot.
