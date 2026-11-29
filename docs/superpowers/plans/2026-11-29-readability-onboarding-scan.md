# Readability, Merged Onboarding and Scan Prominence Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every screen readable on a phone, restore the owner's welcome cards as the opening of the teammate's survey-plus-tour flow, put Scan first on Home and in navigation, and rewrite the scan result page in plain words.

**Architecture:** Six named text sizes go into the Tailwind v4 theme, and a guard test tracks the per-screen pass that replaces ad-hoc sizes with them. Feature work reuses existing pieces: the restored `WelcomeSlides` renders inline on `/onboarding`, the Home tour steps move into a testable builder, and a URL-driven entry (`?method=`, `?sample=1`) connects the new Home scanner to the Scan page. Result-page labels move into the typed dictionary, and citations fold behind a disclosure.

**Tech Stack:** Next.js 16.4.6 (App Router, client components), React, Tailwind CSS v4, Vitest (node environment, `renderToStaticMarkup`), Phosphor and lucide icons, `motion/react`.

**Spec:** `docs/superpowers/specs/2026-11-29-readability-onboarding-scan-design.md`

## Global Constraints

- Next.js 16.4.6 has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing code; for `useSearchParams` read `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/use-search-params.md`.
- Tailwind v4 theme tokens go in the `@theme inline` block at the top of `src/app/globals.css`.
- No new dependencies.
- All user data stays client-side. Flags use `src/lib/guide/guide-storage.ts` and `src/components/guide/use-guide-flag.ts`; every storage access stays in try/catch.
- Any string this work adds or rewrites goes into the typed dictionary (`src/lib/i18n/types.ts`, values in `vi.ts` and `en.ts`). Untouched inline `isEn ? … : …` strings may stay.
- Do not change: survey questions or redirect rules, rules-engine/ingredient content (`src/lib/rules/`, `src/lib/data/`), `src/app/(app)/admin/`, the icon libraries, colors, fonts or shapes.
- Existing `data-tour` attributes stay, or change together with the tour steps that target them.
- Named sizes (exact values): `text-reading` 1rem / 1.6 · `text-label` 1.0625rem / 1.4 · `text-title` 1.1875rem / 1.3 · `text-subtitle` 0.9375rem / 1.5 · `text-chip` 0.8125rem / 1.3 · `text-eyebrow` 0.75rem / 1.4.
- Nothing under 13px except `text-eyebrow` (12px). Touch targets ≥ 44px. Bottom-bar Scan button 56px.
- Browser checks run at 390×844 (phone) and 1440×900 (desktop), light and dark; the header must also fit at 768px.
- Text-size pass: one commit per screen.
- Every commit ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Before each commit: `npm run typecheck`, `npm run lint` and `npx vitest run` pass. `npm run build` must pass at Tasks 5 and 17.

### Text-size pass procedure (used by Tasks 7, 9–16)

Map each size class on the screen to a role:

| Today | Role |
|---|---|
| paragraphs, descriptions, instructions, form help (`text-xs`/`text-sm`/`text-base`) | `text-reading` |
| ingredient/product names, list-item titles, form labels | `text-label` |
| card and section titles (`CardTitle`, `h3`, `text-lg` titles) | `text-title` |
| subtitles, secondary lines, metadata | `text-subtitle` |
| badges, chips, pills, tags, small buttons, any `text-[10px]`/`text-[11px]` | `text-chip` |
| small uppercase lines above headings, bottom-bar labels | `text-eyebrow` with `tracking-[0.08em]` |

- Page headings at `text-xl` and above keep their sizes.
- Drop responsive size variants such as `sm:text-sm`. Add one back only as a named size (e.g. `sm:text-title`).
- A chip that no longer fits beside a name wraps onto its own line under it (`flex-wrap`); it must not squeeze the name.
- An eyebrow that still wraps at 390px gets shorter wording (dictionary strings) or stays inline-English as written.
- Interactive controls you touch get ≥ 44px (`min-h-11` / `size-11`).
- Remove the screen's files from `PENDING` in `tests/ui/text-size-roles.test.ts`. The guard test then passes only when those files are clean.
- Check the screen in the browser at 390×844 and 1440×900: no horizontal scroll, no overlaps, no clipped text.

## Review Focus

- Someone without a profile who has already seen the welcome returns to `/onboarding`: they expect question 1 straight away, with no flash of the cards (decision test in Task 2; flash check in Task 3).
- After "delete all data", the next survey visit shows the welcome again (`clearGuideFlags` test in Task 2).
- A hand-edited or stale URL such as `/scan?method=camera&sample=yes` opens the photo tab and does not open the sample (Task 5).
- With English selected, a result page built from Vietnamese product data shows English labels; only product and ingredient data may be Vietnamese (Task 8).
- A guest on Home (extra survey button, tour minimized) can still see the scanner's button above the bottom bar at 390×844, and the minimized tour pill doesn't cover it (Task 6 measurement, Task 4 pill check).

---

### Task 1: Named text sizes, guard test, Button/Badge, design system doc

