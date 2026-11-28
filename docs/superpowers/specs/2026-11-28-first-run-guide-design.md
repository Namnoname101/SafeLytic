# First-Run Guide: Welcome, Getting-Started Checklist, Guided Scan

Status: draft for approval · 2026-11-28

## Why

People opening SafeLytic for the first time get stuck in two places (seen by
the product owner):

1. **They don't know what to do first.** The home page shows a survey button,
   a small hard-coded roadmap and three sample profiles, but nothing greets
   them or explains the order. Anyone who arrives on a deep link (for example
   `/scan` or `/discover`) gets no orientation at all.
2. **They don't know how to scan.** The Scan page offers three input methods
   and then a confirmation step, but the only "steps" it shows describe the
   internal pipeline (`EXIF Strip & Blur Gate → Barcode & Vision/OCR → User
   Confirmation → Rule Engine (<200ms)`, in
   `src/components/shared/scanner-viewfinder.tsx:80-98`). The sample labels
   that would let someone try a scan without a product are buried at the
   bottom of the photo tab and labelled in jargon ("FDA OTC", "OCR bị mờ").
   "INCI" is never explained.

Audience: Gen Z users in Vietnam, mobile-first (375px+), Vietnamese by default
with an English toggle.

## Goals

- Within a few seconds of a first visit, a newcomer knows what SafeLytic does
  and the intended order: **survey → scan**.
- A newcomer can finish a full scan end to end without a real product in hand.
- The guide can be reopened at any time.
- Every new or rewritten string exists in both Vietnamese and English.

## Non-goals

- Guidance on the Analysis report, Routine, Ingredients, Discover or Profile
  pages. These are follow-ups if people still get stuck.
- Changing the survey (`/onboarding`) itself.
- Tracking guide usage or completion.
- Translating hard-coded Vietnamese strings outside the Scan flow (the Scan
  page, the viewfinder and the confirmation step) and the elements this work
  adds to Home and the app shell.

## Anti-goals (a failure even if it "works")

- **Trapping the user.** The welcome must always be skippable and closable
  (Skip, X, Esc, backdrop), and it must open automatically only once.
- **Nagging returning users.** Anyone who already has a skin profile never
  gets the welcome automatically.
- **Jargon in guidance.** No EXIF, OCR, Rule Engine, FDA OTC, or unexplained
  INCI in anything a newcomer reads as guidance.

## Constraints

- Next.js 16.4.6 has breaking changes. Read the relevant guide in
  `node_modules/next/dist/docs/` before writing code (`AGENTS.md`).
- No new dependencies. Reuse `Dialog` (`src/components/ui/dialog.tsx`),
  `Button`, `Card`, `Badge`, and `src/components/shared/motion-primitives.tsx`.
  Follow `design-system/safelytic/MASTER.md`.
- All user data is client-side. The welcome's "seen" flag goes in
  `localStorage` (the theme and locale already live there), and every access
  is wrapped in try/catch. Checklist progress is **derived** from existing
  IndexedDB data through `useSafeLyticData()`, never stored.
- No hydration mismatch: decide whether to open the welcome only after mount
  and after `useSafeLyticData().loading` is false.
- Strings live in the typed `Dictionary` (`src/lib/i18n/types.ts`), with
  values in `vi.ts` and `en.ts`. The compiler enforces parity between them.
- The mobile header is tight at 375px (logo, INCI pill, theme, language).

## Approaches

1. **Welcome + checklist + guided scan (chosen).** A short welcome on the
   first visit, a help button to reopen it, a self-ticking checklist on Home,
   and the Scan page rewritten around the user's steps with a prominent
   "try a sample" option. It covers both problems, needs no new libraries,
   and skipping the welcome isn't permanent because of the help button.
2. **Spotlight tour (rejected).** The screen dims and real buttons are
   highlighted one at a time. Phone and desktop put those buttons in
   different places (bottom nav vs sidebar), so every step needs two
   versions. It breaks quietly when the UI changes, people tend to skip it
   immediately, and it would likely need a library.
3. **Page fixes only, no welcome (rejected).** Cheapest, but deep-link
   arrivals still never learn what to do first.

The product owner picked approach 1.

## Design

### 1. Welcome dialog

**Opens automatically when all of these are true:**
- the `safelytic_guide_welcome_seen` flag is not set,
- data has loaded and there is **no skin profile**,
- the current path is not `/onboarding` or under `/admin`.

The welcome is mounted once in `AppShell`, so it can appear on any page,
deep links included. Put the open/close decision in a pure function, e.g.
`shouldAutoOpenWelcome({ seen, hasProfile, pathname })`, so it can be tested.

**When the check runs** *(my call)*: on first load once data has loaded,
and again on each route change. A data change alone never triggers it.
- Right after "delete all my data" on `/profile`, nothing pops over the
  success notice. The welcome appears on the next navigation or visit.
