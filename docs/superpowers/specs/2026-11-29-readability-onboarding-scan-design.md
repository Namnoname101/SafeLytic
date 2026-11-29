# Readability, Merged Onboarding and Scan Prominence

Status: draft for approval · 2026-11-29

## Why

The product owner wants SafeLytic to be easier to read, easier to start with,
and to put Scan (its most valuable feature) in front of people. Review of the
running app (phone 390×844 and desktop 1440×900) and the code found:

1. **Text is too small.** About 200 uses of `text-xs` (12px) against 11 of
   `text-base`, plus 28 sizes under 12px (`text-[10px]`, `text-[11px]`), which
   `design-system/safelytic/MASTER.md` forbids. Vietnamese diacritics get
   cramped at these sizes.
2. **Onboarding was partly overwritten.** The owner's first-run work
   (`docs/superpowers/specs/2026-11-28-first-run-guide-design.md`) was rebased
   onto a teammate's redesign that added its own onboarding: a mandatory skin
   survey redirect (`src/components/layout/app-shell.tsx`), a spotlight tour
   (`src/components/shared/first-visit-guide.tsx`) and a `?` button in
   `src/components/layout/atelier-header.tsx`. The owner's getting-started
   checklist and Scan-page guidance survived. The welcome cards and their help
   button were removed after the rebase by commit `29ddc08` (they are intact in
   `29ddc08^` and on branch `backup/main-before-rebase`).
3. **Scan is easy to miss.**
   - Desktop: not in the main nav, only a small tinted pill at the far right of
     the header.
   - Phone: the bottom-bar Scan button is 40px with 10px labels (MASTER.md asks
     for ≥ 56px).
   - Home: on phones a decorative arch photo takes a full screen between the
     greeting and the content.
   - After the survey, the tour's first step points at Discover, not Scan.
4. **The scan result is the most technical screen**, though it is where a scan
   pays off: monospace tags like `POS #03 • Niacinamide`,
   `EVIDENCE: CIR: Int J Toxicol 2005;24 Suppl 5:1–31`,
   `ĐỘ TIN CẬY DỮ LIỆU: HIGH`, "Knowledge Base".

Audience: Gen Z in Vietnam, mobile-first, Vietnamese by default with an
English toggle.

## Goals

- Every screen is comfortable to read on a phone: reading text 16px, nothing
  under 13px except bottom-bar labels and eyebrow lines (12px).
- One onboarding flow: the owner's welcome explains *why* before the survey,
  the teammate's tour explains *where things are* after it, and Scan is the
  first thing the tour points at after the survey.
- Scan is the strongest item on Home and in navigation on phone and desktop.
- A newcomer can read the scan result without technical vocabulary, while the
  scientific sources stay one tap away.
- Text sizes are defined once and reused, so future screens stay consistent.

## Non-goals

- New layouts for Discover, Routine, Profile, Compare or Ingredients. They get
  the text-size pass and small fixes only.
- Changing the survey questions or the survey redirect rules.
- Rewriting ingredient explanations or finding titles produced by the rules
  engine and ingredient data (`src/lib/rules/`, `src/lib/data/`). Only the
  result page's own labels change.
- The admin curation page (`src/app/(app)/admin/`).
- Unifying the two icon libraries (Phosphor in the redesign, lucide in older
  components).
- Analytics or tracking of guide usage.

## Anti-goals (a failure even if it "works")

- **Stacked overlays.** The welcome, the tour and any dialog must never be on
  screen at the same time.
- **Scan still buried.** On a 390×844 phone, the Home scanner's "tap to scan"
  button must be visible without scrolling, even with the larger text.
- **Breaking a teammate's feature.** The survey redirect, guest mode and the
  tour's steps on other pages keep working. Existing `data-tour` attributes
  stay or are updated together with the tour steps that target them.
- **Jargon on the result page's labels**, or losing the citations entirely.
- **A visual redesign.** Colors, fonts, shapes and the overall Atelier look
  stay as they are.

## Constraints

- Next.js 16.4.6 has breaking changes. Read the relevant guide in
  `node_modules/next/dist/docs/` before writing code (`AGENTS.md`), in
  particular before using `useSearchParams` on a statically rendered page.
- Tailwind CSS v4: theme tokens live in the `@theme inline` block at the top
  of `src/app/globals.css`.
- No new dependencies.
- All user data stays client-side. New flags go in `localStorage` through the
  existing guide-flag helpers (`src/lib/guide/guide-storage.ts`,
  `src/components/guide/use-guide-flag.ts`), every access in try/catch.
