---
name: Cuy Coders
description: A formal, trustworthy design system for a bilingual software studio.
colors:
  paper: '#ecece8'
  paper-raised: '#f6f6f3'
  tint: '#e1e1dc'
  line: '#cfcfc9'
  field-line: '#75757b'
  ink: '#1a1a1d'
  muted: '#595960'
  action: '#f37a2b'
  action-hover: '#ff9148'
  brand: '#a03e08'
  on-brand: '#ffffff'
  ok: '#1a6e44'
  mist: '#e9eef3'
  dark: '#17171a'
  dark-line: '#37373d'
  on-dark: '#b8b8be'
  glow: '#ff9a52'
typography:
  display:
    fontFamily: 'Schibsted Grotesk Variable, sans-serif'
    fontSize: 'clamp(42px, 5.4vw, 76px)'
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: '-0.03em'
  body:
    fontFamily: 'Schibsted Grotesk Variable, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.65
rounded:
  control: '4px'
  card: '8px'
---

# Design System: Cuy Coders

## Overview

A well-prepared proposal with a living object in it. Every page has a charcoal navigation bar. Illustrations use white, light gray and natural colors on both light and dark backgrounds.

## Colors

- **Neutrals** cover most of every page: `--paper`, `--paper-raised` (`.band`), `--tint`, and `--dark` for openings, the process and the footer.
- **No page surface is pure white.** White is kept for the illustrations and sample screens, which stand out more on the soft ground.
- **Orange means action.** `--action` fills the main button with ink text. `--brand` is the deeper tone for links on light ground. `--glow` is for dark ground: the key line of a headline and the active step.
- **Green confirms.** `--ok` marks included items and correct states. Closing calls use a mist background (`--mist`), dark text and an orange action.
- **Objects keep their real color**: blue ocean and green land, brass padlock, steel links, red map pin, navy card. Shared tones live in `src/lib/motionPalette.ts`.
- No interface element borrows an object's color.

## Typography

One family, Schibsted Grotesk, self-hosted as a single Latin variable file. Headings use weight 600 with tight tracking. Avoid `tabular-nums` on prices: it opens a visible gap around the comma.

## Layout

Content is up to 1200px wide. Sections alternate `--paper` and `--paper-raised`. Dark is always a band from edge to edge, never a box on light ground, and a light section separates two dark bands. Lists of services, steps and articles are separated by 1px rules instead of cards.

## Elevation

Flat. Only sample screens carry a shadow (`--screen-shadow`).

## Components

- **Page opening** (`src/components/PageHead.astro`): every page except the home page opens with the same dark band: breadcrumb or back link, title, one paragraph, optional action, and one object or sample screen on the right. The home page keeps its taller code hero.
- **Page transitions** (`src/styles/global.css`): the browser's own cross-document view transition fades one page into the next. No client router.
- **Blog list** (`src/components/BlogCards.astro`): every article is a row in the same list. Covers are still, with no hover motion. Five articles per page (`postsPerPage` in `src/lib/blog.ts`), with numbered links below. The opening stays minimal: the word Blog, one line and one drawing.
- **404** (`src/components/EatenPage.astro`): a guinea pig eats the missing page, one bite per click.
- **Buttons**: 4px radius, solid orange with ink text, or white with a border.
- **Plans**: one bordered table split by hairlines; `featured` marks one column with an orange rule and the main button.
- **Demo** (`src/components/Demo.astro`): HTML interfaces with sample data (`system`, `delivery`, `booking`, `website`, `review`, `sync`). They show the finished product with translucent amber controls, phone bezels and three-button browser bars, and are described as examples.
- **CuyMark**: vector monogram in `currentColor`.
- **Objects** (`src/components/Art.astro`, `src/lib/devices.ts`, `globe.ts`, `benefitScenes.ts`): front, edge and shadow side, lit from the top left, with pale surfaces and green or orange accents. They sit in a neutral `.object` panel or directly on a band. Use them for every service, example and article cover.
- **Code hero** (`src/lib/codeShowcase.ts`): the globe, phone and browser fade into one continuous code silhouette whose columns regroup as its outline changes. The cursor reveals a small patch of code inside each shape.
- **Stage** (`src/components/Stage.astro`): a low dark band for the benefits and the areas of work. Benefits and devices share floating transitions in `src/lib/floatingStage.ts`. On phones the object sits above the text.
- **Service list** (`src/components/Services.astro`): with a pointer, one object, no taller than the list, turns into the one for the selected row. On touch screens each row keeps its own small object.
- **Motion**: looping scenes stop off screen. Carousels retain manual navigation and respect reduced motion. Sample screens stand up on scroll. The Christmas switch controls snow, lights and hats from December 1 through January 6. Set `CHRISTMAS_ENABLED` in `src/lib/snow.ts` to false to disable it.

## Do

- Show what the client receives: a screen, a price, a scope.
- Label invented data as an example.

## Don't

- Tint backgrounds or whole pages with one hue, orange and green included.
- Mix in another illustration style: every object shares the same depth, edges and light.
- Add icon tiles, eyebrow labels or cards inside cards.
