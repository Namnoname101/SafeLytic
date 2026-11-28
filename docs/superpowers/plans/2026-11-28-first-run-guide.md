# First-Run Guide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Newcomers learn what SafeLytic does and the order (survey → scan)
from a one-time welcome, a reopenable help button and a self-ticking Home
checklist. The Scan flow guides them in plain words and lets them try a
sample product.

**Architecture:** Pure helpers in `src/lib/guide/` handle storage flags,
the auto-open decision and checklist progress. Client components in
`src/components/guide/` cover the welcome, help button, checklist and scan
helpers. A `GuideProvider` in `AppShell` owns one shared welcome dialog.
Checklist progress is derived from `useSafeLyticData()` and never stored.

**Tech Stack:** Next.js 16.4.6 App Router, React 19.3, TypeScript, Tailwind
v4 semantic tokens, lucide-react, motion, vitest (node env,
`renderToStaticMarkup`).

**Spec:** `docs/superpowers/specs/2026-11-28-first-run-guide-design.md`

## Global Constraints

- Before writing code, read `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md` and `04-linking-and-navigating.md`. Next 16 differs from training data (`AGENTS.md`).
- No new dependencies. Reuse `Dialog`/`DialogContent`/`DialogTitle`/`DialogDescription` (`src/components/ui/dialog.tsx`), `Button`/`buttonVariants`, `Card`, `Badge`, `cn`.
- Use semantic color tokens only (`bg-card`, `text-foreground`, `border-border`, `text-primary` …) so dark mode works. Follow `design-system/safelytic/MASTER.md`.
- Every user-facing string goes through `t()`, with keys in `src/lib/i18n/types.ts` and values in both `vi.ts` and `en.ts`. Copy may be polished, but key names are fixed by this plan.
- No jargon in guidance: never use EXIF, OCR, Tesseract, FDA OTC, Rule Engine, Vision AI or "KB" in newcomer-visible text. INCI only together with its explanation.
- Storage keys exactly: `safelytic_guide_welcome_seen`, `safelytic_guide_checklist_hidden`, both with value `"1"`. Every storage access is wrapped in try/catch.
- Lint uses eslint-plugin-react-hooks 7.1 (React Compiler rules). Don't call `setState` synchronously inside `useEffect`, and don't read or write refs during render.
- Touch targets ≥ 44px (`min-h-11 min-w-11`), matching existing controls.
- Work on branch `feat/first-run-guide`, never `main`. End every commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Baseline (2026-11-28): 43 tests pass, and `typecheck` and `lint` are clean. Keep it that way after every task.

## Review Focus

1. **Storage blocked** (private mode, quota, disabled): after closing the welcome, it must not reopen on every navigation in that session. → Task 1 test `remembers a flag for the session when storage throws`.
2. **Deep links to nested routes** (`/ingredients/niacinamide`, `/analysis/abc`) must auto-open for a newcomer, while `/admin/curation` must not. Exclusion is per path segment, so `/administrator` isn't excluded. → Task 1 tests.
3. **Data changes never pop the welcome.** Applying a sample profile on Home, or deleting all data on `/profile`, must not open it until the next route change. → Task 2 browser check, plus the render-time evaluation keyed on `pathname`.
4. **Routine with only evening steps** (or `null` before it loads) counts correctly for checklist step 3. → Task 1 tests on `countRoutineSteps`.
5. **English users see English** in every new string. Copy-pasting Vietnamese into `en.ts` is the likely slip. → Task 2 and Task 5 tests that the relevant `en` values contain no Vietnamese diacritics.

---

### Task 1: Guide core helpers + data-wipe reset

**Files:**
- Create: `src/lib/guide/guide-storage.ts`
- Create: `src/lib/guide/welcome-visibility.ts`
- Create: `src/lib/guide/getting-started.ts`
- Modify: `src/lib/storage/indexed-db.ts:165-190` (`idbClearAllStores`)
- Test: `tests/guide/guide-storage.test.ts`, `tests/guide/welcome-visibility.test.ts`, `tests/guide/getting-started.test.ts`

**Interfaces:**
- Produces (`guide-storage.ts`):
  - `export const WELCOME_SEEN_KEY = "safelytic_guide_welcome_seen"`
  - `export const CHECKLIST_HIDDEN_KEY = "safelytic_guide_checklist_hidden"`
  - `export type GuideFlagKey = typeof WELCOME_SEEN_KEY | typeof CHECKLIST_HIDDEN_KEY`
  - `readGuideFlag(key: GuideFlagKey): boolean`
  - `writeGuideFlag(key: GuideFlagKey): void`
  - `clearGuideFlags(): void`
  - `subscribeGuideFlags(listener: () => void): () => void`