- Strings live in the typed dictionary (`src/lib/i18n/types.ts`, values in
  `vi.ts` and `en.ts`). Many redesigned screens use inline
  `isEn ? "…" : "…"` instead. Any string this work adds or rewrites goes into
  the dictionary. Untouched inline strings may stay.
- Teammates are actively editing the same pages, and local `main` is 8
  commits ahead of `origin/main` and not yet pushed (the pushing account lacks
  write access). Keep changes reviewable: one commit per screen for the
  text-size pass.
- `npm run typecheck`, `npm run lint`, `npx vitest run` and `npm run build`
  must pass (the same checks as CI, `.github/workflows/ci.yml`).

## Approaches

### Onboarding (owner picked: merged flow)

1. **One merged flow (chosen).** Keep the teammate's survey redirect and tour.
   The owner's welcome cards become the first screen of the survey page, and
   the tour's first step after the survey becomes Scan. One system, no
   stacked popups, nothing thrown away.
2. Welcome dialog first, then survey, then tour (rejected): three onboarding
   layers in a row on a first visit.
3. Welcome and help button replace the tour (rejected): deletes a working
   teammate feature that also covers Discover, Routine and Profile.

### Scan on Home (owner picked: B)

- A. Bigger full-width Scan button; the arch photo stays below (rejected:
  the photo still pushes Home down a screen on phones).
- **B. The arch photo becomes the scanner (chosen).**
- C. A "3 ways to scan" panel under the greeting (rejected: adds a new
  section to Home).

### Text size (owner picked: Large)

- A. Comfortable: reading 14px (rejected).
- **B. Large: reading 16px (chosen).**

### Phone Home layout (owner picked: 1)

1. **Only the headline above the scanner on phones; top line and intro
   paragraph move below; arch slightly shorter on phones (chosen).**
2. Keep the hero text above and make the arch a short wide banner (rejected:
   the scanner loses the arch look).
3. Keep everything and move the button to the middle of the photo (rejected:
   the bottom of the arch sits behind the bottom bar).

### Result page (owner picked: plain words)

- **Plain-word labels with citations folded behind a "Sources" toggle
  (chosen).**
- Text size only, same wording (rejected: the payoff stays hard to read).

### How the text sizes are rolled out (owner picked: 2)

1. Remap Tailwind's `text-xs`/`text-sm`/… scale in one file (rejected): cannot
   produce option B, because the same `text-xs` is used both for paragraphs
   (→ 16px) and chips (→ 13px), and it silently changes what standard class
   names mean for teammates.
2. **Named text sizes plus a pass over each screen (chosen).** Six named sizes
   in the theme, then each screen's ad-hoc sizes are replaced with them.
   Exact, consistent, and gives the team a shared vocabulary. Large diff,
   managed with one commit per screen.
3. Per-screen bumps with plain Tailwind classes (rejected): same size of change
   without a shared vocabulary, so sizes drift again.

## Design

### 1. Named text sizes

Add six sizes to `@theme inline` in `src/app/globals.css` (Tailwind v4 turns
`--text-<name>` into a `text-<name>` utility; the `--line-height` companion
sets its default leading):

| Utility | Size | Leading | Use |
|---|---|---|---|
| `text-reading` | 16px (1rem) | 1.6 | paragraphs, descriptions, instructions, form help |
| `text-label` | 17px (1.0625rem) | 1.4 | ingredient/product names, list item titles, form labels |
| `text-title` | 19px (1.1875rem) | 1.3 | card and section titles |
| `text-subtitle` | 15px (0.9375rem) | 1.5 | subtitles under titles, secondary lines, metadata |
| `text-chip` | 13px (0.8125rem) | 1.3 | badges, chips, pills, tags, small buttons |
| `text-eyebrow` | 12px (0.75rem) | 1.4 | small uppercase lines above headings; bottom-bar labels |

- Page headings (`h1`, already 30–36px) keep their current sizes.
- Buttons: default and large buttons use `text-reading`; the `sm` size of
  `src/components/ui/button.tsx` moves from `text-xs` to `text-chip`.
  `src/components/ui/badge.tsx` moves from `text-xs` to `text-chip`.
  *(My call.)*
- After the pass, `text-[9px]`, `text-[10px]` and `text-[11px]` appear nowhere
  in `src/`, and `text-xs` appears only where 12px is intended (eyebrow and
  bottom-bar roles should use `text-eyebrow` instead).
