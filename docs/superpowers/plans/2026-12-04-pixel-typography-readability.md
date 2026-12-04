# Pixel Typography Readability Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Do not dispatch subagents.

**Goal:** Keep the arcade heading identity while making dense interface text readable under Chrome's Blurred Vision simulation.

**Architecture:** Keep `PixelHeading` as the semantic H1/H2 primitive and let a long heading expose one explicit pixel lead within otherwise Inter text. Use shared CSS font roles for the rest of the interface. Mark legal documents in the DOM so their entire shared shell can use Inter without converting the layouts to client components.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript strict, Tailwind CSS 4, Vitest, Chromium DevTools Protocol.

**Spec:** `docs/superpowers/specs/ticket-7-clean-pixel-art-design.md`, refined by the user's approved typography decisions in this conversation on 2026-12-04. This plan supersedes that spec's fluid Press Start sizing and Silkscreen navigation rule only.

## Global Constraints

- Preserve FR/EN routes, slugs, RSS aggregation, contact flow, project data, and existing SEO metadata.
- Short H1/H2 text uses Press Start 2P. Long editorial H1/H2 text keeps one short Press Start 2P lead and an Inter remainder in the same heading. External RSS article H3 remains Inter.
- Press Start 2P uses default-root-size steps of 16, 24, 32, or 48 CSS px, no `clamp()`, artificial weight, artificial italic, shadow, or stroke. Browser zoom stays available.
- Navigation, language controls, every badge, table-of-contents text, and dense footer text use Inter; navigation, language, and badges have a 16 px minimum.
- `ActionLink` and `ActionButton`, including the secondary CV link, and the skip link keep Silkscreen at 16 px minimum. Footer section headings keep Silkscreen at 16 px. Metadata keeps VT323 at 24 px. Pixel families use `font-synthesis: none`.
- All text on legal routes, including Header, Footer, skip link, and metadata, uses Inter. Keep arcade borders, frames, colors, and image logo.
- Never create or change `.env`, `.env.local`, or any `.env.*` file except `.exemple.env`. Do not push, merge, or deploy.

## File Map

| Unit | Files | Responsibility |
| --- | --- | --- |
| Heading primitive | `src/components/ui/PixelHeading.tsx`, `src/app/globals.css` | Semantic short and hybrid headings, stepped sizes, no synthetic styling |
| Editorial pages | `src/components/pages/ExperiencesPage.tsx`, `src/components/monitoring/MonitoringPage.tsx`, `src/components/projects/ProjectCaseStudy.tsx`, `src/lib/i18n/{types,fr,en}.ts` | Short H1 copy, descriptive subtitles, explicit leads on long headings |
| Dense UI | `src/components/Header.tsx`, `LanguageSwitcher.tsx`, `Footer.tsx`, `SiteShell.tsx`, `projects/ProjectCard.tsx`, `legal/LegalDocumentPage.tsx`, `src/app/globals.css` | Readable labels, preserved CTA/skip/metadata pixel roles, legal override |
| Verification | Existing view tests plus `src/components/ui/PixelHeading.test.tsx` | Semantic heading checks and real browser checks |

### Task 1: Semantic heading primitive and short H1 copy

**Files:** Modify `src/components/ui/PixelHeading.test.tsx`, `PixelHeading.tsx`, `src/components/pages/LocalizedPages.test.tsx`, `ExperiencesPage.tsx`, `src/components/monitoring/MonitoringPage.test.tsx`, `MonitoringPage.tsx`, `src/lib/i18n/types.ts`, `fr.ts`, `en.ts`.

**Interface:** `PixelHeading` adds optional `lead: string` for a long string title. The rendered H1/H2 still contains the entire title once. The experience and monitoring dictionaries add `subtitle: string` while `title` becomes short display copy; SEO metadata stays as is.

- [x] Correct the new test environment with `// @vitest-environment jsdom`, then run `npm run test -- src/components/ui/PixelHeading.test.tsx`. Expected red: long heading has no isolated `pixel-heading-lead` span.
- [x] Implement the minimal long-heading split. Render `<span className="pixel-heading-lead">{lead}</span>` followed by the remaining text from `children`; reject a mismatched lead instead of silently dropping copy. Run the targeted test to green.
- [x] Add failing page tests for short H1 plus a distinct descriptive subtitle in FR and EN. For example, assert the rendered experience H1 text is `Expériences` or `Experience` and an Inter subtitle describes client work and internships. Do the equivalent for `Veille` and `Tech monitoring`.
- [x] Add `subtitle` to the dictionary type and localized data, shorten the visible `title`, and update the two pages. Preserve the existing intro as a separate paragraph. Run `npm run test -- src/components/pages/LocalizedPages.test.tsx src/components/monitoring/MonitoringPage.test.tsx`.