- Produces (`welcome-visibility.ts`): `shouldAutoOpenWelcome(input: { seen: boolean; hasProfile: boolean; pathname: string }): boolean`
- Produces (`getting-started.ts`):
  - `type GettingStartedStepId = "survey" | "scan" | "routine"`
  - `interface GettingStartedStep { id: GettingStartedStepId; href: "/onboarding" | "/scan" | "/routine"; done: boolean }`
  - `interface GettingStartedProgress { steps: GettingStartedStep[]; doneCount: number; total: number; nextStep?: GettingStartedStep; isComplete: boolean }`
  - `getGettingStartedProgress(input: { hasProfile: boolean; analysesCount: number; routineStepCount: number }): GettingStartedProgress`
  - `countRoutineSteps(routine: RoutineState | null): number`

- [ ] **Step 1: Create the branch and commit the spec and plan**

```bash
git switch -c feat/first-run-guide
git add docs/superpowers/specs/2026-11-28-first-run-guide-design.md docs/superpowers/plans/2026-11-28-first-run-guide.md
git commit -m "docs: first-run guide design and plan"
```

- [ ] **Step 2: Write the failing tests**

`tests/guide/guide-storage.test.ts`: use `vi.stubGlobal("localStorage", fake)` with an in-memory fake, call `clearGuideFlags()` in `beforeEach`, and `vi.unstubAllGlobals()` in `afterEach`.
- `reads false before a flag is written`: `readGuideFlag(WELCOME_SEEN_KEY)` → `false`.
- `persists a written flag as "1"`: after `writeGuideFlag(WELCOME_SEEN_KEY)`, `fake.getItem("safelytic_guide_welcome_seen") === "1"` and `readGuideFlag(...) === true`.
- `reads a flag stored by a previous visit`: `fake.setItem(CHECKLIST_HIDDEN_KEY, "1")` → `readGuideFlag(CHECKLIST_HIDDEN_KEY) === true`.
- `remembers a flag for the session when storage throws`: stub a `localStorage` whose `getItem`/`setItem`/`removeItem` throw. `writeGuideFlag(WELCOME_SEEN_KEY)` doesn't throw, and `readGuideFlag(WELCOME_SEEN_KEY) === true`.
- `clears both flags and notifies subscribers`: write both, subscribe a `vi.fn()`, `clearGuideFlags()` → both read `false`, both keys removed from the fake, and the listener was called.

`tests/guide/welcome-visibility.test.ts`. Baseline input is `{ seen: false, hasProfile: false, pathname: "/" }`:
- `opens for a new visitor on home` → `true`
- `opens on deep links`: `/scan`, `/discover`, `/ingredients/niacinamide`, `/analysis/abc` → each `true`
- `stays closed once seen`: `seen: true` → `false`
- `stays closed for users with a profile`: `hasProfile: true` → `false`
- `stays closed on onboarding and admin`: `/onboarding`, `/admin`, `/admin/curation` → each `false`
- `excludes by path segment only`: `/administrator` → `true`

`tests/guide/getting-started.test.ts`:
- `starts with survey as the next step`: all zero/false → `doneCount 0`, `total 3`, `nextStep.id "survey"`, `isComplete false`, step hrefs in order `["/onboarding","/scan","/routine"]`.
- `points to scan after the survey`: `hasProfile: true` → `doneCount 1`, `nextStep.id "scan"`.
- `still points to survey when someone scanned first`: `analysesCount: 2` only → `doneCount 1`, `nextStep.id "survey"`.
- `is complete when all three are done`: `true, 1, 1` → `isComplete true`, `nextStep` is `undefined`.
- `counts no routine steps before the routine loads`: `countRoutineSteps(null) === 0`.
- `counts evening-only routines`: `{ morning: [], evening: [s1, s2] }` → `2` (build minimal `RoutineState` fixtures from `src/types/domain.ts`).

- [ ] **Step 3: Run them to verify they fail**

Run: `npx vitest run tests/guide`
Expected: FAIL, modules not found.

- [ ] **Step 4: Implement the three helpers**

- `guide-storage.ts`:
  - Keep a module-level `Set<GuideFlagKey>` as the session fallback and a module-level listener set.
  - Read through `globalThis.localStorage`, the same style as `indexed-db.ts`.
  - `readGuideFlag` returns `sessionSet.has(key) || storage.getItem(key) === "1"`.
  - `writeGuideFlag` and `clearGuideFlags` update the set, then storage (in try/catch), then notify listeners.
- `welcome-visibility.ts`: excluded prefixes are `["/onboarding", "/admin"]`. A prefix matches when `pathname === prefix || pathname.startsWith(prefix + "/")`.
- `getting-started.ts`: the step order is fixed (survey, scan, routine). `nextStep` is the first undone step.

- [ ] **Step 5: Reset guide flags on data wipe**

In `idbClearAllStores()`, call `clearGuideFlags()` next to the existing `safelytic_profile_cache` removal.

- [ ] **Step 6: Run tests and checks**

Run: `npx vitest run && npm run typecheck && npm run lint`
Expected: all pass. That's 43 baseline tests plus the new ones.