- Someone who lands on `/onboarding` and leaves without finishing gets the
  welcome on the page they go to.

**Content:** three cards with Back/Next and position dots. "Skip" is visible
on every card.

```
┌─────────────────────────────────┐
│                          Bỏ qua │
│  [icon]                         │
│  Biết mỹ phẩm nào hợp da bạn    │
│  SafeLytic đọc bảng thành phần  │
│  và đối chiếu với hồ sơ da của  │
│  bạn. Dữ liệu chỉ lưu trên máy. │
│                                 │
│            ● ○ ○                │
│                      [Tiếp →]   │
└─────────────────────────────────┘
```

1. **What SafeLytic does:** reads a product's ingredient list and checks it
   against your skin profile. Private and stored on this device.
2. **Step 1: take the 60-second skin survey.** It tells the app your skin
   type, sensitivity and ingredients to avoid. A sample profile is fine for
   just trying things out.
3. **Step 2: scan a product.** Take a photo, search by name or barcode, or
   paste the ingredient list → check what the app read → see whether it
   suits you.

Last card: primary **"Bắt đầu khảo sát" / "Start the survey"** (goes to
`/onboarding`), secondary **"Để sau" / "Later"** (closes).

When someone who **already has a profile** reopens the guide through the
help button, the primary button becomes **"Quét sản phẩm" / "Scan a
product"** (goes to `/scan`), because they've done step 1 and are most
likely back to learn how to scan. *(My call.)*

**Closing in any way** (Skip, X, Esc, backdrop, either button) sets
`safelytic_guide_welcome_seen = "1"`.

### 2. Help button ("Hướng dẫn" / "Guide")

- An icon button (lucide `CircleHelp`) with an accessible label. It opens the
  welcome at card 1, whatever the flag or profile state.
- **Desktop:** in the sidebar footer row next to theme and language
  (`src/components/layout/desktop-sidebar.tsx`, the "Theme & Language
  Controls" block).
- **Mobile:** in the header (`src/components/layout/app-shell.tsx`). The
  header must not overflow at 375px. If four controls don't fit, the INCI
  pill drops its text and shows only its icon below the `sm` breakpoint
  (it keeps its `aria-label`). *Builder call: verify with real device
  emulation; headless Chrome's minimum window width makes narrow screenshots
  unreliable.*
- The open state lives in a small client context (or equivalent) provided in
  `AppShell`, so the auto-open and both help buttons share one dialog
  instance.

### 3. Getting-started checklist (Home)

Replaces the hard-coded 3-step roadmap in the new-user hero
(`src/app/(app)/page.tsx`, the "Quick 3-step visual roadmap" block).

```
┌ Bắt đầu với SafeLytic ─────── 1/3 ┐
│ ✓ Làm khảo sát da                  │
│ ○ Quét sản phẩm đầu tiên   [Quét →]│   ← the next undone step is the
│ ○ Tạo routine sáng/tối             │     highlighted action
│                               Ẩn   │
└────────────────────────────────────┘
```

| Step | Done when | Links to |
|---|---|---|
| Take the skin survey | a profile exists (sample profiles count) | `/onboarding` |
| Scan your first product | `analyses.length > 0` | `/scan` |
| Build your routine | the routine has ≥ 1 step, morning or evening | `/routine` |

- Shown inside the hero card in **both** branches: for new users in place of
  the roadmap, and for users with a profile below their buttons, until all
  three steps are done. This way a user who finished the survey is still
  pointed at Scan.
- Hidden automatically at 3/3.
- **"Ẩn" / "Hide"** sets `safelytic_guide_checklist_hidden = "1"` and hides
  it for good (anti-nagging). *My call.*
- Derive progress with a pure function, e.g.
  `getGettingStartedProgress({ hasProfile, analysesCount, routineStepCount })`
  returning the steps with done flags, the done count and the next step.

### 4. Scan page guidance (`src/app/(app)/scan/page.tsx`)

**a. User steps replace the pipeline strip.** Remove the
`EXIF Strip … Rule Engine` strip from `scanner-viewfinder.tsx`. Put a 3-step
row in the Scan hero card under the subtitle, above the method tabs, because
the steps apply to all three methods:

```
① Chọn cách nhập   →   ② Kiểm tra thành phần   →   ③ Xem kết quả
```

**b. "Use this when…" per method.** Each method's card starts its
description with when to pick it:
- Photo: you have the product in hand (front, back or barcode).
- Name & barcode: you know the product name, or can type the barcode number.
- Paste: you have the ingredient text, e.g. from a shop page or website.

**c. Explain INCI once.** In step ② and in the Paste tab: "INCI là danh sách
thành phần in ở mặt sau bao bì" / "INCI is the ingredient list printed on
the back of the pack."

**d. Try a sample.** When the user has **zero analyses**, show a prominent
card between the hero and the tabs:

```
┌──────────────────────────────────────────┐
│ Chưa có sản phẩm trong tay?              │
│ Thử quét một sản phẩm mẫu để xem cách   │
│ SafeLytic hoạt động.   [Thử sản phẩm mẫu]│
└──────────────────────────────────────────┘
```

It opens the confirmation step with the existing K-Beauty serum preset (the
first entry of `SAMPLE_OCR_PRESETS`). The existing three presets stay at the
bottom of the photo tab, relabelled in plain words and moved into the
dictionary, for example:
- "Serum dưỡng (Centella + Niacinamide)"
- "Kem trị mụn có nhãn Active / Inactive"
- "Nhãn chụp bị mờ: app tự sửa lỗi chính tả"

**e. Make step ② explicit in the confirmation gate.** Prefix the gate title
or description with the step: "Bước 2/3: Đây là danh sách thành phần app đọc
được. Sửa chỗ sai (nếu có), chọn cách dùng, rồi bấm Phân tích." (English
equivalent in `en.ts`.)

