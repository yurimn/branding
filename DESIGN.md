---
name: Yoonseul Design System
version: 3.0
owner: Yurim Lee
source_of_truth:
  - BRANDING.md
inspired_by:
  - Apple Human Interface Guidelines
  - Linear Design
  - Vercel Design Language
brand:
  - yoonseul
  - stay
  - curiosity
  - maker
  - calm confidence
primary_success_metric:
  - "I want to know more about this person."
anti_goals:
  - portfolio flexing
  - attention farming
  - growth hacking
  - engagement addiction
  - personal branding theatre
---

# DESIGN.md

This document defines how Yurim Lee should appear in digital form.

This is a design system for a personal branding page. It is not a portfolio,
resume, startup landing page, or conversion funnel. The page should feel like
meeting a thoughtful maker whose brightness is visible first and whose depth is
discovered over time.

The goal is not to explain everything. The goal is to make visitors willingly
stay, become curious, and want to know more.

Language strategy: the structural UI, navigation, and major section labels
should be English-first. Detailed reflections, project notes, process writing,
and personal fragments may be written in Korean when Korean carries the nuance
better. Bilingual content should feel intentional, not like automatic
translation.

---

# 1. Brand Essence

## Core Idea

Yoonseul is sunlight reflected on water.

Direct sunlight is powerful but difficult to look at. Water transforms that
power into something gentle enough to stay with. This is the foundation of the
entire visual system.

Design should:

- make depth approachable
- reveal meaning gradually
- feel calm without becoming empty
- feel beautiful without becoming decorative
- create voluntary attention instead of demanding attention

Design should not:

- shout
- over-explain
- gamify attention
- look like a resume template
- look like a SaaS landing page
- turn the person into a product

## Brand Translation

| Brand Value     | UX Translation                           | UI Translation                                          |
| --------------- | ---------------------------------------- | ------------------------------------------------------- |
| Stay            | People voluntarily spend time            | Calm pacing, breathable sections, no urgency            |
| Beauty          | The first moment feels quietly memorable | A strong first visual, restrained type, precise spacing |
| Curiosity       | Visitors discover instead of being told  | Progressive disclosure, fragments, layered meaning      |
| Maker           | Development is one tool among many       | Work/process appears as evidence, not as status display |
| Calm confidence | No need to prove too hard                | Minimal CTAs, low-noise surfaces, exact language        |

---

# 2. Emotional Journey

Every visitor should move through four emotional states.

## Stage 1: Beautiful

Time: 0-5 seconds

Visitor thought: "Wow."

Design response:

- first viewport must have a real visual signal of yoonseul
- the person's name must be visible immediately
- do not open with a generic "Hi, I'm..." developer hero
- no card-based hero layout
- no dashboard mockups in the first viewport

## Stage 2: Curious

Time: 5-30 seconds

Visitor thought: "What does this person do?"

Design response:

- explain "maker" before listing technologies
- use one concise positioning line
- reveal 2-3 identity fragments instead of a long bio
- make scrolling feel natural, not forced

## Stage 3: Interested

Time: 30-120 seconds

Visitor thought: "This person is more thoughtful than I expected."

Design response:

- show principles, selected work, and process
- use writing-like rhythm rather than marketing blocks
- connect work to values: stay, curiosity, beauty, making
- avoid metrics, badges, exaggerated claims, and flex-heavy project cards

## Stage 4: Connected

Time: 2 minutes and later

Visitor thought: "I want to know more."

Design response:

- close with an invitation, not a hard CTA
- make contact feel human and low-pressure
- leave a sense that the story is still unfinished

---

# 3. Visual Theme & Atmosphere

## Overall Feel

The page should feel like quiet light on moving water:

- bright but not glaring
- calm but not sleepy
- precise but not cold
- personal but not sentimental
- premium but not performative

The visual atmosphere should combine:

- a luminous first impression
- generous white space
- soft motion
- crisp typography
- subtle depth
- small moments of discovery

## Density

Use low-to-medium information density.

Do not make the page sparse to the point of vagueness. Every section should
either reveal a value, show evidence, or invite the visitor deeper.

## Surface Philosophy

Prefer open layouts over stacked cards. Use cards only when grouping repeated
items such as selected works, notes, or fragments.

