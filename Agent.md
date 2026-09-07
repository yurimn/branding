# AGENT.md

## Project Purpose

This project is Yurim Lee's personal branding site.

It combines:

- a yoonseul-inspired first impression
- a concise resume timeline
- a project archive with Nemodemic, app/web projects, teaching and problem setting
- a small visitor API

The site should communicate taste, curiosity, and evidence of making. It should
not become a generic developer portfolio, a resume template, or a marketing
landing page.

## Relationship To BRANDING.md And DESIGN.md

Use `BRANDING.md` as the source for identity, values, voice, and product
principles.

Use `DESIGN.md` as the source for visual system, layout rules, interaction
rules, component expectations, and current information architecture.

When implementation and documents drift, update the documents in the same
change or explicitly call out the drift.

## Current Architecture

- Routes live under `app/(routes)`.
- Shared UI lives under `app/components`.
- Timeline-specific cards live under `app/components/TimelineCards`.
- Data lives under `app/data`.
- Design tokens and global styles live under `app/styles`.
- Shared utilities live under `app/utils`.

There is no `/projects` route. The home hero `View work` action scrolls to the
home page `04 Projects` section.

## Styling Rules

- Use Tailwind CSS and the existing tokens/utilities.
- Keep reusable style primitives in `app/styles`.
- Prefer data-driven rendering over component-level checks for specific slugs,
  names, or one-off project identities.
- Do not add new visual systems when the yoonseul system already covers the
  need.
- All timeline cards should use `TimelineCards/TimelineCard.tsx` for their
  shared frame and hover behavior.
- Keep the fixed header small, with translucent fill, blur and a quiet border.
- `app/layout.tsx` owns the shared header and ocean canvas. The visitor footer
  and its frontend requests are disabled while remote DB setup is deferred.
  Header navigation is a server component; only the theme switch is interactive.
- The original home and Nemodemic layouts and shared components are retained.
  The user approved pixel-inspired typography and visual details; see DESIGN.md.
  Do not revive the discarded Playground design.
- All visible text is at least 14px, with body text at 16px or larger.
- Preserve the original company summary copy restored at the user's explicit request.
  Do not expand it with internal project details, architecture, screens, code or
  unpublished metrics from the resume source.
- The ocean uses one Three.js fullscreen shader. Respect reduced motion, pause
  in hidden tabs, and use the Canvas 2D water renderer when WebGL is unavailable.
  Never require visitors to change graphics settings to see the background.
- Visitor counts persist in SQLite locally. See `VISITORS.md` for remote DB setup.

## Formatting

Use Prettier for formatting.

Commands:

```bash
npm run format
npm run format:check
```

Run `npm run lint` and `npm run build` after meaningful code changes.

`npm run dev` uses Webpack. Next 16.2.9's Turbopack development server crashed
locally with `RangeError: Map maximum size exceeded` in AsyncHook tracking.
Keep the Webpack workaround until a verified upstream fix is available.

## Commit Convention

Use Conventional Commits from now on.

Format:

```text
type(scope): summary
```

The scope is optional. Keep the summary short, imperative, and lowercase unless
a proper noun requires capitalization.

Common types:

- `feat`: user-facing feature
- `fix`: bug fix
- `refactor`: code restructuring without behavior change
- `style`: formatting or visual/style-only changes
- `docs`: documentation-only changes
- `chore`: tooling, dependencies, repo maintenance
- `test`: tests only
- `build`: build system or package changes
- `ci`: CI configuration
- `perf`: performance improvement
- `revert`: revert a previous commit

Examples:

```text
feat(home): scroll hero cta to projects
fix(timeline): offset sticky headers below nav
refactor(timeline): move shared card frame
style(header): replace theme icon with switch
docs: update branding and agent rules
chore: add prettier setup
```

Prefer one coherent reason per commit. If a task mixes tooling, docs, and UI
behavior, split commits when practical.
