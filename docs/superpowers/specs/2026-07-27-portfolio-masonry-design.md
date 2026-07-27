# Portfolio section: masonry gallery redesign

## Goal
Replace the tabbed (Reels / Social Media Creatives / Long Form Production) marquee carousel in the Portfolio section with a single static masonry image collage, matching a reference screenshot inspired by the 21st.dev `image-gallery` component. This is an Angular project, so the React reference is adapted natively (no framer-motion/Radix dependency).

## Scope
- Keep header text unchanged: "Our Portfolio" title + "Three years of storytelling..." subtitle.
- Remove tab switcher (`activeTab`, `TabKey`, `tabs`, `setTab()`).
- Remove Long Form Production entirely: delete `longform` data array and its panel/markup.
- Merge `reels` and `social` into one interleaved list, distributed round-robin across 3 columns (2 on tablet, 1 on mobile).
- Each item keeps its natural aspect ratio (no forced marquee widths).
- Reel items (have `link`): clickable, show play-icon overlay on hover, `openLink()` navigates to the link.
- Social items (no `link`): plain static image, no play button, no click handler.
- Low gap between images (~0.75rem).
- Remove CSS marquee `@keyframes` and track/viewport scroll styles.
- Add fade-up-on-scroll-into-view per image via `IntersectionObserver` (Angular-native equivalent of the reference's `useInView`).

## Out of scope
- No new npm dependencies (framer-motion/Radix aspect-ratio are React-only; not applicable here).
- No changes to other page sections.