Page sections should feel like changes in light, depth, or rhythm rather than
separate boxes.

---

# 4. Color Palette & Roles

Use a light-first palette with water, ink, and sunlight accents. The design
must not become a generic blue portfolio site.

## Core Tokens

| Token          | Hex       | Role                                         |
| -------------- | --------- | -------------------------------------------- |
| `canvas`       | `#F8FAF9` | Primary page background, soft daylight       |
| `canvas-clear` | `#FFFFFF` | Clean surfaces, readable content bands       |
| `ink`          | `#17201F` | Primary text                                 |
| `ink-soft`     | `#42504E` | Secondary text                               |
| `ink-muted`    | `#6F7D79` | Captions, metadata, quiet labels             |
| `sea-deep`     | `#174C52` | Deep emphasis, footer, selected dark moments |
| `sea-glass`    | `#DCEDEA` | Soft section background, hover wash          |
| `sea-line`     | `#B8D5D0` | Borders, dividers, hairlines                 |
| `sun-glint`    | `#F4C95D` | Small highlights, shimmer, selected accent   |
| `sun-soft`     | `#FFF2BF` | Gentle highlight background                  |
| `coral-human`  | `#E88673` | Human warmth, rare secondary accent          |
| `mist`         | `#EEF3F1` | Alternate surface, subtle depth              |

## Usage Rules

- `canvas` should dominate the page.
- `ink` should carry almost all text.
- `sea-deep` should be used for depth, not as the entire theme.
- `sun-glint` should be rare and precise, like reflected light.
- `coral-human` should appear only in human moments: contact, personal notes,
  small hover details, or warm emphasis.
- Avoid large saturated gradients.
- Avoid neon colors.
- Avoid dark navy dominance.
- Avoid beige, sand, or cafe-like warmth as the main palette.

## Recommended Ratios

- 70% daylight backgrounds
- 20% ink and structural neutrals
- 7% sea-toned depth
- 2% sunlight highlights
- 1% human warmth

---

# 5. Typography

Typography should feel clean, literary, and modern. It should support both
Korean and English without looking like a tech template.

## Font Stack

Use system-first fonts unless the project deliberately imports web fonts.

```css
--font-sans:
  ui-sans-serif, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter",
  "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
--font-serif: "New York", "Georgia", "Noto Serif KR", serif;
--font-mono: "SF Mono", "JetBrains Mono", "Menlo", monospace;
```

## Type Roles

| Role          |                             Size |  Weight | Line Height | Usage                                 |
| ------------- | -------------------------------: | ------: | ----------: | ------------------------------------- |
| Display       | 64-88px desktop / 40-52px mobile | 520-620 |   0.98-1.05 | Name, first emotional statement       |
| Section Title | 36-48px desktop / 28-34px mobile |     560 |   1.08-1.15 | Major sections                        |
| Body Large    | 21-24px desktop / 18-20px mobile |     400 |        1.55 | Personal statements                   |
| Body          |                          16-18px |     400 |        1.65 | Main reading text                     |
| Caption       |                          13-14px |     450 |        1.45 | Labels, metadata, small context       |
| Mono Label    |                          12-13px |     500 |         1.4 | Technical fragments, timestamps, tags |

## Typography Rules

- Letter spacing should be `0` by default.
- Do not use aggressive uppercase.
- Do not use ultra-thin text for important content.
- Keep line lengths between 52 and 72 characters for reading sections.
- Korean body text should have enough line height to feel relaxed.
- Use serif type sparingly for reflective statements, not for the entire page.
- Technical labels may use monospace, but the page should not feel like a dev
  tool.

---

# 6. Layout System

## Page Widths

```css
--max-page: 1200px;
--max-reading: 760px;
--max-narrow: 560px;
--gutter-desktop: 40px;
--gutter-tablet: 28px;
--gutter-mobile: 20px;
```

## Spacing Scale

Use an 8px-based spacing system.