- [ ] **Step 7: Commit**

```bash
git add src/lib/guide src/lib/storage/indexed-db.ts tests/guide
git commit -m "feat(guide): storage flags, welcome visibility and checklist progress helpers"
```

---

### Task 2: Welcome dialog (auto-opens once)

**Files:**
- Create: `src/components/guide/use-guide-flag.ts`
- Create: `src/components/guide/guide-provider.tsx`
- Create: `src/components/guide/welcome-slides.tsx`
- Create: `src/components/guide/welcome-dialog.tsx`
- Modify: `src/lib/i18n/types.ts`, `src/lib/i18n/vi.ts`, `src/lib/i18n/en.ts` (add the `guide` namespace: `helpButtonLabel` and `welcome`)
- Modify: `src/components/layout/app-shell.tsx` (wrap content in `GuideProvider` and render `<WelcomeDialog />` once)
- Test: `tests/ui/guide-welcome.test.tsx`

**Interfaces:**
- Consumes: Task 1 `readGuideFlag`, `writeGuideFlag`, `subscribeGuideFlags`, `WELCOME_SEEN_KEY`, `shouldAutoOpenWelcome`.
- Produces:
  - `useGuideFlag(key: GuideFlagKey): [isSet: boolean, setFlag: () => void]`. It uses `useSyncExternalStore(subscribeGuideFlags, () => readGuideFlag(key), () => true)`. The server snapshot `true` means "treat as set" on the server, so the first paint matches.
  - `GuideProvider({ children }: { children: ReactNode })`
  - `useGuide(): { isWelcomeOpen: boolean; hasProfile: boolean; openWelcome: () => void; closeWelcome: () => void }`. The default context, used outside the provider, has no-op functions and `isWelcomeOpen: false, hasProfile: false`, like `useT`'s default.
  - `WelcomeSlides({ hasProfile, onClose, initialSlide = 0 }: { hasProfile: boolean; onClose: () => void; initialSlide?: number })`
  - `WelcomeDialog()`, with no props.

Dictionary additions, exact keys. Copy can be polished.

```ts
guide: {
  helpButtonLabel: { vi: "Hướng dẫn sử dụng", en: "How to use SafeLytic" },
  welcome: {
    skip: { vi: "Bỏ qua", en: "Skip" },
    later: { vi: "Để sau", en: "Later" },
    startSurvey: { vi: "Bắt đầu khảo sát", en: "Start the survey" },
    scanProduct: { vi: "Quét sản phẩm", en: "Scan a product" },
    slideCounter: { vi: "Thẻ {current}/{total}", en: "Card {current} of {total}" },
    slides: {
      intro: {
        title: { vi: "Biết mỹ phẩm nào hợp da bạn", en: "Find out which skincare suits your skin" },
        body: { vi: "SafeLytic đọc bảng thành phần của sản phẩm và đối chiếu với hồ sơ da của bạn. Dữ liệu chỉ lưu trên máy này.",
                en: "SafeLytic reads a product's ingredient list and checks it against your skin profile. Your data stays on this device." },
      },
      survey: {
        title: { vi: "Bước 1: Làm khảo sát da 60 giây", en: "Step 1: Take the 60-second skin survey" },
        body: { vi: "Cho app biết loại da, độ nhạy cảm và chất bạn cần tránh. Muốn thử nhanh? Chọn một hồ sơ mẫu cũng được.",
                en: "Tell the app your skin type, sensitivity and ingredients to avoid. Just exploring? A sample profile works too." },
      },
      scan: {
        title: { vi: "Bước 2: Quét sản phẩm", en: "Step 2: Scan a product" },
        body: { vi: "Chụp ảnh, tìm theo tên hoặc mã vạch, hay dán danh sách thành phần → kiểm tra lại → xem sản phẩm có hợp da bạn không.",
                en: "Take a photo, search by name or barcode, or paste the ingredient list → check what the app read → see if it suits you." },
      },
    },
  },
},
```
(`{ vi, en }` pairs are shown together for review. In code, `vi.ts` holds the `vi` values and `en.ts` the `en` ones. Back and Next reuse `common.back`/`common.next`, and the close label reuses `common.close`.)