### Task 2: Editorial hybrid headings

**Files:** Modify `src/components/pages/ExperiencesPage.tsx`, `src/components/monitoring/MonitoringPage.tsx`, `src/components/projects/ProjectCaseStudy.tsx` and their existing tests.

**Interface:** Long editorial headings pass an explicit meaningful `lead` to `PixelHeading`; short H2 text renders entirely in Press Start 2P. Project H1 leads are the project names before ` - `, and project section H2 leads are the first meaningful word where the title has more than two words.

- [x] Add failing tests that assert `Interventions` / `Client work`, monitoring section leads, and a project name such as `GestImmo` are isolated in the same H1/H2 while full heading text and anchors remain intact.
- [x] Supply explicit locale-aware leads on experiences and monitoring headings. Split project case-study H1 at the existing ` - ` separator and hybridize H2 text longer than two words. Leave RSS item H3 untouched.
- [x] Run `npm run test -- src/components/pages/LocalizedPages.test.tsx src/components/monitoring/MonitoringPage.test.tsx src/components/projects/ProjectCaseStudy.test.tsx`.

### Task 3: Typography roles, legal override, and responsive structure

**Files:** Modify `src/app/globals.css`, `src/components/Header.tsx`, `LanguageSwitcher.tsx`, `Footer.tsx`, `SiteShell.tsx`, `projects/ProjectCard.tsx`, `projects/ProjectCaseStudy.tsx`, `legal/LegalDocumentPage.tsx`; adjust behavior tests only if a real contract changes.

**Interface:** `.pixel-heading` uses stepped sizes; `.pixel-heading-long` uses Inter with `.pixel-heading-lead` in Press Start 2P. `.pixel-badge` uses 16 px Inter; `.meta-text` uses 24 px VT323. `.footer-heading` and the skip link use 16 px Silkscreen. A `.legal-document` marker activates a shell-wide Inter override.

- [x] Replace the fluid pixel font sizes with 16/24/32/48 px breakpoint steps and remove fractional letter spacing from pixel text. Set `font-weight: 400`, `font-style: normal`, and `font-synthesis: none` where pixel glyphs are rendered.
- [x] Set navigation, language controls, all badges (including neutral technology badges), table-of-contents labels, and dense footer copy to Inter. Raise navigation, language, and badge labels to at least 16 px. Keep existing borders, colors, focus, and hit targets.
- [x] Set both action variants and the skip link to 16 px Silkscreen; allow skip-link text to wrap inside its box at 320/375 px. Set Footer section headings to 16 px Silkscreen with an available real weight. Set `.meta-text` to 24 px VT323.
- [x] Add `.legal-document` to the legal article and scope the Inter override to `body:has(.legal-document)` so Header, Footer, skip link, and legal metadata are sans-serif on those routes.
- [x] Run focused page/header/legal tests, then `npx tsc --noEmit --incremental false`.

### Task 4: Browser and project verification

**Files:** Only adjust files above if verification exposes a concrete defect.

**Interface:** No public API change.

- [x] Use local Chromium to inspect FR/EN home, projects, a case study, experiences, monitoring, contact, and legal/privacy at 320, 375, 1024, 1280, and a wide desktop size where relevant. Check actual computed font family/size and horizontal overflow.
- [x] Check the skip link at 320/375 px against `FR / EN` and the menu button, including focus and internal wrapping. Check desktop Header alignment at 1024-1280 px.
- [x] Use Chrome DevTools Protocol `Emulation.setEmulatedVisionDeficiency` with `type: 'blurredVision'` and repeat representative readability checks. Check 200% zoom/reflow and ensure it remains user controlled.
- [x] Run `npm run test`, `npm run lint`, `npm run build`, and `npx tsc --noEmit --incremental false`. Inspect `git diff --check` and `git status --short`, and report any browser or external-service limitations accurately.
