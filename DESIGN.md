---
name: Cuy Coders
description: A formal, trustworthy design system for a bilingual software studio.
colors:
  paper: '#f6f6f4'
  paper-raised: '#ffffff'
  tint: '#ebebe8'
  line: '#d9d9d5'
  field-line: '#75757b'
  ink: '#1a1a1d'
  muted: '#595960'
  action: '#f37a2b'
  action-hover: '#ff9148'
  brand: '#b0460c'
  on-brand: '#ffffff'
  ok: '#1f7a4d'
  pine: '#17493c'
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

A well-prepared proposal with a living object in it. The interface is neutral, with charcoal openings, ruled lists and plain prices. Color comes from the objects, which look the way they do in real life.

## Colors

- **Neutrals** cover most of every page: `--paper`, `--paper-raised` (`.band`), `--tint`, and `--dark` for openings, the process and the footer.
- **Orange means action.** `--action` fills the main button with ink text. `--brand` is the deeper tone for links on light ground. `--glow` is for dark ground: the key line of a headline and the active step.
- **Green confirms.** `--ok` marks included items and correct states. `--pine` fills one band per page, the closing call.
- **Objects keep their real color**: blue ocean and green land, brass padlock, steel links, red map pin, navy card. Shared tones live in `src/lib/motionPalette.ts`.
- No interface element borrows an object's color.

## Typography

One family, Schibsted Grotesk, self-hosted as a single Latin variable file. Headings use weight 600 with tight tracking. Avoid `tabular-nums` on prices: it opens a visible gap around the comma.

## Layout

Content is up to 1200px wide. Sections alternate `--paper` and `--paper-raised`. Dark is always a band from edge to edge, never a box on light ground, and a light section separates two dark bands. Lists of services, steps and articles are separated by 1px rules instead of cards.

## Elevation

Flat. Only sample screens carry a shadow (`--screen-shadow`).

## Components

- **Buttons**: 4px radius, solid orange with ink text, or white with a border.
- **Plans**: one bordered table split by hairlines; `featured` marks one column with an orange rule and the main button.
- **Demo** (`src/components/Demo.astro`): HTML interfaces with sample data (`system`, `delivery`, `booking`, `website`, `review`, `sync`). They show the finished product with its own blue interface and natural status colors, and are described as examples.
- **CuyMark**: vector monogram in `currentColor`.
- **Objects** (`src/components/Art.astro`, `src/lib/devices.ts`, `globe.ts`, `benefitScenes.ts`): front, edge and shadow side, lit from the top left, in real-life colors. They sit in a neutral `.object` panel or directly on a band. Use them for every service, example and article cover.
- **Particle hero** (`src/lib/pixels.ts`): globe, phone and browser assemble from particles; the pointer breaks them apart. Keep the headline clear of the artwork.
- **Stage** (`src/components/Stage.astro`): a low dark band for the benefits and the areas of work. One solid object turns under a studio light (`src/lib/turntable.ts`) and becomes the next when it is edge-on, with its text on the left. On phones the object sits above the text.
- **Service list** (`src/components/Services.astro`): with a pointer, one object, no taller than the list, turns into the one for the selected row. On touch screens each row keeps its own small object.
- **Motion**: every looping scene has a pause control and stops off screen. Sample screens stand up on scroll. Reduced motion stops all of it.

## Do

- Show what the client receives: a screen, a price, a scope.
- Label invented data as an example.

## Don't

- Tint backgrounds or whole pages with one hue, orange and green included.
- Mix in another illustration style: every object shares the same depth, edges and light.
- Add icon tiles, eyebrow labels or cards inside cards.