- [ ] **Step 1: Write the failing tests** (`renderToStaticMarkup`; wrap in `<I18nProvider initialLocale="en">` for English cases)
  - `first card introduces SafeLytic with a skip option`: `<WelcomeSlides hasProfile={false} onClose={noop} />` contains `vi.guide.welcome.slides.intro.title` and `vi.guide.welcome.skip`.
  - `last card sends newcomers to the survey`: `initialSlide={2}`, `hasProfile={false}` → contains `href="/onboarding"` and `vi.guide.welcome.startSurvey`, plus `vi.guide.welcome.later`.
  - `last card sends profiled users to scan`: `initialSlide={2}`, `hasProfile` → contains `href="/scan"` and `vi.guide.welcome.scanProduct`, and does **not** contain `href="/onboarding"`.
  - `renders in English`: inside the `en` provider, contains `en.guide.welcome.slides.intro.title`.
  - `English guide copy has no Vietnamese characters`: walk every string in `en.guide` and expect none to match `/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i`.

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run tests/ui/guide-welcome.test.tsx`
Expected: FAIL, module not found / missing keys.

- [ ] **Step 3: Add dictionary keys** (types, vi, en) as listed above.

- [ ] **Step 4: Implement `useGuideFlag`, `WelcomeSlides`, `WelcomeDialog`**
  - `WelcomeSlides`:
    - Holds slide index state.
    - Icon per slide: `ShieldCheck`, `Sparkles`, `ScanLine`.
    - The slide title goes in `DialogTitle` and the body in `DialogDescription`, so the dialog stays labelled.
    - Position dots carry `aria-label` = `slideCounter`.
    - Footer: Skip on the left (not top-right, where `DialogContent`'s X sits); Back when index > 0; Next when not last.
    - On the last card: a primary `Link` (`/onboarding` or `/scan` by `hasProfile`) with `onClick={onClose}`, plus a Later `Button` that calls `onClose`.
    - Slide transitions can use `motion` and are optional.
  - `WelcomeDialog`: `<Dialog open={isWelcomeOpen} onOpenChange={(o) => !o && closeWelcome()}>` holding `<DialogContent closeLabel={t("common.close")}>` and `<WelcomeSlides hasProfile=… onClose={closeWelcome} />`. `DialogContent` unmounts when closed, so reopening starts at card 1.

- [ ] **Step 5: Implement `GuideProvider` with render-time evaluation**

The auto-open check runs on first load and on each route change, never on a data change alone. Evaluate during render with the "adjust state on change" pattern (no effect, no refs):

```tsx
const pathname = usePathname();
const { profile, loading } = useSafeLyticData();
const [welcomeSeen, markWelcomeSeen] = useGuideFlag(WELCOME_SEEN_KEY);
const [evaluatedPath, setEvaluatedPath] = useState<string | undefined>();
const [autoOpen, setAutoOpen] = useState(false);
const [manualOpen, setManualOpen] = useState(false);

if (!loading && evaluatedPath !== pathname) {
  setEvaluatedPath(pathname);
  setAutoOpen(shouldAutoOpenWelcome({ seen: welcomeSeen, hasProfile: Boolean(profile), pathname }));
}
// isWelcomeOpen = autoOpen || manualOpen
// openWelcome  = () => setManualOpen(true)          (ignores path, flag, profile)
// closeWelcome = () => { setAutoOpen(false); setManualOpen(false); markWelcomeSeen(); }
```
`WelcomeDialog` reads `hasProfile` from `useGuide()`, so it doesn't call `useSafeLyticData` a second time.

- [ ] **Step 6: Mount in `AppShell`.** Wrap the shell's returned tree in `<GuideProvider>` and render `<WelcomeDialog />` once inside it.

- [ ] **Step 7: Run tests and checks**

Run: `npx vitest run && npm run typecheck && npm run lint`
Expected: all pass.

- [ ] **Step 8: Browser check** (`npm run dev`, fresh profile/incognito, http://localhost:3000)
  - The welcome opens on `/`. Skip closes it, and it stays closed after a reload.
  - Fresh again: a deep link to `/scan` opens it, `/onboarding` doesn't, and moving from `/onboarding` to `/` opens it.
  - Fresh: close it, click a sample profile on Home → no welcome.
  - With data: `/profile` → delete all data → no welcome pops over the notice. Navigate to `/` → it opens.
  - Esc and the backdrop both close it and set the flag.
  - No hydration warnings in the console.

- [ ] **Step 9: Commit**

```bash
git add src/components/guide src/components/layout/app-shell.tsx src/lib/i18n tests/ui/guide-welcome.test.tsx
git commit -m "feat(guide): one-time welcome dialog with route-based auto-open"
```

---

### Task 3: Help button in sidebar and mobile header

**Files:**
- Create: `src/components/guide/guide-help-button.tsx`
- Modify: `src/components/layout/desktop-sidebar.tsx` ("Theme & Language Controls" row, around line 266)
- Modify: `src/components/layout/app-shell.tsx` (mobile header controls)
- Test: `tests/ui/guide-help-button.test.tsx`

**Interfaces:**
- Consumes: Task 2 `useGuide().openWelcome`, key `guide.helpButtonLabel`.
- Produces: `GuideHelpButton({ className }: { className?: string })`. It's an icon-only `<button type="button">` with lucide `CircleHelp`, `aria-label={t("guide.helpButtonLabel")}`, and `title` set to the same text.

- [ ] **Step 1: Write the failing test** `labels the help button for screen readers`: the rendered markup contains `aria-label="Hướng dẫn sử dụng"` and `type="button"`.
- [ ] **Step 2: Run** `npx vitest run tests/ui/guide-help-button.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement `GuideHelpButton`.** Base classes match the neighbouring theme button: `min-h-11 min-w-11 rounded-2xl border border-input`.
- [ ] **Step 4: Place it.**
  - Sidebar: in the footer row after the language button.
  - Mobile header: after the language button.
  - In the mobile header, the INCI pill's text gets `hidden sm:inline` and the pill gets `min-w-11`. Header math at 375px: four text controls ≈ 386px (overflow) vs ≈ 362px with an icon-only INCI pill. It keeps its `aria-label`.