**f. Plain words across the whole Scan flow.** *(My call; it follows from
the no-jargon anti-goal.)* Everything a newcomer reads on the Scan page,
in the viewfinder and in the confirmation step, before the result, is
rewritten in plain words. This covers at least:
- **Viewfinder** (`scanner-viewfinder.tsx`):
  - The EXIF subtitle (`scanner.exifStrippedNote`) and the
    "JPEG / PNG / WEBP • AUTO EXIF STRIP" pill become one plain privacy
    line, for example "Ảnh được xử lý ngay trên máy, không lưu vị trí
    chụp". Keep the privacy message; drop the term "EXIF".
  - The "…EU/ASEAN INCI & FDA OTC" footer line: rewrite it or remove it.
- **Paste card:** its hard-coded description ("Hỗ trợ chuẩn EU/ASEAN INCI,
  nhãn FDA OTC… May Contain (+/-)") is replaced entirely by the "use this
  when…" line and the INCI explanation.
- **Photo status messages:** "OCR cục bộ (Tesseract)" and "Vision AI"
  become wording like "Đang đọc chữ trên ảnh…".
- **Confirmation step:**
  - "(Đã sửa lỗi OCR)" becomes "Đã tự sửa lỗi chính tả".
  - "N CHẤT • KB 87%" becomes something like "N chất · nhận diện 87%".
  - Source badges such as "OCR bao bì cục bộ (Tesseract.js)" become
    "Đọc từ ảnh của bạn", "Từ Open Beauty Facts", and so on.

The builder should sweep for any other newcomer-visible technical terms in
these three places. Admin and analysis-report wording is out of scope.

### 5. Copy and i18n

- Add a `guide` namespace to `Dictionary` for the welcome, help button and
  checklist. Add new scanner keys under `scanner`.
- Every string that 4f rewrites, plus any other string in elements this
  work changes (the sample preset labels, the hard-coded mobile tab labels
  if touched), moves into the dictionary in both languages. The removed Home
  roadmap takes its hard-coded Vietnamese with it.
- The Vietnamese copy above is a draft. Keep it short, friendly and
  second-person ("bạn"), matching the existing tone.

### 6. Storage keys and data wipe

- `safelytic_guide_welcome_seen` and `safelytic_guide_checklist_hidden`
  (value `"1"`).
- The existing "delete all my data" path (`src/lib/storage/indexed-db.ts`,
  which already removes `safelytic_profile_cache`) also removes both guide
  keys, so a wiped user is treated as new again. *My call.*

### 7. Testing

- **Unit (vitest, node env):** `shouldAutoOpenWelcome` and
  `getGettingStartedProgress` across their cases (seen/unseen, with or
  without a profile, excluded paths, 0 to 3 steps done).
- **Render:** the welcome's last card shows "Start the survey" without a
  profile and "Scan a product" with one.
- **Render (`renderToStaticMarkup`, the same pattern as
  `tests/ui/m1-primitives.test.tsx`):** the checklist shows done/undone
  states and the next-step action. The welcome card content renders in both
  locales.
- **In a real browser at phone and desktop widths:** first visit shows the
  welcome; Skip doesn't show it again after reload; the help button reopens
  it; a deep link to `/scan` shows it; `/onboarding` doesn't; deleting all
  data on `/profile` doesn't pop it immediately, but the next navigation
  does; no technical terms remain on the Scan flow; the sample scan
  reaches an analysis result; checklist steps tick as data appears; the
  mobile header doesn't overflow at 375px; dark mode looks right.
- `npm run typecheck`, `npm run lint` and `npm test` pass.

## Left to the builder

- Visual styling and card-to-card animation inside the design system.
- Final wording polish in both languages.
- The component and file breakdown (suggested: `src/components/guide/` for
  the welcome dialog, guide context, checklist, and pure helpers in
  `src/lib/guide/`).