**Files:**
- Modify: `src/app/globals.css` (the `@theme inline` block, lines 6–…)
- Modify: `src/components/ui/button.tsx`, `src/components/ui/badge.tsx`
- Modify: `design-system/safelytic/MASTER.md`
- Test: `tests/ui/text-size-roles.test.ts`

**Interfaces:**
- Produces: utilities `text-reading`, `text-label`, `text-title`, `text-subtitle`, `text-chip`, `text-eyebrow`; the exported-nothing guard test with a `PENDING: string[]` list that later tasks shrink.

- [ ] **Step 1: Write the failing test**

```ts
// tests/ui/text-size-roles.test.ts
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROLES: Record<string, [size: string, leading: string]> = {
  reading: ["1rem", "1.6"],
  label: ["1.0625rem", "1.4"],
  title: ["1.1875rem", "1.3"],
  subtitle: ["0.9375rem", "1.5"],
  chip: ["0.8125rem", "1.3"],
  eyebrow: ["0.75rem", "1.4"],
};
const FORBIDDEN = /\btext-(xs|sm|base)\b|text-\[(?:[0-9]|1[0-9])px\]/;
const EXCLUDED = [
  "src/app/(app)/admin/",                         // out of scope (spec non-goal)
  "src/components/layout/desktop-sidebar.tsx",     // not rendered anywhere
  "src/components/layout/disclaimer-banner.tsx",   // not rendered anywhere
  "src/components/shared/lab-telemetry-hud.tsx",   // not rendered anywhere
];
// Files still waiting for their text-size pass. Each pass task removes its files.
const PENDING: string[] = [ /* every file the guard flags today, except button.tsx and badge.tsx */ ];

function listTsx(dir: string): string[] { /* recursive walk returning .tsx paths with "/" separators */ }
const files = listTsx("src").filter((f) => !EXCLUDED.some((e) => f.startsWith(e)));

describe("named text sizes", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  it.each(Object.entries(ROLES))("defines text-%s", (name, [size, leading]) => {
    expect(css).toContain(`--text-${name}: ${size};`);
    expect(css).toContain(`--text-${name}--line-height: ${leading};`);
  });
  it("passed files use only named text sizes", () => {
    const offenders = files.filter((f) => !PENDING.includes(f) && FORBIDDEN.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });
  it("every pending file still needs its pass", () => {
    const clean = PENDING.filter((f) => !FORBIDDEN.test(readFileSync(f, "utf8")));
    expect(clean).toEqual([]);
  });
});
```

Fill `PENDING` with the output of `grep -rlE '\btext-(xs|sm|base)\b|text-\[(1?[0-9])px\]' src | grep '\.tsx$'` minus the `EXCLUDED` entries, `src/components/ui/button.tsx` and `src/components/ui/badge.tsx` (38 files today).

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/ui/text-size-roles.test.ts`
Expected: FAIL. The six "defines text-*" cases fail, and "passed files" lists `button.tsx` and `badge.tsx`.

- [ ] **Step 3: Add the six tokens to `@theme inline` in `src/app/globals.css`**

Twelve lines in the form `--text-reading: 1rem;` / `--text-reading--line-height: 1.6;`, with the values from Global Constraints.

- [ ] **Step 4: Move Button and Badge to named sizes**

`button.tsx`: base classes use `text-reading`; size `sm` uses `text-chip` instead of `text-xs`; size `lg` uses `text-reading` instead of `text-base`. `badge.tsx`: `text-xs` becomes `text-chip`.

- [ ] **Step 5: Run the test to verify it passes**

Run: `npx vitest run tests/ui/text-size-roles.test.ts`
Expected: PASS (8 tests)

- [ ] **Step 6: Update `design-system/safelytic/MASTER.md`**

Describe the app as it is now:
- the Sapphire palette from `globals.css` (light and dark tables);
- the fonts loaded in `src/app/layout.tsx`: Be Vietnam Pro for body (`--font-sans`), Plus Jakarta Sans for display, Cormorant Garamond italic for editorial accents;
- icons: Phosphor in redesigned surfaces, lucide in older components;
- the six named sizes with their uses (the role table from the pass procedure above).

Keep the accessibility rules. Change the minimum font size to 13px, except `text-eyebrow` (12px). Remove the outdated Soft UI Evolution palette tables.

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css src/components/ui/button.tsx src/components/ui/badge.tsx design-system/safelytic/MASTER.md tests/ui/text-size-roles.test.ts
git commit -m "feat(ui): named text sizes with a guard test for the per-screen pass"
```

---

### Task 2: Restore welcome cards for inline use, welcome flag and visibility rule

**Files:**
- Create (restore): `src/components/guide/welcome-slides.tsx`, `tests/ui/guide-welcome.test.tsx`, `src/lib/guide/welcome-visibility.ts`, `tests/guide/welcome-visibility.test.ts`
- Modify: `src/lib/guide/guide-storage.ts`, `tests/guide/guide-storage.test.ts`
- Modify: `src/lib/i18n/types.ts`, `src/lib/i18n/vi.ts`, `src/lib/i18n/en.ts` (the `guide` block)