- [ ] **Step 5: Run** `npx vitest run && npm run typecheck && npm run lint`. Expected: all pass.
- [ ] **Step 6: Browser check.**
  - The help button opens the welcome at card 1 on `/`, `/scan` and `/onboarding` (manual open ignores exclusions), even after the welcome was seen and with a profile. The last card then says "Quét sản phẩm".
  - DevTools device emulation at 375px and 320px: no header overflow, every control tappable.
- [ ] **Step 7: Commit**

```bash
git add src/components/guide/guide-help-button.tsx src/components/layout tests/ui/guide-help-button.test.tsx
git commit -m "feat(guide): help button to reopen the welcome"
```

---

### Task 4: Getting-started checklist on Home

**Files:**
- Create: `src/components/guide/getting-started-checklist.tsx`
- Modify: `src/lib/i18n/types.ts`, `vi.ts`, `en.ts` (`guide.checklist`)
- Modify: `src/app/(app)/page.tsx`. Delete the "Quick 3-step visual roadmap" block (hard-coded Vietnamese) and render the checklist in both hero branches.
- Test: `tests/ui/guide-checklist.test.tsx`

**Interfaces:**
- Consumes: Task 1 `getGettingStartedProgress`, `countRoutineSteps`, `GettingStartedProgress`, `CHECKLIST_HIDDEN_KEY`; Task 2 `useGuideFlag`.
- Produces: `GettingStartedChecklist({ progress, onHide }: { progress: GettingStartedProgress; onHide: () => void })`. It's presentational; the caller decides visibility.

Dictionary additions:

```ts
guide.checklist: {
  title: { vi: "Bắt đầu với SafeLytic", en: "Get started with SafeLytic" },
  progress: { vi: "{done}/{total} bước", en: "{done} of {total} done" },
  hide: { vi: "Ẩn", en: "Hide" },
  doneLabel: { vi: "Đã xong", en: "Done" },
  steps: {
    survey:  { label: { vi: "Làm khảo sát da", en: "Take the skin survey" },           cta: { vi: "Làm khảo sát", en: "Start" } },
    scan:    { label: { vi: "Quét sản phẩm đầu tiên", en: "Scan your first product" },  cta: { vi: "Quét", en: "Scan" } },
    routine: { label: { vi: "Tạo routine sáng/tối", en: "Build your morning/evening routine" }, cta: { vi: "Tạo routine", en: "Build" } },
  },
},
```

- [ ] **Step 1: Write the failing tests**, using the `progress` from `getGettingStartedProgress({ hasProfile: true, analysesCount: 0, routineStepCount: 0 })`:
  - `shows progress and all three steps`: contains `1/3 bước` and all three `vi.guide.checklist.steps.*.label`.
  - `offers an action only for the next step`: contains exactly one `href="/scan"`, and no `href="/onboarding"` or `href="/routine"`.
  - `marks done steps for screen readers`: contains `vi.guide.checklist.doneLabel`.
  - `offers a hide control`: contains `vi.guide.checklist.hide`.
  - `English checklist copy has no Vietnamese characters`: the same regex as Task 2, over `en.guide.checklist`.