- Eyebrow lines: uppercase with wide tracking wraps to two lines in Vietnamese
  on phones (for example "CHÀO BẠN MỚI ĐẾN VỚI SAFELYTIC · BƯỚC ĐẦU TIÊN").
  Reduce tracking from `0.18em` to about `0.08em`, and shorten any eyebrow
  that still wraps at 390px. *(My call.)*
- Chips that no longer fit beside a name drop onto their own line under it
  (as in the approved mockup) instead of squeezing the name.

**The pass covers:** Home, Scan (including the confirmation step), Survey
(`/onboarding`), Discover, Routine, Profile, Compare, Ingredients list and
detail, Analysis result, error / not-found / offline pages, the header,
footer, bottom bar, the tour cards (`first-visit-guide.tsx`) and the shared
components they use (`src/components/shared/*`, `src/components/guide/*`,
`src/components/ui/*`). Admin is excluded.

### 2. Merged onboarding

**a. Welcome cards open the survey.** Restore `welcome-slides.tsx`, its test
and the `guide.welcome.*` copy as they were just before the cleanup commit
`29ddc08` (e.g. `git show 29ddc08^:src/components/guide/welcome-slides.tsx`),
and show the three cards *inline* as the first screen of
`src/app/(app)/onboarding/page.tsx`, not as a dialog.

- Shown when: no profile, and the `safelytic_guide_welcome_seen` flag is not
  set. Restore `WELCOME_SEEN_KEY` in `guide-storage.ts` (and its removal in
  `clearGuideFlags`, so "delete all data" makes the user new again).
- Replaces the teammate's small intro banner ("Chào bạn mới đến với SafeLytic
  · Bước đầu tiên…"), which says the same thing.
- Card 3's primary button "Bắt đầu khảo sát" / "Start the survey" sets the flag
  and shows question 1. "Bỏ qua" / "Skip" on any card does the same.
- The guest-mode link ("Để sau, xem thử giao diện ở chế độ khách →") is
  visible under the cards, so skipping the survey stays possible.
- The progress bar and "01 / 04" counter are hidden while the cards show.
- Update card 2's copy to match the survey as it is now: 4 taps, about 20
  seconds (it currently says "60 giây"). *(My call.)*
- The cards are restyled with the named text sizes and the Atelier surfaces;
  they no longer use `DialogTitle`/`DialogDescription`.
- `GuideProvider`, `WelcomeDialog` and `GuideHelpButton` are **not** restored.

**b. Tour leads with Scan after the survey.** In `first-visit-guide.tsx`, the
Home steps for someone *with* a profile start with Scan, targeting the new
Home scanner (section 3a). Proposed order: Scan → "Gợi ý hợp da bạn"
(Discover) → search → navigation → `?` help. The step for someone *without* a
profile (guest mode) keeps "take the survey" first, then Scan. *(Order is my
call.)* The step that said "your profile is ready" is dropped, since the user
has just finished it.

**c. The tour's minimized pill must not cover content.** Today "Xem tiếp hướng
dẫn (1/5)" sits on top of the getting-started checklist on phones. Move it so
it never overlaps the checklist or the bottom bar at 390px. Placement is the
builder's call.

**d. The `?` button keeps opening the tour** for the current page (teammate
behaviour). The welcome cards are first-run only.

**e. The getting-started checklist** stays as is (it already points its Scan
step at `/scan`), with the text-size pass applied.

### 3. Scan prominence

**a. Home: the arch photo becomes the scanner** (`src/app/(app)/page.tsx`,
the right column "Art-Directed Botanical Studio" block).

```
┌──────────────────────────────┐
│   ╭──────────────────────╮   │
│   │ ┌─┐            ┌─┐   │   │  arch photo, unchanged image
│   │      [bottle]        │   │  + viewfinder corner marks
│   │ └─┘            └─┘   │   │
│   │ [Chạm để quét sản phẩm]  │  primary button → /scan
│   ╰──────────────────────╯   │
│  (Chụp ảnh)(Mã vạch)(Dán thành phần)   chips → /scan on that tab
│  Chưa có sản phẩm? Thử sản phẩm mẫu →  only when 0 analyses
└──────────────────────────────┘
```

- The whole arch is one link to `/scan`, with a visible button label
  "Chạm để quét sản phẩm" / "Tap to scan a product" and a `data-tour`
  attribute for the tour's Scan step.