| Token      | Value | Usage                    |
| ---------- | ----: | ------------------------ |
| `space-1`  |   4px | Fine alignment           |
| `space-2`  |   8px | Small gaps               |
| `space-3`  |  12px | Label groups             |
| `space-4`  |  16px | Component padding        |
| `space-6`  |  24px | Paragraph groups         |
| `space-8`  |  32px | Card and block spacing   |
| `space-12` |  48px | Section internal rhythm  |
| `space-16` |  64px | Section separation       |
| `space-24` |  96px | Major section separation |
| `space-32` | 128px | Hero and chapter spacing |

## Layout Principles

- Use vertical rhythm more than decorative containers.
- Keep the hero full-bleed or visually immersive.
- Let the next section be slightly visible beneath the hero on desktop and
  mobile.
- Avoid centered text for long sections.
- Alternate between wide atmospheric sections and narrow reading sections.
- Use asymmetry lightly: offset captions, small side notes, or staggered
  fragments.
- Do not use nested cards.

---

# 7. Page Structure

The page should be a guided discovery, not a list of facts.

## Recommended Sections

1. Hero: Yoonseul first impression
2. Identity: "I am a maker"
3. Stay: what Yurim wants people to feel
4. Beauty: what beauty means here
5. Curiosity: fragments that reward exploration
6. Making: selected works or evidence of making
7. Principles: human and product principles
8. Closing: a quiet invitation to continue exploring

## Hero Requirements

The hero must include:

- `Yurim Lee` as the primary first-viewport identity signal
- one short positioning line
- interactive yoonseul-inspired shimmer
- gentle motion that responds to pointer movement
- no boxed hero card
- no generic stock portrait unless it is intentional and high-quality

Possible hero copy:

> Yurim Lee makes things people willingly stay with.

Alternative quieter copy:

> A maker drawn to beauty, curiosity, and the kind of experiences people choose
> to stay with.

## Section Rhythm

Each section should answer one question:

- Who is this person?
- What does she care about?
- What does she make?
- How does she think?
- Why would I want to know more?

Do not answer all of these at once.

## Making / Projects Section

The primary evidence should be personal side projects and publicly shareable
company work.

Projects should be framed as evidence of taste, values, and making process, not
as achievement trophies.

Each project preview should include:

- project name
- one-line human description
- role or contribution
- why it mattered
- public availability status: `public`, `limited`, or `private context`
- optional technical notes if they clarify the making process

Avoid:

- inflated impact metrics
- confidential company details
- dense resume bullets
- technology lists without context

## Closing CTA

The final CTA should lead to a broader project list page.

Primary CTA copy:

> Explore more work

Alternative quieter copy:

> Keep looking around

Destination:

- a project list page that can include side projects, public company work,
  resume-like details, writing, and deeper technical context

The CTA should feel like an invitation to continue, not a conversion endpoint.

---

# 8. Components

## Buttons

Use buttons sparingly. The page should not feel conversion-driven.

Primary button:

- text: short and human, e.g. `Explore more work`, `Keep looking around`
- background: `ink`
- text: `canvas-clear`
- radius: 999px
- padding: 12px 18px
- hover: background moves toward `sea-deep`

Secondary button:

- transparent background
- 1px border `sea-line`
- text `ink`
- hover background `sea-glass`

Avoid:

- loud CTA colors
- oversized pill buttons
- multiple competing CTAs
- marketing copy like `Get started now`

## Links

Links should feel discoverable but quiet.

- Default: text `ink`, underline offset 3px, decoration `sea-line`
- Hover: decoration `sun-glint`
- External links may use a small arrow, but do not overuse icons.

## Cards

Cards are allowed only for repeated content.

Use for:

- selected works
- notes
- fragments
- principles

Do not use cards for:

- the hero
- every page section
- decorative empty blocks

Card style:

- background `canvas-clear` with 75-90% opacity
- border 1px solid `sea-line`
- radius 8px
- shadow extremely subtle or none
- padding 24-32px

## Tags

Tags should be small and quiet.

- font: mono label
- background: `mist`
- border: `sea-line`
- radius: 999px
- avoid colorful tag clouds

## Dividers

Use dividers like waterlines:

- 1px solid `sea-line`
- or soft gradient line from transparent to `sea-line` to transparent
- never heavy black section borders

---

# 9. Motion & Interaction

Motion should feel ambient, slow, and optional.

## Motion Tokens