- [ ] **Step 2: Run** `npx vitest run tests/ui/guide-checklist.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Add the dictionary keys.**
- [ ] **Step 4: Implement `GettingStartedChecklist`.**
  - Title with a `{done}/{total}` counter.
  - One row per step: a check icon (`CheckCircle2`) plus sr-only `doneLabel` when done, otherwise an empty circle.
  - Only `nextStep` gets a `Link` CTA (`buttonVariants({ size: "sm" })`).
  - A "Hide" text button calls `onHide`.
- [ ] **Step 5: Wire it into Home.**
  - Compute `progress` from `profile`, `analyses.length` and `countRoutineSteps(routine)`.
  - `const [checklistHidden, hideChecklist] = useGuideFlag(CHECKLIST_HIDDEN_KEY)`.
  - Render when `!loading && !checklistHidden && !progress.isComplete`: in place of the deleted roadmap (new-user branch), and below the buttons (profiled branch).
- [ ] **Step 6: Run** `npx vitest run && npm run typecheck && npm run lint`. Expected: all pass.
- [ ] **Step 7: Browser check.**
  - New user: the checklist shows 0/3.
  - Sample profile → 1/3, and the CTA becomes Scan.
  - Run a sample scan → 2/3.
  - Add a routine step → the checklist disappears.
  - Fresh again: Hide → it stays hidden after a reload.
  - Delete all data → it comes back.
- [ ] **Step 8: Commit**

```bash
git add src/components/guide/getting-started-checklist.tsx "src/app/(app)/page.tsx" src/lib/i18n tests/ui/guide-checklist.test.tsx
git commit -m "feat(guide): self-ticking getting-started checklist on home"
```

---

### Task 5: Scan page guidance (steps, use-when, INCI, sample, step 2/3)

**Files:**
- Create: `src/components/guide/scan-how-it-works.tsx`
- Create: `src/components/guide/sample-scan-card.tsx`
- Modify: `src/app/(app)/scan/page.tsx`:
  - hero card (lines ~593-664): add how-it-works under the subtitle
  - `SAMPLE_OCR_PRESETS` (lines 80-100)
  - tab card descriptions (~693, ~750, ~855)
  - confirmation gate header (~905-926)
- Modify: `src/lib/i18n/types.ts`, `vi.ts`, `en.ts` (`scanner` additions below)
- Test: `tests/ui/scan-guidance.test.tsx`

**Interfaces:**
- Produces:
  - `ScanHowItWorks()`, no props. It renders the 3 steps and `scanner.inciExplainer`.
  - `SampleScanCard({ onTrySample }: { onTrySample: () => void })`

Dictionary additions under `scanner`:

```ts
howItWorksTitle: { vi: "Cách quét", en: "How scanning works" },
howItWorksSteps: {
  choose: { vi: "Chọn cách nhập", en: "Pick a method" },
  check:  { vi: "Kiểm tra thành phần", en: "Check the ingredients" },
  result: { vi: "Xem kết quả hợp da", en: "See if it suits you" },
},
inciExplainer: { vi: "INCI là danh sách thành phần in ở mặt sau bao bì.", en: "INCI is the ingredient list printed on the back of the pack." },
useWhen: {
  photo:  { vi: "Dùng khi bạn đang cầm sản phẩm: chụp mặt trước, mặt sau hoặc mã vạch.", en: "Use this when you have the product in hand: photograph the front, back or barcode." },
  search: { vi: "Dùng khi bạn biết tên sản phẩm hoặc gõ được dãy số mã vạch.", en: "Use this when you know the product name or can type the barcode number." },
  paste:  { vi: "Dùng khi bạn có sẵn chữ thành phần, ví dụ copy từ trang bán hàng.", en: "Use this when you have the ingredient text, e.g. copied from a shop page." },
},
sampleCard: {
  title: { vi: "Chưa có sản phẩm trong tay?", en: "No product in hand?" },
  body:  { vi: "Thử quét một sản phẩm mẫu để xem SafeLytic hoạt động thế nào.", en: "Try scanning a sample product to see how SafeLytic works." },
  cta:   { vi: "Thử sản phẩm mẫu", en: "Try a sample product" },
},
samplePresetsTitle: { vi: "Hoặc thử nhanh với nhãn mẫu:", en: "Or try a sample label:" },
samplePresets: {
  serum:         { vi: "Serum dưỡng (Centella + Niacinamide)", en: "Soothing serum (Centella + Niacinamide)" },
  acneTreatment: { vi: "Kem trị mụn có nhãn Active / Inactive", en: "Acne cream with an Active / Inactive label" },
  blurryLabel:   { vi: "Nhãn chụp bị mờ: app tự sửa lỗi chính tả", en: "Blurry label photo: the app fixes spelling" },
},
confirmationStepLabel: { vi: "Bước 2/3", en: "Step 2 of 3" },
// rewrite the existing value:
confirmationGateDesc: { vi: "Đây là danh sách thành phần app đọc được. Sửa chỗ sai (nếu có), chọn cách dùng, rồi bấm Phân tích.",
                        en: "This is the ingredient list the app read. Fix anything wrong, pick how the product is used, then tap Analyze." },