- Chips open `/scan` with that method preselected: photo, search
  (name & barcode) and paste. *(My call.)* The Scan page reads the method from
  the URL (e.g. `?method=photo|search|paste`); unknown values fall back to
  photo.
- "Thử sản phẩm mẫu" / "Try a sample product" appears only when the user has
  no analyses (same rule as the Scan page's sample card) and opens `/scan`
  with the sample's confirmation step already open (the existing
  `openPresetGate(SAMPLE_OCR_PRESETS[0])` behaviour, triggered by a URL flag
  such as `?sample=1`). *(My call.)*
- The skin-type pill currently on the photo moves out of the way of the
  button (or is dropped if it collides). *(My call.)*
- **Phone order (owner decided):** headline (greeting) → scanner → method
  chips and sample link → the hero's small top line and intro paragraph →
  actions → quick search → checklist → rest of Home.
  - Only the headline stays above the scanner on phones; the teammate's top
    line and intro paragraph move below it.
  - The arch is a little shorter on phones only, so its button sits above the
    floating bottom bar at 390×844 (anti-goal). Measure in a real browser; the
    review estimated the full-height arch would end near 830px while the bar
    covers everything below about 770px.
  - Actions: for guests, "Khảo sát da · 4 chạm" is the first action, directly
    under the scanner block (the guest tour's survey step targets it). For
    users with a profile, "Gợi ý hợp da bạn". The hero's "Quét sản phẩm mới"
    button is redundant on phones and is removed there. *(My call.)*
- **Desktop:** unchanged order; the hero copy stays above its buttons on the
  left.
- **Desktop:** the scanner stays in the right column where the photo is; the
  hero's buttons stay on the left.
- Works for guests (no profile) too: the scanner shows in the same place.

**b. Bottom bar** (`src/components/layout/mobile-bottom-nav.tsx`): the Scan
button grows to 56px and is raised above the bar, with a ring in the page
background colour so it reads as lifted. Labels go from 10px to 12px
(`text-eyebrow`). Other tabs keep their ≥ 44px tap areas.

**c. Desktop header** (`atelier-header.tsx`): the tinted Scan pill becomes a
solid primary button labelled "Quét sản phẩm" / "Scan a product" with its
icon, at least 40px high. Header icon buttons (`?`, theme, language,
Ingredients shortcut) grow from 36px to 44px. The header must still fit at
768px (the `md` breakpoint) without wrapping or overflowing; the skin-profile
pill already hides below `lg`. Between `md` and `lg` the Scan button shows the
short label "Quét" / "Scan" with its icon, and the full label from `lg` up.
*(My call: the full label, 44px buttons and the nav don't fit together at
768px. Check the current header at 768px too, since it may already be tight.)*

### 4. Scan result in plain words

Applies to `src/app/(app)/analysis/[id]/page.tsx`,
`src/components/shared/inci-spectrum-bar.tsx`,
`src/components/shared/coverage-radial-gauge.tsx` and
`src/components/shared/skin-reaction-logger.tsx`. Labels only; finding titles
and explanations from the rules engine are unchanged.

| Today | New (vi / en, drafts) |
|---|---|
| `POS #03 • Niacinamide` (monospace) | "Niacinamide · vị trí #3" / "Niacinamide · position #3" |
| "Nhóm đầu bảng (Top 5 — nồng độ cao)" (monospace) | "Nhóm nồng độ cao (top 5)" / "High concentration (top 5)" |
| "Nhóm giữa bảng thành phần" | "Nhóm giữa bảng" / "Middle of the list" |
| "Nhóm cuối bảng (< 1% ước tính)" | "Nhóm nồng độ thấp (dưới 1%)" / "Low concentration (under 1%)" |
| `EVIDENCE:` + citation chips | collapsed "Nguồn: N tài liệu khoa học ▾" / "Sources: N scientific references ▾"; expanding shows the citations as they are today |
| `ĐỘ TIN CẬY DỮ LIỆU: HIGH` (monospace, raw value) | "Độ tin cậy: Cao / Trung bình / Thấp" / "Confidence: High / Medium / Low" |
| "Đối chiếu 13/13 chất trong Knowledge Base" (hard-coded) | "Nhận diện 13/13 thành phần" / "13 of 13 ingredients recognized" |
| "Tra cứu chi tiết" (hard-coded) | dictionary key, same meaning |
| Spectrum bar heading and "Top 1–5 (5 chất nền/chính)" | plain wording, e.g. "Thứ tự thành phần trên bao bì" / "Ingredients in label order"; "5 thành phần đầu (nhiều nhất)" / "First 5 (largest amounts)" |
| Explanation-mode badge "Mẫu giải thích xác định (Quy tắc)" (monospace) | plain wording or removed *(builder's call)* |
| "(Chưa có trong KB)" in the full ingredient list | "(chưa có trong thư viện)" / "(not in our library yet)" |
| Monospace "(EU CosIng #…)" chips in the full ingredient list | same reference, regular font |
| `analysis.confidenceDisclaimer` ("Độ đầy đủ dữ liệu KB — không phải điểm an toàn") | "Mức độ đầy đủ dữ liệu, không phải điểm an toàn" / "How complete our data is, not a safety score" |
| Report-issue form mentioning "INCI" and "Admin Curation Queue" | "bảng thành phần" / "ingredient list"; "đội ngũ SafeLytic" / "the SafeLytic team" |

- **The table is not exhaustive.** Every label on the result page is in plain
  words, and every label on it moves into the dictionary in both languages,
  including Vietnamese-only strings that aren't jargon ("+ Routine Sáng/Tối",
  "Toàn bộ bảng thành phần đã phân tích", the findings description, the
  report-issue form). With English selected, the result page shows no
  Vietnamese apart from product and ingredient data. *(My call: the page is
  being reworked anyway, and it is where a scan pays off.)*
- `InciSpectrumBar` is shared with the Scan confirmation step, so its new
  wording appears there too. Update `tests/ui/scan-plain-words.test.tsx` and
  `tests/ui/scan-english-copy.test.tsx` as needed.
- Monospace is kept only for citation references inside the expanded sources.
- The sources toggle is a real disclosure control (`<details>`/`<summary>` or
  an accessible button with `aria-expanded`), keyboard operable.
- Final wording is the builder's, in the existing friendly second-person tone.

### 5. Small polish fixes

- Touch targets ≥ 44px on every interactive control touched by the pass.
- Anything that overlaps something else at 390px or 1440px gets fixed on the
  screen where it's found (the tour pill is the known case).

### 6. Design system document

Update `design-system/safelytic/MASTER.md` to describe the app as it is now:
the Sapphire palette from `globals.css`, the local fonts loaded in
`src/app/layout.tsx` (Be Vietnam Pro for body, Plus Jakarta Sans for
display, Cormorant Garamond italic for editorial accents), the icon libraries
in use, and the six named text sizes with their uses. Keep its accessibility
rules, raising the minimum font size to 13px except `text-eyebrow` (12px).
*(My call.)*

### 7. Testing

- **Unit/render (vitest, `renderToStaticMarkup` like existing `tests/ui/*`):**
  - Survey page or welcome component: cards show with no profile and the flag
    unset; question 1 shows when the flag is set; Skip and Start set the flag.
  - Welcome copy renders in both locales with no Vietnamese in English.
  - Home scanner renders the scan link, the three method chips with the right
    URLs, and the sample link only when there are no analyses.
  - Result page labels: no `POS #`, `EVIDENCE`, `Knowledge Base` or raw
    `HIGH`/`MEDIUM`/`LOW` in the output, in either locale.
  - Scan page selects the method from the URL and falls back to photo.
  - A source-scan test (like `tests/ui/scan-english-copy.test.tsx`) that fails
    on `text-[9px]`, `text-[10px]` or `text-[11px]` anywhere in `src/`.
- **In a real browser at 390×844 and 1440×900, light and dark:**
  - First visit: redirect to survey → welcome cards → survey → Home → tour
    step 1 highlights the scanner. No two overlays at once.
  - Guest mode from the welcome screen still works and the tour starts.
  - Home scanner button visible without scrolling on the phone.
  - Chips and sample link land on the right Scan state.
  - Bottom-bar Scan button is 56px; header fits at 768px.
  - Result page: sources expand and collapse; no jargon in labels.
  - Every screen in the pass: no text under 13px except eyebrows and
    bottom-bar labels, no horizontal scroll, no overlaps.
- `npm run typecheck`, `npm run lint`, `npx vitest run`, `npm run build` pass.

## Left to the builder

- Exact wording in both languages, within the tone and meanings above.
- Visual details inside the Atelier look: corner-mark style, button
  placement on the arch, spacing.
- Where the tour's minimized pill goes, as long as it overlaps nothing.
- Component and file breakdown, and the URL parameter names.
- Whether the explanation-mode badge on the result page is reworded or
  removed.
- The order of screens in the text-size pass.
