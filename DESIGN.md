---
name: Yoonseul Design System
version: 4.2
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

The current product is a personal branding site with resume evidence and a
project archive. It is not a generic portfolio grid, a SaaS landing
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
a project archive section, and the hero `View work` action scrolls directly
to section `04 Projects`.

Route files live under `app/(routes)` so route concerns are separated from
shared components, data, styles, and server utilities.

## 2. Home Page Structure

The home page is a guided scroll through four sections after the hero.

1. `Education`: learning foundation
2. `Experience`: work timeline
3. `Awards`: proof of depth
4. `Projects`: Nemodemic, followed by Flutter Study, KUKU train, 어깨동무,
   and MatKor contest problem setting in reverse chronological order.
   Dates, roles and technologies for these four entries come from the user's
   public Notion portfolio. Nemodemic retains its dedicated detail page.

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
- `ocean.css`: fixed water canvas, static fallback and shared footer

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
- All visible text is at least 14px; body text is 16px or larger.
- Use mono labels for dates, roles, and quiet metadata only.

## 7. Layout

Use the tokenized layout system:

- `--max-page: 1200px`
- `--gutter: 40px` desktop
- `--gutter: 28px` tablet
- `--gutter: 20px` mobile

Page sections should be open layouts, not nested cards. Cards are allowed for
repeated items such as timeline entries and project previews.

The header is fixed and shared in the root layout. It uses a quiet translucent
background, blur and bottom border on every route. Only the theme switch has
client state; route changes retain the header and the single ocean canvas.
The visitor counter is currently hidden and does not send frontend count requests;
remote DB setup is deferred. Keep its API implementation available for later activation.

Sticky section headers must account for the fixed header height.

## 8. Timeline Components

Timeline layout is split from timeline cards.

- `Timeline.tsx` owns the line, date column, marker slot, and row alignment.
- `TimelineCards/TimelineCard.tsx` owns the shared card frame and hover effect.
- `TimelineCards/*TimelineCard.tsx` files wrap the shared card frame for each
  content type.

All timeline cards share a calm background-color fade and a soft 2px teal left
edge on mouse hover or keyboard focus. Blend sea-deep at 18% with sea-line for
the active edge; do not add an inset shadow or thicken the border on hover.
Keep all cards stationary. Nemodemic uses exactly the same background,
border and left-edge hover treatment as the other cards. There is no special
background emphasis, enclosing border or offset card shadow.
Its top-right link arrow moves 2px diagonally on card hover or link keyboard focus;
reduced-motion users get a static arrow. Colors come from theme tokens,
and hover treatments only run on devices with a fine pointer and hover support.

The `04 Projects` section retains dates, the timeline line and pixel-circle markers,
including Nemodemic (`2026.02 - 현재`). All five projects share the timeline frame.
Hovering a card also highlights its own pixel-circle marker by swapping its
sea-deep and sea-glass fills, with a small 2px pixel shadow. Use only the existing
teal/mint palette here; do not add yellow marker accents. Keyboard focus on a card link
activates the same highlight. This is shared across education, experience, awards
and projects through CSS, with no new animation loop or React state.

## 9. Components

### Header

The header should stay small and quiet.

- Fixed at the top
- Translucent background, blur and a subtle bottom border on every route
- The home `View work` action leads to the project archive; no separate `/projects` route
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

- a 64px logo frame above the eyebrow, using the shared logo data; all icons
  fill the 18px rounded frame with `object-cover`, without inner padding
- eyebrow
- project name
- description
- role
- stack
- status
- focus
- optional reference link

All project cards keep their descriptions, roles, stacks, images and links visible.
There is no collapse or hover-to-expand interaction. Project titles share the
resume timeline title style and Pretendard font. Nemodemic retains its
`/nemodemic` detail route; other projects have no extra detail routes.
어깨동무 includes both GitHub and Google Play links.
Flutter Study uses the official Flutter logomark. KUKU train and 어깨동무 use
the user's supplied images; 어깨동무 shows only its small app icon, not the
large phone preview. The contest entry uses an original code-document icon.

Cards with a detail `href` retain the shared frame styling and a permanently
visible `View project` link with a pixel arrow at the top right beside the logo.
Currently only Nemodemic has this
treatment. Its whole-card mouse link is excluded from keyboard/assistive navigation
to avoid duplicating the visible detail link; external source links remain separate.

### Education Logos

