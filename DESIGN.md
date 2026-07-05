---
name: Yoonseul Design System
version: 4.0
owner: Yurim Lee
source_of_truth:
  - BRANDING.md
current_surface:
  - personal branding landing
  - resume timeline
  - Nemodemic project page
stack:
  - Next.js App Router
  - Tailwind CSS v4
  - design tokens in app/styles
---

# DESIGN.md

This document defines how Yurim Lee should appear in digital form.

The current product is a personal branding site with resume evidence and one
featured shipped project. It is not a generic portfolio grid, a SaaS landing
page, or a resume template. It should feel like meeting a thoughtful maker whose
brightness is visible first and whose depth is discovered through the timeline
and project details.

`BRANDING.md` defines the identity and values. `DESIGN.md` translates those
values into layout, tokens, interaction, and component decisions.

## 1. Current Information Architecture

The active routes are:

- `/`: main landing page
- `/nemodemic`: featured project page
- `/api/visitor`: visitor count API

There is intentionally no `/projects` page right now. The home page already has
one featured project section, and the hero `View work` action scrolls directly
to section `04 Projects`.

Route files live under `app/(routes)` so route concerns are separated from
shared components, data, styles, and server utilities.

## 2. Home Page Structure

The home page is a guided scroll through four sections after the hero.

1. `Education`: learning foundation
2. `Experience`: work timeline
3. `Awards`: proof of depth
4. `Projects`: featured shipped work

The first viewport is a branding moment. It should feel atmospheric, spacious,
and distinct from the timeline content. A small scroll or the `View work` CTA
should move the visitor into the evidence sections.

The timeline sections should be aligned and calm. Section numbers stay sticky
while reading, but they must not sit under the fixed header.

## 3. Brand Translation

| Brand Value     | UX Translation                           | UI Translation                                          |
| --------------- | ---------------------------------------- | ------------------------------------------------------- |
| Stay            | People voluntarily spend time            | Calm pacing, readable rhythm, low-pressure CTAs         |
| Beauty          | First impression feels quietly memorable | Yoonseul background, restrained type, precise spacing   |
| Curiosity       | Visitors discover instead of being told  | Scroll-led reveal, timeline evidence, project detail    |
| Maker           | Work is evidence of taste and execution  | Shipped project card, release context, role/status data |
| Calm confidence | No need to prove too hard                | Minimal nav, one primary hero action, quiet surfaces    |

## 4. Visual Theme

The visual system is based on yoonseul: sunlight reflected on water.

Design should feel:

- bright but not glaring
- calm but not sleepy
- precise but not cold
- personal but not sentimental
- modern without becoming a generic developer template

Avoid:

- dark navy dominance
- decorative blobs or gradient orbs
- heavy card stacks
- marketing-style hero layouts
- loud CTA colors
- technology-list-first presentation

## 5. Tokens And Styles

The design system is implemented in `app/styles`.

- `tokens.css`: color, font, radius, shadow, motion, breakpoint, and layout
  tokens
- `base.css`: global element defaults
- `utilities.css`: project-specific Tailwind utilities
- `index.css`: Tailwind entrypoint and style imports

Shared utility functions live in `app/utils`.

Important tokens:

| Token         | Role                             |
| ------------- | -------------------------------- |
| `canvas`      | Page background                  |
| `surface`     | Small readable surfaces          |
| `ink`         | Primary text                     |
| `ink-soft`    | Body/supporting text             |
| `ink-muted`   | Metadata and quiet captions      |
| `sea-deep`    | Depth, emphasis, selected text   |
| `sea-glass`   | Hover wash and subtle background |
| `sea-line`    | Borders and dividers             |
| `sun-glint`   | Rare focus/highlight accent      |
| `coral-human` | Rare warm human accent           |

Use `canvas` and `ink` as the dominant pair. Sea colors should add depth, not
take over the whole page.

## 6. Typography

Typography should feel clean, literary, and modern.

Rules:

- Large structural titles are mostly English.
- Detailed timeline and project explanations may be Korean.
- Letter spacing is `0` by default.
- Avoid ultra-thin text for important content.
- Keep Korean body copy relaxed with enough line height.
- Use mono labels for dates, roles, and quiet metadata only.

## 7. Layout

Use the tokenized layout system:

- `--max-page: 1200px`
- `--gutter: 40px` desktop
- `--gutter: 28px` tablet
- `--gutter: 20px` mobile

Page sections should be open layouts, not nested cards. Cards are allowed for
repeated items such as timeline entries and project previews.

The header is fixed. Non-hero states use translucent background, blur, and a
bottom border. The home hero is the only state where the header may be fully
transparent.

Sticky section headers must account for the fixed header height.

## 8. Timeline Components

Timeline layout is split from timeline cards.

- `Timeline.tsx` owns the line, date column, marker slot, and row alignment.
- `TimelineCards/TimelineCard.tsx` owns the shared card frame and hover effect.
- `TimelineCards/*TimelineCard.tsx` files wrap the shared card frame for each
  content type.

All timeline cards should share the same hover behavior. Project cards should
not invent a separate hover effect.

The `04 Projects` section hides both the timeline line and marker while keeping
their layout slots. This keeps the project card aligned with the other timeline
cards without showing unnecessary timeline decoration.

## 9. Components

### Header

The header should stay small and quiet.

- Fixed at the top
- Transparent only on the home hero
- Blur + bottom border everywhere else
- No `/projects` nav link while there is only one featured project
- Theme control uses a switch-style light/dark toggle

### Hero CTA

The hero CTA is `View work`.

It does not navigate to another route. It scrolls to section `04 Projects` on
the home page.

### Project Card

Project data comes from `app/data/projects.ts`.

Cards should render from data instead of checking specific slugs. For example,
logos belong in the project data object, not in component-level `slug === ...`
branches.

Project cards include:

- logo, when available
- eyebrow
- project name
- description
- role
- status
- focus
- optional reference link

### Nemodemic Page

`/nemodemic` is the featured project detail route. It can use stronger product
assets and a more game-specific visual language, while still staying within the
overall yoonseul system.

## 10. Motion And Interaction

Motion should feel ambient and optional.

Use:

- subtle hover transitions under 280ms
- smooth scroll for intentional page jumps
- yoonseul canvas motion for atmosphere
- pointer-responsive light movement where it does not hurt reading

Avoid:

- aggressive scroll hijacking
- bouncing
- letter-by-letter text effects
- motion that competes with reading

Respect `prefers-reduced-motion`.

## 11. Writing

Voice should be calm, clear, and reflective.

Prefer:

- process over certainty
- concrete evidence over hype
- short precise sentences
- bilingual choices that feel intentional

Avoid:

- inflated impact metrics
- generic developer portfolio phrases
- overexplaining every interaction
- resume bullet density on the landing page