**Interfaces:**
- Produces:
  - `WelcomeSlides({ onStartSurvey, initialSlide }: { onStartSurvey: () => void; initialSlide?: number })` in `welcome-slides.tsx`
  - `WELCOME_SEEN_KEY = "safelytic_guide_welcome_seen"`; `GuideFlagKey = typeof WELCOME_SEEN_KEY | typeof CHECKLIST_HIDDEN_KEY`
  - `shouldShowSurveyWelcome({ hasProfile, welcomeSeen }: { hasProfile: boolean; welcomeSeen: boolean }): boolean`
  - dictionary keys `guide.welcome.{skip, startSurvey, slideCounter, exploreAsGuest, slides.{intro,survey,scan}.{title,body}}`

- [ ] **Step 1: Restore the old files as the starting point**

```bash
git show 29ddc08^:src/components/guide/welcome-slides.tsx > src/components/guide/welcome-slides.tsx
git show 29ddc08^:tests/ui/guide-welcome.test.tsx > tests/ui/guide-welcome.test.tsx
```

Copy the `guide.welcome` block from `git show 29ddc08^:src/lib/i18n/{types,vi,en}.ts` into the current `guide` block, before `checklist`. Do not restore `helpButtonLabel`.

- [ ] **Step 2: Write the failing tests**

`tests/guide/welcome-visibility.test.ts`, `describe("shouldShowSurveyWelcome")`:
- `{ hasProfile: false, welcomeSeen: false }` → `true`
- `{ hasProfile: false, welcomeSeen: true }` → `false`
- `{ hasProfile: true, welcomeSeen: false }` → `false`
- `{ hasProfile: true, welcomeSeen: true }` → `false`

In `tests/guide/guide-storage.test.ts`, add `it("clears the welcome flag so a wiped user sees the welcome again")`: write both `WELCOME_SEEN_KEY` and `CHECKLIST_HIDDEN_KEY`, run `await idbClearAllStores()`, then assert `readGuideFlag(WELCOME_SEEN_KEY)` is `false` and `storage.getItem("safelytic_guide_welcome_seen")` is `null`.