```css
--ease-yoonseul: cubic-bezier(0.22, 1, 0.36, 1);
--duration-fast: 160ms;
--duration-normal: 280ms;
--duration-slow: 900ms;
--duration-ambient: 8000ms;
```

## Recommended Motion

- subtle shimmer in the hero visual
- slow light drift
- pointer movement slightly changes shimmer direction, highlight intensity, and
  ripple focus
- slight opacity and translate on section reveal
- hover transitions under 280ms
- no bouncing
- no parallax that fights reading

## Scroll Behavior

Scrolling should feel like moving through depth.

- sections may fade in gently
- important text should not animate letter-by-letter
- avoid scroll hijacking
- avoid forced snap scrolling
- respect `prefers-reduced-motion`

## Hero Shimmer Interaction

The hero visual should use code-generated shimmer rather than a static image.
Three.js, React Three Fiber, or raw WebGL are acceptable implementation paths.

Interaction model:

- pointer position should be normalized and passed into the shader as a uniform
- pointer movement should influence light direction, ripple center, or surface
  distortion
- the effect should continue moving subtly when the pointer is idle
- interaction should feel like changing the angle of reflected sunlight, not
  like poking a cartoon water surface
- on touch devices, shimmer may respond to touch position or use ambient motion
  only

Technical approach:

- use a fullscreen or hero-sized plane with a custom fragment shader
- combine layered sine/noise fields for water movement
- use high-frequency highlights sparingly for sunlight glints
- optionally use a render target or canvas texture for mouse ripple trails
- optionally use raycasting if the pointer needs accurate world-space
  interaction on a 3D plane
- keep geometry simple; spend complexity in the shader and lighting behavior

Performance constraints:

- target 60fps on modern laptops
- cap device pixel ratio for the WebGL canvas, usually around `1.5`
- pause or reduce animation when the tab is hidden
- provide a static fallback for unsupported WebGL
- respect `prefers-reduced-motion` by disabling pointer ripples and using a
  still or very slow shimmer

Avoid:

- heavy realistic ocean simulation
- large 3D scenes that distract from the page
- aggressive displacement that makes text hard to read
- water-drop novelty effects
- loud cursor trails

---

# 10. Imagery & Visual Metaphor

The page needs a real visual signal. Do not rely only on gradients, abstract
SVG decorations, or stock imagery.

Acceptable visual sources:

- primary: coded Three.js/WebGL shimmer field
- fallback: generated bitmap image of sunlight on water
- fallback: real photography of reflected light on water
- fallback: subtle video loop of water reflection

Visual rules:

- keep the water/light visual inspectable and recognizable
- avoid dark, blurred, generic atmosphere
- avoid tropical vacation imagery
- avoid overly literal sun icons or wave icons
- avoid decorative blobs
- do not use a generic desk setup as the primary brand image
- do not let the shimmer compete with the content hierarchy

If using the coded shimmer, prefer:

- shallow, close-up light behavior rather than a full ocean scene
- pale gold glints over clear water tones
- slow wave interference
- pointer-responsive light angle
- a feeling of depth without literal 3D objects

If using generated fallback imagery, prefer:

- close-up sunlight reflection on calm water
- morning or late afternoon light
- silver, pale gold, and clear sea tones
- no people
- no text
- no dramatic storm or sunset cliche

---

# 11. Voice In UI

Voice should be calm, friendly, and reflective.

## Writing Rules

- Share process more than certainty.
- Prefer short, precise sentences.
- Leave room for interpretation.
- Avoid hype language.
- Avoid productivity-culture language.
- Avoid resume-style summaries.
- Do not overuse poetic fragments; clarity still matters.

## Preferred Phrases

- "I make things people willingly stay with."
- "Development is one of my tools."
- "I like discovery more than explanation."
- "People notice the light first. They discover the depth later."
- "Some details are better found slowly."
- "A few things I have made, and a few things I am still learning how to make."

## Avoid Phrases

- "I build scalable solutions."
- "Passionate full-stack developer."
- "Growth-driven personal brand."
- "Let's connect and create impact."
- "Crafting seamless digital experiences."

---

# 12. Do's And Don'ts

## Do

- make the first screen visually memorable
- use restrained sunlight accents
- let content unfold gradually
- make the person feel present
- show work as evidence of values
- preserve quiet confidence
- make the page comfortable to read
- keep technical details available but not dominant