Education cards use the official school marks stored in `public/schools`.
Use the same 64px frame and 18px corners as project icons, with a white backing
to preserve the original mark colors in both themes. School marks use
`object-contain` and 4px padding so the complete crest or wordmark stays visible.
Sources: [Korea University](https://www.korea.ac.kr/ko/373/subview.do) and
[Sejong Academy of Science and Arts](https://sasa.sjeduhs.kr/sasa-s/ss/schulSymbol/selectSongSymbolInfo.do?mi=6349).

### Award Paper Links

Award entries may include an optional paper link. The KCC 2023 award opens the
user-supplied PDF at `/papers/kcc2023.pdf` in a new tab, using the shared sea-colored
text-link treatment and a 44px minimum touch target.

### Experience Site Previews

Experience entries may include a `SitePreview` bookmark beneath the original
company summary. Show the public site's sharing image, service title, short
description and domain in one external link that opens in a new tab.
Use theme surfaces, sea borders and the existing pixel arrow; images sit beside
the text on desktop and above it on mobile. Sharing images are stored locally,
with no live iframe or runtime metadata request. Do not add separate company logos.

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

## 12. Ocean Canvas (September 2026)

The original layout, content order and Yoonseul palette remain. The previous
Playground redesign has been removed. One fixed canvas in the root layout
renders procedural water using Three.js and a fullscreen GLSL shader.

- Directional waves form the surface; small highlights suggest reflected light.
- Pointer motion emits expanding, decaying ripples and gently shifts the light.
- Light mode uses pale teal daylight; dark mode uses deep teal and cool highlights.
  Theme changes interpolate the shader palette, following the saved/system theme.
- Water is strongest on the right of the hero and becomes quieter behind the
  timeline as the visitor scrolls, retaining 32% of the hero's reveal strength
  in both renderers so the water remains visible. On small screens its contrast is reduced.
- Rendering is capped at 30 fps and 1.5 DPR (1.25 on mobile), paused in hidden
  tabs, and static for reduced-motion users. Touch does not interfere with scrolling.
- If WebGL2 cannot initialize, Canvas 2D evaluates the live procedural water field
  with theme changes and pointer-driven surface ripples. Expensive lighting samples
  are computed at 6 Hz and interpolated on every animation frame, keeping the
  surface itself alive without displaying the samples as discrete steps.
  The calculation buffer is 120px high (300px width cap); display width is capped
  at 960px, independent of Retina pixel density.
- Both paths pause in hidden tabs and respect reduced motion. Both stop ambient
  rendering after the hero has scrolled away, redrawing only for scrolling,
  resizing or theme changes. No graphics-setting change is required from visitors.
- Preserve the live surface behavior. Do not replace it with moving or deforming
  a frozen water texture; the user explicitly rejected that visual change.
- Context loss switches to Canvas 2D; context restoration resumes WebGL. CSS is
  the last fallback when neither canvas API is available.

References for interaction and water rendering, with an independently written shader:
[Evan Wallace / WebGL Water](https://madebyevan.com/webgl-water/) and
[Pavel Dobryakov / WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation).
The former demonstrates reflection, refraction and ripples; the latter demonstrates
pointer-driven fluid interaction. This background uses a lightweight procedural
approximation, not their full fluid simulation or raytraced renderer.

## 13. Pixel Typography And Details (September 2026)

The user requested a gentle pixel character while retaining the existing layout
and shared component structure. The water renderer and its performance settings
are unchanged by this visual update.

- Large page and section headings: NeoDunggeunmo, regular, without synthetic bold.
- Project titles, including Nemodemic: Pretendard, matching experience card titles.
- Korean body text and resume card titles: Pretendard Variable. Keep body copy
  at 16px or above and avoid splitting Korean words when space allows.
- Small English labels and dates keep the existing monospace font stack.
- The hero identity label is plain text, without a border or badge background.
- 20px pixel-circle timeline markers with a small highlight, 2px card corners,
  a pixel sparkle in the header and
  a small solid-offset CTA shadow carry the pixel character across components.
- Surface fills derive from theme tokens in both light and dark mode.
- Fonts are self-hosted in `public/fonts`, with their OFL license files.

Font sources: [NeoDunggeunmo](https://github.com/neodgm/neodgm-webfont) and
[Pretendard](https://github.com/orioncactus/pretendard).

Project source: the user's [public portfolio](https://yurim-portfolio.notion.site/1263a91c909e80cfb369dacd43248733).
The extracted 어깨동무 phone mockup is no longer displayed; `together.webp` is
the user-supplied app icon. KUKU train's logo is the image attached in chat.
Flutter's unmodified logomark comes from the [official brand assets](https://flutter.dev/brand).
The full source PDF stays in the ignored local artifacts directory.
