# UNSEEN — Cinematic Travel Discovery

A responsive React + Vite travel-discovery experience built around the supplied visual references.

## Final visual direction
- Lemon `#FFF21A`, Charcoal `#171717`, Electric Lavender `#A66BFF`.
- No visible colour-swatch/key rail in the hero.
- No decorative vertical slogan on the right edge.
- Editorial, high-contrast typography with stronger heading hierarchy and larger supporting copy.
- Cinematic full-bleed photography and restrained glass surfaces for navigation, hero controls and overlays.
- No floating screenshot-preview widget is part of the application source; if one appears in a captured screenshot, it is produced by the screenshot/browser tool.

## Experience and interactions
- Three-slide cinematic hero with selectable slide controls.
- Nine destination cards with category filters: All, Mountains, Culture, Coast and Wild.
- Save/unsave destinations.
- Search overlay with live destination filtering.
- Journey planner with region selection and adjustable trip duration.
- Expandable itinerary cards with route stops and a prefilled planner action.
- Responsive desktop/mobile navigation and layouts.
- Editorial journal and field-note sections with destination photography.

## Stack
React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide icons.

## Run
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Prototype scope
Interactions run client-side. This is a front-end prototype: booking inventory, payment, user accounts, live availability, map routing and backend persistence are not connected. Photography is loaded from Unsplash and requires an internet connection.

## Latest visual refinement
- Removed the tiny decorative `U.` mark from the lower-right corner of the hero feature card.
- Restored the staggered editorial destination-card layout rather than oversized full-width cards.
- Fixed tablet grid sizing so cards do not accidentally span the full row at narrower browser widths.
- Added staggered scroll reveals, smooth filter enter/exit transitions, card lift, image zoom and arrow-button rotation.
- Added a gentle automatic hero slide rotation; manual slide controls remain available.