## Don't

- make it look like a portfolio template
- lead with project grids
- use fake productivity aesthetics
- add metrics for self-promotion
- use loud gradients or floating blobs
- hide all substance behind vague poetry
- overuse cards, badges, or pills
- make every line sound like a slogan
- turn curiosity into mystery that becomes frustrating

---

# 13. Responsive Behavior

## Breakpoints

```css
--bp-mobile: 480px;
--bp-tablet: 768px;
--bp-desktop: 1024px;
--bp-wide: 1440px;
```

## Mobile

- hero should fit within the first viewport while showing a hint of the next
  section
- keep the name visible without excessive scrolling
- reduce display type rather than scaling with viewport units
- maintain at least 20px horizontal padding
- keep touch targets at least 44px high
- avoid tiny captions over complex imagery

## Tablet

- use a single-column reading flow with occasional offset details
- do not force desktop grid layouts too early
- keep visual rhythm calm

## Desktop

- use wide atmospheric hero
- use constrained reading columns
- allow side notes or fragments beside main text
- avoid filling every horizontal gap

---

# 14. Accessibility

- Text contrast must meet WCAG AA.
- Important text must not sit directly over busy shimmer unless protected by
  contrast treatment.
- All motion must respect `prefers-reduced-motion`.
- Links must be visually identifiable without color alone.
- Interactive elements must have visible focus states.
- Do not encode meaning only through animation.
- Image/video hero must have descriptive alternative text or be marked
  decorative if it adds no content.

## Focus State

Use a calm but visible focus ring:

```css
outline: 2px solid #f4c95d;
outline-offset: 3px;
```

---

# 15. Agent Build Prompt

When building the page, use this prompt as the condensed direction:

> Build a personal branding page for Yurim Lee using the Yoonseul design system.
> It should feel like sunlight reflected on water: bright but gentle, calm but
> memorable, simple first and meaningful later. This is not a resume, portfolio
> grid, or SaaS landing page. The first viewport must make the visitor feel
> beauty and curiosity, with Yurim Lee as a clear first-viewport signal and a
> coded Three.js/WebGL yoonseul shimmer that responds gently to pointer movement.
> Use a light-first palette, precise typography, generous spacing, subtle
> waterline dividers, rare sunlight accents, and slow ambient motion. Use English
> for the page structure and navigation, while allowing Korean for nuanced
> personal writing and project reflections. Reveal identity, values, making, and
> principles gradually. The closing CTA should invite visitors to a broader
> project list page. Avoid hype, aggressive CTAs, nested cards, loud gradients,
> generic developer branding, and resume-first presentation.

---

# 16. Confirmed Direction

These decisions are currently confirmed:

- Public name: `Yurim Lee`.
- Language strategy: English-first structure with Korean detail where it adds
  nuance.
- Primary evidence: personal side projects and publicly shareable company work.
- Hero visual source: coded Three.js/WebGL shimmer.
- Closing action: lead visitors to a broader project list page.

---

# 17. Technical References

These references are directional, not visual targets to copy exactly.

- Three.js examples include shader, ocean, sky, and shadow-related examples that
  are useful for understanding the baseline rendering toolkit:
  `https://threejs.org/examples/`
- Codrops' water-like distortion approach tracks multiple independent cursor
  ripples instead of only passing the current mouse position into a shader:
  `https://tympanus.net/codrops/2019/10/08/creating-a-water-like-distortion-effect-with-three-js/`
- Franky Hung's Three.js water waves article describes using `Raycaster` and
  normalized pointer coordinates for mouse-triggered ripples:
  `https://franky-arkon-digital.medium.com/realistic-but-fast-water-waves-in-three-js-a48e2c9b0695`
- Maxime Heckel's caustics article is useful for understanding shader-based
  light patterns, render targets, normals, and performance-aware caustic
  illusions:
  `https://blog.maximeheckel.com/posts/caustics-in-webgl/`
- NVIDIA GPU Gems chapter 2 is useful as a lower-level reference because it
  explicitly frames real-time caustics as aesthetics-driven rather than fully
  physically accurate:
  `https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-2-rendering-water-caustics`