Rewrite `tests/ui/guide-welcome.test.tsx` for the new props:
- `renderToStaticMarkup(<WelcomeSlides onStartSurvey={() => {}} />)` contains `vi.guide.welcome.slides.intro.title` and `vi.guide.welcome.skip`.
- `initialSlide={2}` contains `vi.guide.welcome.startSurvey` and contains no `href=` (it's a button, not a link).
- `vi.guide.welcome.slides.survey.title` contains "4 chạm"; `en.guide.welcome.slides.survey.title` contains "4-tap".
- `findVietnameseStrings(en.guide.welcome)` equals `[]`.
- `"later" in vi.guide.welcome` and `"scanProduct" in vi.guide.welcome` are both `false`.

- [ ] **Step 3: Run the tests to verify they fail**

Run: `npx vitest run tests/guide tests/ui/guide-welcome.test.tsx`
Expected: FAIL. `welcome-visibility` can't be found, `WELCOME_SEEN_KEY` isn't exported, and the slide props don't match.

- [ ] **Step 4: Implement**

- `guide-storage.ts`: add `WELCOME_SEEN_KEY`, widen `GuideFlagKey`, and put both keys in `ALL_GUIDE_FLAGS`.
- `welcome-visibility.ts`: `shouldShowSurveyWelcome` returns `!hasProfile && !welcomeSeen`.
- `welcome-slides.tsx`:
  - Replace `DialogTitle` with an `<h2 ref={titleRef} tabIndex={-1}>` and `DialogDescription` with a `<p>`.
  - Remove `hasProfile` and `LastSlideActions`.
  - "Skip" on any card calls `onStartSurvey`. The last card's primary `<Button>` labelled `startSurvey` also calls `onStartSurvey`.
  - Use named sizes: title `text-title`, body `text-reading`, buttons default.
- Dictionary:
  - Remove `later` and `scanProduct`.
  - Add `exploreAsGuest`: vi `"Để sau, xem thử giao diện ở chế độ khách →"`, en `"Skip for now, explore in guest mode →"`.
  - Card 2 title: vi `"Bước 1: Khảo sát da 4 chạm (~20 giây)"`, en `"Step 1: The 4-tap skin survey (about 20 seconds)"`.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run tests/guide tests/ui/guide-welcome.test.tsx`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/guide/welcome-slides.tsx src/lib/guide src/lib/i18n tests/guide tests/ui/guide-welcome.test.tsx
git commit -m "feat(guide): restore welcome cards for inline use on the survey page"
```

---

### Task 3: Welcome cards open the survey page

**Files:**
- Create: `src/components/guide/survey-welcome.tsx`
- Modify: `src/app/(app)/onboarding/page.tsx` (intro banner ~lines 314–329, progress bar ~331, step 1 block ~368–476, `handleSkipAsGuest` ~300)
- Test: `tests/ui/survey-welcome.test.tsx`

**Interfaces:**
- Consumes: `WelcomeSlides`, `WELCOME_SEEN_KEY`, `shouldShowSurveyWelcome`, `useGuideFlag(key): [isSet, setFlag]`, `guide.welcome.exploreAsGuest` (Task 2).
- Produces: `SurveyWelcome({ onStartSurvey, onExploreAsGuest }: { onStartSurvey: () => void; onExploreAsGuest: () => void })`.

- [ ] **Step 1: Write the failing test**

In `tests/ui/survey-welcome.test.tsx`, render `<SurveyWelcome onStartSurvey={() => {}} onExploreAsGuest={() => {}} />`:
- output contains `vi.guide.welcome.slides.intro.title`;
- output contains `vi.guide.welcome.exploreAsGuest`;
- output does not contain `"01 / 04"`.

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/ui/survey-welcome.test.tsx`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `SurveyWelcome`**

`WelcomeSlides` followed by a text button showing `guide.welcome.exploreAsGuest` that calls `onExploreAsGuest`, at least 44px tall, `text-reading`.

- [ ] **Step 4: Wire it into `onboarding/page.tsx`**

- `const [welcomeSeen, markWelcomeSeen] = useGuideFlag(WELCOME_SEEN_KEY);`
- `showWelcome = step === 1 && shouldShowSurveyWelcome({ hasProfile: Boolean(profile ?? completedProfile), welcomeSeen })`.
- While `useSafeLyticData().loading` is true, render neither the cards nor question 1. This prevents a flash of question 1 for first-timers, and a flash of the cards for people who have a profile.
- Delete the teammate's intro banner block ("Chào bạn mới đến với SafeLytic · Bước đầu tiên").
- Hide the progress bar and the step 1 block while `showWelcome` is true.
- `onStartSurvey={markWelcomeSeen}`; `onExploreAsGuest={() => { markWelcomeSeen(); handleSkipAsGuest(); }}`.
- The existing guest button under question 1 also uses `t("guide.welcome.exploreAsGuest")`.

- [ ] **Step 5: Run the tests**

Run: `npx vitest run tests/ui/survey-welcome.test.tsx tests/guide`
Expected: PASS

- [ ] **Step 6: Browser check (fresh browser profile, 390×844 and 1440×900)**

- Opening `/` redirects to `/onboarding`, which shows the cards with no banner and no "01 / 04".
- "Bắt đầu khảo sát" shows question 1. A reload shows question 1 directly, with no flash of the cards.
- In a second fresh profile, the guest link goes to Home and the tour starts.
- A user with a profile opening `/onboarding` never sees the cards.

- [ ] **Step 7: Commit**

```bash
git add src/components/guide/survey-welcome.tsx "src/app/(app)/onboarding/page.tsx" tests/ui/survey-welcome.test.tsx
git commit -m "feat(onboarding): welcome cards open the survey for first-time visitors"
```

---

### Task 4: Tour leads with Scan after the survey; minimized pill moved

**Files:**
- Create: `src/components/shared/tour-steps.ts`
- Modify: `src/components/shared/first-visit-guide.tsx` (`TourStepDef` ~130–146, Home step list ~426–539, minimized pill ~996–1015)
- Test: `tests/ui/home-tour-steps.test.ts`

**Interfaces:**
- Produces:
  - `export interface TourStepDef` (moved unchanged from `first-visit-guide.tsx`)
  - `export function buildHomeTourSteps(flags: { hasProfile: boolean; hasAnalysis: boolean; hasRoutine: boolean }): TourStepDef[]`
- Consumes (from Task 6): the `[data-tour="home-scanner"]` target.

- [ ] **Step 1: Write the failing test**

- With a profile, `buildHomeTourSteps({ hasProfile: true, hasAnalysis: false, hasRoutine: false }).map((s) => s.id)` equals `["home-scan", "home-matches", "home-search", "home-nav", "home-help"]`.
- For a guest (`hasProfile: false`), the ids equal `["home-survey", "home-scan", "home-search", "home-nav", "home-help"]`.
- The `home-scan` step's `targetSelectors[0]` is `'[data-tour="home-scanner"]'`, followed by `'[data-tour="home-scan-cta"]'`, `'[data-tour="nav-scan"]'`, `'[data-tour="mobile-nav-scan"]'`.
- Each step's `badgeVi` starts with `` `Bước ${index + 1} ·` `` and `badgeEn` with `` `Step ${index + 1} ·` ``.
- No step's `titleVi`, `titleEn`, `bodyVi` or `bodyEn` matches `/EXIF|INCI|hồ sơ da của bạn đã sẵn sàng/i`.
- The `home-matches` step's `ctaHref` is `"/discover?fit=compatible"`, and its target is `'[data-tour="home-primary-cta"]'`.

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/ui/home-tour-steps.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `buildHomeTourSteps` in `tour-steps.ts`**

- Move the Home step objects here.
- Generate the badge numbers from position.
- The scan step's copy is plain words, for example vi "Đang cầm sản phẩm trên tay? Chạm vào khung quét để chụp ảnh, nhập mã vạch hoặc dán bảng thành phần, rồi xem sản phẩm có hợp da bạn không."
- Rename "home-step-1-profile" to `home-survey` (guest only, copy unchanged).
- Add `home-matches` (profile only): title vi "Xem sản phẩm hợp da bạn" / en "Browse products that suit your skin".
- `FirstVisitGuide`'s Home branch returns `buildHomeTourSteps({ hasProfile, hasAnalysis, hasRoutine })`.

- [ ] **Step 4: Move the minimized pill clear of content**

On phones, dock it bottom-right above the bottom bar (`bottom-[calc(6rem+env(safe-area-inset-bottom,0px))] right-4`). Shorten the label to `Hướng dẫn ${n}/${total}` / `Guide ${n}/${total}`. Use `text-chip`, keep `min-h-11`. Desktop placement stays as is.

- [ ] **Step 5: Run the tests**

Run: `npx vitest run tests/ui/home-tour-steps.test.ts`
Expected: PASS

- [ ] **Step 6: Browser check**

After Task 6 lands, re-run this check:
- With a profile, the tour's step 1 on Home highlights the scanner.
- When minimized at 390×844, the pill doesn't cover the checklist's action button or the scanner's button at the initial scroll position.

- [ ] **Step 7: Commit**

```bash
git add src/components/shared/tour-steps.ts src/components/shared/first-visit-guide.tsx tests/ui/home-tour-steps.test.ts
git commit -m "feat(guide): home tour leads with Scan after the survey"
```

---

### Task 5: Scan page opens on a method or the sample from the URL

**Files:**
- Create: `src/lib/scan/scan-entry.ts`, `src/components/scan/scan-entry-reader.tsx`
- Modify: `src/app/(app)/scan/page.tsx` (`type ScanTab` line 62, `activeTab` state ~114, `openPresetGate` ~197)
- Test: `tests/scan/scan-entry.test.ts`

**Interfaces:**
- Produces:
  - `export type ScanMethod = "photo" | "search" | "paste"`
  - `export interface ScanEntry { method: ScanMethod; openSample: boolean }`
  - `export function parseScanEntry(params: Pick<URLSearchParams, "get">): ScanEntry`
  - `export function scanEntryHref(entry: { method?: ScanMethod; sample?: boolean }): string`
  - `export function ScanEntryReader({ onEntry }: { onEntry: (entry: ScanEntry) => void }): null`

- [ ] **Step 1: Write the failing test**

`parseScanEntry(new URLSearchParams(q))`:

| `q` | Expected |
|---|---|
| `"method=search"` | `{ method: "search", openSample: false }` |
| `"method=paste&sample=1"` | `{ method: "paste", openSample: true }` |
| `""` | `{ method: "photo", openSample: false }` |
| `"method=camera&sample=yes"` | `{ method: "photo", openSample: false }` |

`scanEntryHref`:

| Input | Expected |
|---|---|
| `{ method: "photo" }` | `"/scan?method=photo"` |
| `{ sample: true }` | `"/scan?sample=1"` |
| `{}` | `"/scan"` |

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/scan/scan-entry.test.ts`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `scan-entry.ts`**

Then implement `ScanEntryReader`: `useSearchParams()`, plus an effect that calls `onEntry(parseScanEntry(params))` whenever `params.toString()` changes.

- [ ] **Step 4: Wire it into the Scan page**

- Replace `ScanTab` with `ScanMethod`.
- Render `<Suspense fallback={null}><ScanEntryReader onEntry={applyScanEntry} /></Suspense>`, following the useSearchParams doc in Global Constraints.
- `applyScanEntry` sets the active tab. When `openSample` is true, it calls `openPresetGate(SAMPLE_OCR_PRESETS[0])` once per navigation.

- [ ] **Step 5: Run the tests and the build**

Run: `npx vitest run tests/scan && npm run build`
Expected: tests PASS; the build succeeds and `/scan` is still listed as `○ (Static)`.

- [ ] **Step 6: Browser check**

- `/scan?method=paste` opens the paste tab.
- `/scan?sample=1` opens the confirmation step with the serum sample.
- `/scan?method=camera` opens the photo tab.

- [ ] **Step 7: Commit**

```bash
git add src/lib/scan src/components/scan "src/app/(app)/scan/page.tsx" tests/scan
git commit -m "feat(scan): open a scan method or the sample from the URL"
```

---

### Task 6: Home scanner and phone order

**Files:**
- Create: `src/components/home/home-scanner.tsx`
- Modify: `src/app/(app)/page.tsx` (hero section, right-column arch block, CTA row)
- Modify: `src/lib/i18n/types.ts`, `vi.ts`, `en.ts` (`dashboard.scanner`)
- Test: `tests/ui/home-scanner.test.tsx`

**Interfaces:**
- Consumes: `scanEntryHref` (Task 5).
- Produces:
  - `HomeScanner({ showSampleLink, statusBadge }: { showSampleLink: boolean; statusBadge?: ReactNode })`
  - `data-tour="home-scanner"` on the arch link
  - keys `dashboard.scanner.{cta, imageAlt, samplePrompt, methods.{photo,search,paste}}`

Copy:

| Key | vi | en |
|---|---|---|
| `cta` | "Chạm để quét sản phẩm" | "Tap to scan a product" |
| `methods.photo` | "Chụp ảnh" | "Photo" |
| `methods.search` | "Mã vạch" | "Barcode" |
| `methods.paste` | "Dán thành phần" | "Paste ingredients" |
| `samplePrompt` | "Chưa có sản phẩm? Thử sản phẩm mẫu →" | "No product in hand? Try a sample →" |
| `imageAlt` | moved from the inline alt texts | moved from the inline alt texts |

- [ ] **Step 1: Write the failing test**

- `renderToStaticMarkup(<HomeScanner showSampleLink />)` contains `data-tour="home-scanner"`, `href="/scan"`, `vi.dashboard.scanner.cta`, `href="/scan?method=photo"`, `href="/scan?method=search"`, `href="/scan?method=paste"` and `href="/scan?sample=1"`.
- With `showSampleLink={false}`, the output has no `sample=1`.
- Under `<I18nProvider initialLocale="en">`, the output has no `VIETNAMESE_CHARACTERS` match.
- The arch link contains no nested `<a`, so the chips sit outside it.

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/ui/home-scanner.test.tsx`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `HomeScanner`**

- The arch link contains the existing image, four corner marks (`aria-hidden`), and a primary-styled label showing `cta`. Keep the arch shape. The arch is shorter on phones only.
- Below it: the three chips as links, and the sample link when `showSampleLink` is true.
- `statusBadge` renders at the arch's top edge, clear of the button.
- Use named sizes only.

- [ ] **Step 4: Rebuild the Home hero**

Phone order:
1. headline
2. `HomeScanner`
3. eyebrow and intro paragraph
4. actions
5. quick search
6. checklist
7. personas

Desktop keeps today's two columns, with the scanner in the right column. Order utilities on a single grid are one way to do this.

Actions:
- Guests: "Khảo sát da · 4 chạm", keeping `data-tour="home-primary-cta"`, as the first action.
- With a profile: "Gợi ý hợp da bạn", keeping `data-tour="home-primary-cta"`.
- The hero's "Quét sản phẩm mới" button is `hidden lg:inline-flex`, keeping `data-tour="home-scan-cta"`.

Other wiring:
- `showSampleLink={!loading && analyses.length === 0}`.
- The skin-type pill becomes `statusBadge`.

- [ ] **Step 5: Run the tests**

Run: `npx vitest run tests/ui/home-scanner.test.tsx tests/ui/guide-checklist.test.tsx`
Expected: PASS

- [ ] **Step 6: Measure in the browser at 390×844**

- For both a profiled user and a guest, the scanner label's bounding box bottom is ≤ 770px. If not, shorten the phone arch and measure again.
- The chips land on the right tabs, and the sample link opens the sample.
- At 1440×900 the layout matches today's, with the scanner on the right.
- Check dark mode for the label's contrast over the photo.

- [ ] **Step 7: Commit**

```bash
git add src/components/home "src/app/(app)/page.tsx" src/lib/i18n tests/ui/home-scanner.test.tsx
git commit -m "feat(home): the arch photo becomes the scanner and leads on phones"
```

---

### Task 7: Scan first in navigation (bottom bar and header)

**Files:**
- Modify: `src/components/layout/mobile-bottom-nav.tsx`, `src/components/layout/atelier-header.tsx`
- Modify: `src/lib/i18n/types.ts`, `vi.ts`, `en.ts` (add `nav.scanProduct`: vi "Quét sản phẩm", en "Scan a product"; move the header's inline guide-button labels into `nav.guideOpen` / `nav.guideTitle`)
- Modify: `tests/ui/text-size-roles.test.ts` (remove both files from `PENDING`)
- Test: `tests/ui/navigation-scan.test.tsx`

**Interfaces:**
- Consumes: the named sizes (Task 1).
- Produces: `nav.scanProduct`, `nav.guideOpen`, `nav.guideTitle`.

- [ ] **Step 1: Write the failing test**

Mock `next/navigation` (`usePathname: () => "/"`) and `@/hooks/use-safelytic-data` (`useSafeLyticData: () => ({ profile: null })`). Wrap the render in `ThemeProvider` if `useTheme` needs it.

- `MobileBottomNav`: the scan link contains `size-14`, and every label uses `text-eyebrow`. No `text-[10px]`.
- `AtelierHeader`: contains `vi.nav.scanProduct` inside an element with `hidden lg:inline`, and `vi.nav.scan` inside an element with `lg:hidden`. The scan link uses `bg-primary`. The guide, theme and language buttons and the Ingredients shortcut each contain `size-11`.

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/ui/navigation-scan.test.tsx`
Expected: FAIL on the size and label assertions.

- [ ] **Step 3: Implement**

- Bottom bar: the Scan button is `size-14`, raised (negative top margin) and ringed in the page background colour. All labels use `text-eyebrow`; other tabs keep `min-h-11`.
- Header: the Scan link is a solid primary button (≥ 40px) with its icon, the short label below `lg` and the full label from `lg`. Icon buttons are `size-11`.
- Apply the text-size pass procedure to both files, and remove them from `PENDING`.

- [ ] **Step 4: Run the tests**

Run: `npx vitest run tests/ui/navigation-scan.test.tsx tests/ui/text-size-roles.test.ts`
Expected: PASS

- [ ] **Step 5: Browser check**

- The header doesn't wrap or overflow at 768px, 1024px or 1440px.
- The bottom bar at 390×844 shows a 56px raised Scan button, in light and dark.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/mobile-bottom-nav.tsx src/components/layout/atelier-header.tsx src/lib/i18n tests/ui
git commit -m "feat(nav): Scan becomes the strongest item in the header and bottom bar"
```

---

### Task 8: Scan result in plain words, sources folded

**Files:**
- Create: `src/components/analysis/finding-card.tsx`
- Modify: `src/app/(app)/analysis/[id]/page.tsx`:
  - coverage and confidence block ~329–346
  - routine buttons ~374–390
  - report form ~437–485
  - mode badge ~500
  - findings ~520–600
  - full ingredient list ~606–668
- Modify: `src/components/shared/inci-spectrum-bar.tsx`, `src/components/shared/coverage-radial-gauge.tsx`, `src/components/shared/skin-reaction-logger.tsx` (labels only)
- Modify: `src/lib/i18n/types.ts`, `vi.ts`, `en.ts` (`analysis`, `spectrum`)
- Test: `tests/ui/analysis-plain-words.test.tsx`; update `tests/ui/scan-plain-words.test.tsx` and `tests/ui/scan-english-copy.test.tsx` if spectrum wording they assert changes.

**Interfaces:**
- Consumes: `AnalysisFinding`, `EvidenceCitationSchema` types from `src/types/domain.ts`.
- Produces: `FindingCard({ finding, ingredientSlug }: { finding: AnalysisFinding; ingredientSlug?: string })`, and these new `analysis` keys:

| Key | vi | en |
|---|---|---|
| `positionLabel` | "{name} · vị trí #{position}" | "{name} · position #{position}" |
| `sourcesSummary` | "Nguồn: {count} tài liệu khoa học" | "Sources: {count} scientific references" |
| `confidenceLevels.{high,medium,low}` | "Cao" / "Trung bình" / "Thấp" | "High" / "Medium" / "Low" |
| `coverageSublabel` | "Nhận diện {resolved}/{total} thành phần" | "{resolved} of {total} ingredients recognized" |
| `lookupDetails` | "Tra cứu chi tiết" | "Look up details" |
| `notInLibrary` | "(chưa có trong thư viện)" | "(not in our library yet)" |
| `fullListTitle` | "Toàn bộ thành phần đã phân tích ({count})" | "All analyzed ingredients ({count})" |
| `addToMorning` / `addToEvening` | "+ Routine sáng" / "+ Routine tối" | "+ Morning routine" / "+ Evening routine" |
| `findingsDescription` | moved from the page | translated |
| `report.*` | every string in the report-issue form | translated |

Changed values:
- `confidenceLabel` → "Độ tin cậy" / "Confidence".
- `confidenceDisclaimer` → "Mức độ đầy đủ dữ liệu, không phải điểm an toàn" / "How complete our data is, not a safety score".
- `positionBands`: "Nhóm nồng độ cao (top 5)" / "High concentration (top 5)"; "Nhóm giữa bảng" / "Middle of the list"; "Nhóm nồng độ thấp (dưới 1%)" / "Low concentration (under 1%)".
- `modeFallback` / `modeGemini`: plain wording.
- `spectrum.title` → "Thứ tự thành phần trên bao bì" / "Ingredients in label order".
- `spectrum.top` → "5 thành phần đầu (nhiều nhất)" / "First 5 (largest amounts)".
- In the report form, "INCI" becomes "bảng thành phần" / "ingredient list", and "Admin Curation Queue" becomes "đội ngũ SafeLytic" / "the SafeLytic team".

- [ ] **Step 1: Write the failing test**

Fixture: an `AnalysisFinding` with `rawName: "Niacinamide"`, `position: 3`, `positionBand: "top_5"`, ASCII `title` and `explanation`, and two citations.

Vietnamese render:
- contains `"Niacinamide · vị trí #3"`, `"<details"` and `"Nguồn: 2 tài liệu khoa học"`;
- does not contain `"POS #"` or `"EVIDENCE"`.

English render (`I18nProvider initialLocale="en"`):
- no `VIETNAMESE_CHARACTERS` match.

Source scan of `src/app/(app)/analysis/[id]/page.tsx` and `finding-card.tsx`:
- no `POS #`, `EVIDENCE`, `Knowledge Base`, `KB)` or `.toUpperCase()` on confidence;
- no hard-coded Vietnamese lines, using the same line filter as `tests/ui/scan-english-copy.test.tsx` and ignoring comments.

Dictionary:
- `vi.spectrum.title` does not match `/Phổ phân bố/`;
- `findVietnameseStrings(en.analysis)` equals `[]`.

- [ ] **Step 2: Run it to verify it fails**

Run: `npx vitest run tests/ui/analysis-plain-words.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `FindingCard`**

- The position label uses `positionLabel`, in regular font, with the severity colours kept.
- The band badge is not monospace.
- `ingredientSlug` produces a `lookupDetails` link.
- Citations go in `<details><summary>{sourcesSummary}</summary>…</details>`. The expanded list keeps today's `source: reference` text in monospace.
- Use named sizes: title `text-label`, explanation `text-reading`, chips `text-chip`.

- [ ] **Step 4: Rewrite the page labels**

- Use `FindingCard`.
- The confidence line reads `{confidenceLabel}: {confidenceLevels[confidence]}`.
- The gauge sublabel uses `coverageSublabel`.
- The "(EU CosIng #…)" chip text is no longer monospace.
- The not-in-library chip uses `notInLibrary`.
- Every other inline string listed above moves to its key.

- [ ] **Step 5: Run the tests**

Run: `npx vitest run tests/ui`
Expected: PASS, including the updated scan tests.

- [ ] **Step 6: Browser check**

From `/scan?sample=1`, analyze to reach a result page.
- The sources expand and collapse with mouse and keyboard.
- No technical tags remain.
- With English selected, the labels are English.

- [ ] **Step 7: Commit**

```bash
git add src/components/analysis "src/app/(app)/analysis/[id]/page.tsx" src/components/shared src/lib/i18n tests/ui
git commit -m "feat(analysis): result page in plain words with sources folded"
```

---

### Tasks 9–16: Text-size pass, one screen per commit

Each task applies the **text-size pass procedure** to its files, removes them from `PENDING`, and then checks in this order:

1. `npx vitest run tests/ui/text-size-roles.test.ts` passes.
2. `npm run typecheck && npm run lint` pass.
3. The browser check at 390×844 and 1440×900 shows no overflow, overlaps or clipping.
4. Commit with `style(<screen>): named text sizes`.

| Task | Screen | Files | Notes |
|---|---|---|---|
| 9 | Shell & primitives | `src/components/ui/{alert,card,dialog,input,label,select,tabs,textarea}.tsx`, `src/components/layout/app-shell.tsx`, `src/components/shared/error-summary.tsx`, `src/app/(app)/error.tsx`, `src/app/not-found.tsx`, `src/app/offline/page.tsx` | Footer links get ≥ 44px tap height. `CardTitle` uses `text-title`. |
| 10 | Home | `src/app/(app)/page.tsx`, `src/components/guide/getting-started-checklist.tsx`, `src/components/shared/skin-ingredient-guide-panel.tsx` | Re-run the Task 6 fold measurement (≤ 770px) after the pass. |
| 11 | Scan | `src/app/(app)/scan/page.tsx`, `src/components/shared/scanner-viewfinder.tsx`, `src/components/shared/inci-spectrum-bar.tsx`, `src/components/guide/{sample-scan-card,scan-how-it-works}.tsx` | Includes the confirmation step. The capture-guide `text-[11px]` becomes `text-subtitle`. |
| 12 | Survey | `src/app/(app)/onboarding/page.tsx` | Fix the "KHẢO SÁT DA · 4 CHẠM" eyebrow tracking. Quiz cards keep ≥ 44px. |
| 13 | Analysis | `src/app/(app)/analysis/[id]/page.tsx`, `src/components/shared/{coverage-radial-gauge,skin-reaction-logger,verdict-badge}.tsx` | The reaction logger's `text-[11px]` becomes `text-chip`. |
| 14 | Discover & Compare | `src/app/(app)/discover/page.tsx`, then `src/app/(app)/compare/page.tsx` | Two commits, one per page. |
| 15 | Ingredients | `src/app/(app)/ingredients/page.tsx`, then `src/app/(app)/ingredients/[slug]/page.tsx` | Two commits. |
| 16 | Routine, Profile, Tour | `src/app/(app)/routine/page.tsx`, then `src/app/(app)/profile/page.tsx`, then `src/components/shared/first-visit-guide.tsx` | Three commits. Tour cards: body `text-reading`, badge `text-chip`. |

After Task 16, `PENDING` is empty. Delete the `PENDING` constant and the "every pending file still needs its pass" case, run `npx vitest run tests/ui/text-size-roles.test.ts`, and commit as part of Task 16's last commit.

---

### Task 17: Whole-flow verification

**Files:** none (fixes found here go into the screen's own commit style).

- [ ] **Step 1: Run the CI checks**

Run: `npm run typecheck && npm run lint && npx vitest run && npm run build`
Expected: all pass; the build lists the same routes as before.

- [ ] **Step 2: Walk through the first visit at 390×844 and 1440×900 (fresh browser profile)**

redirect → welcome cards → survey → Home → tour step 1 highlights the scanner.
- No two overlays at once.
- The scanner's button sits above the bottom bar.
- The checklist shows "Quét" as the next step.

- [ ] **Step 3: Guest path**

- From the welcome cards, the guest link goes to Home.
- The guest tour starts with the survey step, targeting the survey button under the scanner.

- [ ] **Step 4: Scan journey**

chip → tab; sample → confirmation → result page.
- The sources toggle works.
- English shows no Vietnamese labels.

- [ ] **Step 5: Every screen in light and dark**

- No text under 13px except eyebrows and bottom-bar labels.
- No horizontal scroll.
- The header fits at 768px.

- [ ] **Step 6: Data wipe**

Profile → delete all data → the next visit shows the welcome cards again.