```

- [ ] **Step 1: Write the failing tests**
  - `shows the three scan steps and explains INCI`: `<ScanHowItWorks />` contains each `vi.scanner.howItWorksSteps.*` and `vi.scanner.inciExplainer`.
  - `sample card offers a sample product`: `<SampleScanCard onTrySample={noop} />` contains `vi.scanner.sampleCard.title` and `vi.scanner.sampleCard.cta`, and the markup has `type="button"`.
  - `English scanner guidance has no Vietnamese characters`: the Task 2 regex over `en.scanner.howItWorksSteps`, `useWhen`, `sampleCard`, `samplePresets`, `inciExplainer`, `confirmationStepLabel`, `confirmationGateDesc`.
- [ ] **Step 2: Run** `npx vitest run tests/ui/scan-guidance.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Add the dictionary keys and implement both components.** `ScanHowItWorks` is a numbered row of three; it can wrap or stack at 375px.
- [ ] **Step 4: Wire into the Scan page.**
  - **Hero:** `<ScanHowItWorks />` under `CardDescription`, above the tablist.
  - **Sample card:** read `analyses` from the existing `useSafeLyticData()` call at line 104. When `analyses.length === 0`, render `<SampleScanCard onTrySample={() => openConfirmationGate({ productName: SAMPLE_OCR_PRESETS[0].productName, applicationType: SAMPLE_OCR_PRESETS[0].applicationType, rawInciText: SAMPLE_OCR_PRESETS[0].inci })} />` between the hero and the tab cards.
  - **Presets:** replace `label: string` with `labelKey: TranslationKey` (`scanner.samplePresets.serum | acneTreatment | blurryLabel`) and render `t(preset.labelKey)`. Rename preset 3's `productName` from `"BHA Pore Clearing Gel (Noisy OCR Label)"` to `"BHA Pore Clearing Gel"`. The hard-coded "Hoặc thử nhanh với mẫu nhãn có sẵn:" becomes `t("scanner.samplePresetsTitle")`.
  - **Tab descriptions:**
    - Photo: `t("scanner.useWhen.photo")` then `t("scanner.photoInstructions")`.
    - Search: `t("scanner.useWhen.search")` then `t("scanner.iosFallbackNote")`.
    - Paste: replace the hard-coded EU/ASEAN/FDA sentence entirely with `t("scanner.useWhen.paste")` + `t("scanner.inciExplainer")`.
  - **Gate:** the "Xác nhận trước phân tích" badge text becomes `t("scanner.confirmationStepLabel")`; the description already uses `confirmationGateDesc`.
- [ ] **Step 5: Run** `npx vitest run && npm run typecheck && npm run lint`. Expected: all pass.
- [ ] **Step 6: Browser check.**
  - A fresh user on `/scan` sees the steps and the sample card.
  - "Thử sản phẩm mẫu" scrolls to the gate showing "Bước 2/3". Analyze reaches `/analysis/<id>`.
  - Back on `/scan`, the sample card is gone.
  - Each tab shows its "Dùng khi…" line.
  - Switch to EN and recheck.
- [ ] **Step 7: Commit**

```bash
git add src/components/guide/scan-how-it-works.tsx src/components/guide/sample-scan-card.tsx "src/app/(app)/scan/page.tsx" src/lib/i18n tests/ui/scan-guidance.test.tsx
git commit -m "feat(scan): guided steps, use-when hints, INCI explainer and sample product"
```

---

### Task 6: Plain words across the Scan flow

**Files:**
- Modify: `src/components/shared/scanner-viewfinder.tsx`:
  - delete the pipeline strip (80-98)
  - delete the "JPEG / PNG / WEBP • AUTO EXIF STRIP" pill (~62-65)
  - delete the EU/ASEAN/FDA footer line (~101-106)
  - drop the now-unused `ShieldCheck`/`Sparkles` imports
- Modify: `src/app/(app)/scan/page.tsx`:
  - photo status messages (~216, ~241, ~306, ~321, ~357, ~380, ~395, ~410, ~425)
  - gate source badge (~912-917)
  - count badge (~919-922)
  - section chip (~1046-1050)
  - fuzzy-match chip (~1044)
- Modify: `src/lib/i18n/types.ts`, `vi.ts`, `en.ts`. Rename `scanner.exifStrippedNote` to `scanner.photoPrivacyNote` and add the keys below.
- Test: `tests/ui/scan-plain-words.test.tsx`

**Interfaces:**
- Consumes: `ProductSubmission["sourceType"]` (`"ocr_user" | "open_beauty_facts" | "manual_paste" | "bulk_import"`), `InciSection` (`"standard" | "active" | "inactive" | "may_contain"`) from `src/types/domain.ts`.
- Produces: no new exports; dictionary keys only.

Dictionary changes under `scanner`:

```ts
photoPrivacyNote: { vi: "Ảnh được xử lý ngay trên máy, không lưu vị trí chụp.", en: "Photos are processed on your device; location data is removed." },
photoStatus: {
  preparing:     { vi: "Đang chuẩn bị ảnh và tìm mã vạch…", en: "Preparing the photo and looking for a barcode…" },
  readingLabel:  { vi: "Đang đọc nhãn sản phẩm…", en: "Reading the product label…" },
  readingText:   { vi: "Đang đọc chữ trên ảnh…", en: "Reading the text in your photo…" },
  readFromPhoto: { vi: "Đã đọc được thành phần từ ảnh.", en: "Ingredients read from your photo." },
  recognized:    { vi: "Đã nhận ra sản phẩm: {name}", en: "Product recognized: {name}" },
  barcodeFound:  { vi: "Đã đọc mã vạch {code}: {name}", en: "Barcode {code} read: {name}" },
  matchingName:  { vi: "Đang tìm \"{query}\" trong kho sản phẩm…", en: "Looking up \"{query}\" in the product library…" },
},
sourceLabels: {
  ocr_user:          { vi: "Đọc từ ảnh của bạn", en: "Read from your photo" },
  open_beauty_facts: { vi: "Từ Open Beauty Facts", en: "From Open Beauty Facts" },
  manual_paste:      { vi: "Bạn tự nhập", en: "Entered by you" },
  bulk_import:       { vi: "Từ thư viện SafeLytic", en: "From the SafeLytic library" },
},
ingredientCountBadge: { vi: "{count} chất · nhận diện {percent}%", en: "{count} ingredients · {percent}% recognized" },
spellingFixed: { vi: "Đã tự sửa lỗi chính tả", en: "spelling auto-fixed" },
sectionLabels: {
  active:      { vi: "Hoạt chất", en: "Active" },
  inactive:    { vi: "Thành phần phụ", en: "Inactive" },
  may_contain: { vi: "Có thể chứa", en: "May contain" },
},
```

- [ ] **Step 1: Write the failing tests**
  - `viewfinder speaks plain words`: render `<ScannerViewfinder title="t" subtitle={vi.scanner.photoPrivacyNote} inputId="x" onFileChange={noop} />`. The markup doesn't match `/EXIF|OCR|Tesseract|FDA|Rule Engine|Vision/`, and does contain `vi.scanner.photoPrivacyNote`.
  - `scanner copy has no jargon in either language`: every string under `vi.scanner` and `en.scanner` fails to match `/EXIF|OCR|Tesseract|FDA OTC|Rule Engine|Vision AI|\bKB\b/`. This fails before Step 3 because of `exifStrippedNote` in both languages.
  - `English plain-word copy has no Vietnamese characters`: the Task 2 regex over `en.scanner.photoStatus`, `sourceLabels`, `sectionLabels`, `ingredientCountBadge`, `spellingFixed`, `photoPrivacyNote`.
- [ ] **Step 2: Run** `npx vitest run tests/ui/scan-plain-words.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Update the dictionary.** Rename the key and update its two usages in `scan/page.tsx`. Add the new keys.
- [ ] **Step 4: Simplify the viewfinder.** The privacy line comes through the existing `subtitle` prop; the scan page passes `t("scanner.photoPrivacyNote")`.
- [ ] **Step 5: Replace the scan page strings.**
  - **Status messages:** map each to its `photoStatus.*` key. Drop the pixel dimensions from `preparing`. Where `data.productName` is empty, use `readFromPhoto` instead of `recognized`.
  - **Gate source badge:** show `t(\`scanner.sourceLabels.${confirmSourceType}\`)` instead of `confirmAttribution`, under the same `!selectedProductId` condition. **Keep the `confirmAttribution` state and the stored `attribution` values unchanged:** admin curation uses them as provenance.
  - **Count badge:** `t("scanner.ingredientCountBadge", { count, percent })`, without `font-mono` uppercase styling.
  - **Section chip:** `[{item.section}]` becomes `t(\`scanner.sectionLabels.${item.section}\`)` for non-standard sections.
  - **Fuzzy chip:** `(Đã sửa lỗi OCR)` becomes `t("scanner.spellingFixed")`.
- [ ] **Step 6: Run** `npx vitest run && npm run typecheck && npm run lint && npm run build`. Expected: all pass, and the build succeeds.
- [ ] **Step 7: Browser sweep**, VI and EN.
  - Upload any photo on `/scan`, run each sample preset, paste text, and search a product.
  - Read every message, badge and chip from upload to the gate. None contains EXIF, OCR, Tesseract, FDA OTC, Vision AI or KB.
  - The privacy line still shows in the photo box.
- [ ] **Step 8: Commit**

```bash
git add src/components/shared/scanner-viewfinder.tsx "src/app/(app)/scan/page.tsx" src/lib/i18n tests/ui/scan-plain-words.test.tsx
git commit -m "feat(scan): replace technical jargon with plain words across the scan flow"
```

---

### Task 7: End-to-end walkthrough

**Files:** none changed unless a defect turns up. Fixes go in a commit with a test where one can pin it.

- [ ] **Step 1: Full checks.** Run `npx vitest run && npm run typecheck && npm run lint && npm run build`. Expected: all green.
- [ ] **Step 2: Phone walkthrough** (DevTools device emulation, 375×812, fresh browser profile):
  - Welcome → Start the survey → finish it.
  - Home checklist 1/3 → Scan → Try sample → Step 2/3 → Analyze → result.
  - Home 2/3 → Routine, add a step → checklist gone.
  - Help button → last card says Scan a product.
- [ ] **Step 3: Desktop walkthrough** (1280px): the same path through the sidebar, in EN and in dark mode.
- [ ] **Step 4: Spec walk-through.** Tick each spec section §1–§7 against what's on screen, and record any gap as a new fix.
