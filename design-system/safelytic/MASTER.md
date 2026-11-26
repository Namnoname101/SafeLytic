# SafeLytic Design System — Soft UI Evolution (MASTER)

> **Status:** Authoritative Single Source of Truth (SSOT) for SafeLytic UI/UX & Accessibility  
> **Target Audience:** Gen Z in Vietnam (ages 18–28), Vietnamese-first (`vi` default, `en` secondary)  
> **Aesthetic Paradigm:** **Soft UI Evolution** — calm organic Cream/Forest warmth, botanical Mint, gentle Pink/Lavender accents, generous `20px–28px` rounded surfaces, breathable `4px/8px` whitespace, zero clinical coldness, zero generic Bootstrap/AI tropes.

---

## 1. Brand Identity & Core Principles

1. **Non-Medical Companion Tone**: SafeLytic empowers users with transparent, cited cosmetic INCI ingredient intelligence without making medical claims, fake safety scores, or diagnostic guarantees.
2. **Semantic Tokens Only**: Components MUST consume semantic Tailwind utilities (`bg-background`, `text-foreground`, `bg-card`, `bg-card-soft`, `bg-card-elevated`, `bg-primary`, `border-input`, `border-border`, `bg-verdict-compatible-bg`, etc.). Hardcoded palette hex values inside `.tsx` files are strictly prohibited.
3. **Multi-Layer Surface Depth**:
   - Light Mode: Cream Canvas (`#FAF8F4`) -> Crisp White Card (`#FFFFFF`) / Soft Cream Card (`#F4F0E8`) with `1px solid var(--border)` + `--shadow-soft`.
   - Dark Mode: Deep Forest Canvas (`#111A16`) -> Card (`#18241F`) -> Soft Surface (`#1E2C26`) -> Elevated Sheet/Dialog/Popover (`#203029`) with `ring-1 ring-inset ring-white/10` + `--shadow-soft-dark`.
4. **Dark Input Contrast Guard**: Because `--input` dark (`#5A7368`) has `2.70:1` contrast against `--card-elevated` (`#203029`) if left transparent, `<Input>`, `<Textarea>`, and `<SelectTrigger>` MUST render with `bg-background` (`#111A16`, `3.45:1`) or `bg-card` (`#18241F`, `3.12:1`) — NEVER `bg-transparent` inside elevated dialogs/sheets/popovers.
5. **Decorative vs. Interactive Borders**: `--border` (`#DDD7CA` light / `#2E4239` dark) is strictly for decorative card outlines and `<Separator>` hairlines. All interactive control boundaries (inputs, checkboxes, switches, outline buttons) MUST use `--input` (`border-input`, `>= 3.12:1`) or solid fill contrast (`>= 3.0:1`).

---

## 2. Authoritative Color System (Light `:root` & Dark `.dark`)

### 2.1 Light Mode (`:root`) — WCAG 2.1 AA Verified

| CSS Token | Hex | OKLCH | Usage | Verified Contrast |
|---|---|---|---|---|
| `--background` | `#FAF8F4` | `oklch(0.9796 0.0057 84.57)` | App canvas (Warm Cream) | Base |
| `--foreground` | `#1B2D26` | `oklch(0.2789 0.0272 168.05)` | Primary text on canvas | `13.65:1` on bg |
| `--card` | `#FFFFFF` | `oklch(1.0000 0.0000 0.00)` | Primary card surface | `14.48:1` fg/card |
| `--card-foreground` | `#1B2D26` | `oklch(0.2789 0.0272 168.05)` | Text on cards | `14.48:1` on card |
| `--card-soft` | `#F4F0E8` | `oklch(0.9560 0.0115 84.58)` | Soft secondary surface, disclaimer | `12.74:1` fg/soft |
| `--card-elevated` | `#FFFFFF` | `oklch(1.0000 0.0000 0.00)` | Dialogs, sheets, popovers | `14.48:1` fg/elevated |
| `--popover` | `#FFFFFF` | `oklch(1.0000 0.0000 0.00)` | Select/Popover surfaces | `14.48:1` fg/popover |
| `--popover-foreground` | `#1B2D26` | `oklch(0.2789 0.0272 168.05)` | Popover text | `14.48:1` |
| `--primary` | `#263D34` | `oklch(0.3378 0.0331 167.89)` | Forest primary CTA & active accents | `11.00:1` on bg |
| `--primary-foreground` | `#FAF8F4` | `oklch(0.9796 0.0057 84.57)` | Text/icons on `--primary` | `11.00:1` |
| `--secondary` | `#CDE8D5` | `oklch(0.9060 0.0383 154.89)` | Botanical Mint secondary pills/surfaces | `11.10:1` fg/sec |
| `--secondary-foreground` | `#1B2D26` | `oklch(0.2789 0.0272 168.05)` | Text on `--secondary` | `11.10:1` |
| `--muted` | `#EFECE4` | `oklch(0.9432 0.0111 89.72)` | Subtle wells, skeletons, disabled fill | `12.27:1` fg/muted |
| `--muted-foreground` | `#4C5E56` | `oklch(0.4642 0.0256 166.49)` | Supporting copy, captions | `6.51:1` bg / `5.85:1` muted |
| `--accent` | `#EFECE4` | `oklch(0.9432 0.0111 89.72)` | Hover/focus highlight surface | `12.27:1` |
| `--accent-foreground` | `#1B2D26` | `oklch(0.2789 0.0272 168.05)` | Text on `--accent` | `12.27:1` |
| `--accent-pink` | `#FFDCE5` | `oklch(0.9261 0.0404 0.61)` | Soft Pink highlights / skin wellness tags | `10.22:1` fg/pink |
| `--accent-pink-foreground` | `#5C1929` | `oklch(0.3277 0.0978 10.12)` | Text on `--accent-pink` | `10.22:1` |
| `--accent-lavender` | `#E7DFFF` | `oklch(0.9197 0.0439 296.97)` | Lavender PM routine / calm tags | `11.18:1` fg/lav |
| `--accent-lavender-foreground` | `#2E2252` | `oklch(0.2936 0.0842 291.91)` | Text on `--accent-lavender` | `11.18:1` |
| `--destructive` | `#BE123C` | `oklch(0.5143 0.1978 16.93)` | Destructive actions & error copy | `5.93:1` bg / `6.29:1` card |
| `--destructive-foreground` | `#FFF8F9` | `oklch(0.9848 0.0076 7.28)` | Text on `--destructive` | `6.00:1` |
| `--border` | `#DDD7CA` | `oklch(0.8804 0.0188 86.15)` | Decorative card/divider borders ONLY | `1.35:1`–`1.43:1` |
| `--input` | `#8B8477` | `oklch(0.6157 0.0209 83.05)` | Interactive control borders | `3.50:1` bg / `3.71:1` card |
| `--ring` | `#263D34` | `oklch(0.3378 0.0331 167.89)` | `:focus-visible` ring | `11.00:1` bg / `11.67:1` card |

### 2.2 Dark Mode (`.dark`) — WCAG 2.1 AA Verified

| CSS Token | Hex | OKLCH | Usage | Verified Contrast |
|---|---|---|---|---|
| `--background` | `#111A16` | `oklch(0.2073 0.0154 165.85)` | Deep Forest canvas | Base |
| `--foreground` | `#F4F1EA` | `oklch(0.9585 0.0098 87.47)` | Primary text on dark canvas | `15.73:1` on bg |
| `--card` | `#18241F` | `oklch(0.2472 0.0193 167.23)` | Primary dark card | `14.20:1` fg/card |
| `--card-foreground` | `#F4F1EA` | `oklch(0.9585 0.0098 87.47)` | Text on dark cards | `14.20:1` |
| `--card-soft` | `#1E2C26` | `oklch(0.2782 0.0220 166.54)` | Soft dark surface, disclaimer | `12.90:1` fg/soft |
| `--card-elevated` | `#203029` | `oklch(0.2924 0.0249 165.85)` | Elevated dialogs, sheets, popovers | `12.28:1` fg/elevated |
| `--popover` | `#203029` | `oklch(0.2924 0.0249 165.85)` | Dark popover/select surface | `12.28:1` |
| `--popover-foreground` | `#F4F1EA` | `oklch(0.9585 0.0098 87.47)` | Dark popover text | `12.28:1` |
| `--primary` | `#CDE8D5` | `oklch(0.9060 0.0383 154.89)` | Mint primary CTA on dark forest | `13.61:1` on bg |
| `--primary-foreground` | `#111A16` | `oklch(0.2073 0.0154 165.85)` | Text/icons on `--primary` | `13.61:1` |
| `--secondary` | `#23382F` | `oklch(0.3197 0.0314 165.84)` | Secondary surface / active nav pill | `10.78:1` fg/sec |
| `--secondary-foreground` | `#E2F2E7` | `oklch(0.9462 0.0223 155.92)` | Text on `--secondary` | `10.78:1` |
| `--muted` | `#1E2C26` | `oklch(0.2782 0.0220 166.54)` | Subtle wells & skeletons | `12.90:1` fg/muted |
| `--muted-foreground` | `#A9BDB3` | `oklch(0.7802 0.0261 164.24)` | Supporting dark copy | `8.97:1` bg / `8.10:1` card / `7.00:1` elev |
| `--accent` | `#23382F` | `oklch(0.3197 0.0314 165.84)` | Hover/focus highlight surface | `10.78:1` |
| `--accent-foreground` | `#E2F2E7` | `oklch(0.9462 0.0223 155.92)` | Text on `--accent` | `10.78:1` |
| `--accent-pink` | `#4A2530` | `oklch(0.3179 0.0575 1.87)` | Soft Pink dark surface | `10.40:1` fg/pink |
| `--accent-pink-foreground` | `#FFDCE5` | `oklch(0.9261 0.0404 0.61)` | Text on dark `--accent-pink` | `10.40:1` |
| `--accent-lavender` | `#2E2747` | `oklch(0.2966 0.0573 292.61)` | Lavender dark surface | `10.95:1` fg/lav |
| `--accent-lavender-foreground` | `#E7DFFF` | `oklch(0.9197 0.0439 296.97)` | Text on dark `--accent-lavender` | `10.95:1` |
| `--destructive` | `#FB7185` | `oklch(0.7192 0.1690 13.43)` | Dark destructive actions & errors | `6.59:1` bg / `5.95:1` card |
| `--destructive-foreground` | `#111A16` | `oklch(0.2073 0.0154 165.85)` | Text on `--destructive` | `6.59:1` |
| `--border` | `#2E4239` | `oklch(0.3590 0.0298 165.26)` | Decorative borders ONLY | `1.49:1`–`1.65:1` |
| `--input` | `#5A7368` | `oklch(0.5321 0.0340 166.44)` | Interactive borders (pair w/ `bg-background` or `bg-card`) | `3.45:1` bg / `3.12:1` card |
| `--ring` | `#CDE8D5` | `oklch(0.9060 0.0383 154.89)` | `:focus-visible` ring | `13.61:1` bg / `12.28:1` card |

---

## 3. 4-State Verdict System (Non-Color-Only Contract)

Every verdict surface (`VerdictBadge`, `VerdictCard`, preview chips) MUST pair:
1. A distinct **Lucide vector icon** (`aria-hidden="true"` when adjacent to text)
2. Semantic `-bg` / `-fg` / `-border` token triplet
3. Localized text label (`vi` default / `en` secondary)

Never convey a verdict via color alone.

| Verdict | Lucide Icon | Vietnamese Label | English Label | Light (`bg` / `fg` / `border`) | Dark (`bg` / `fg` / `border`) |
|---|---|---|---|---|---|
| `compatible` | `ShieldCheck` | `Phù hợp` | `Compatible` | `#E3F4E8` / `#14532D` (`7.97:1`) / `#3B7A57` (`4.47:1`) | `#163024` / `#A7F3C6` (`10.98:1`) / `#4ADE80` (`8.13:1`) |
| `caution` | `AlertTriangle` | `Cần thận trọng` | `Use with Caution` | `#FEF3C7` / `#78350F` (`8.15:1`) / `#B45309` (`4.51:1`) | `#332612` / `#FDE68A` (`11.82:1`) / `#F59E0B` (`6.85:1`) |
| `avoid` | `ShieldAlert` | `Nên tránh` | `Avoid` | `#FFE4EA` / `#881337` (`7.99:1`) / `#BE123C` (`5.25:1`) | `#3B1822` / `#FECDD3` (`11.11:1`) / `#FB7185` (`5.82:1`) |
| `unknown` | `HelpCircle` | `Chưa đủ dữ liệu` | `Insufficient Data` | `#EAE6F7` / `#3B2F63` (`9.68:1`) / `#6D5CA8` (`4.58:1`) | `#26203B` / `#DDD6FE` (`11.19:1`) / `#A78BFA` (`5.71:1`) |

---

## 4. Typography & Vietnamese Diacritic Rules

- **`--font-display` (`Be Vietnam Pro`)**: Loaded via `next/font/google` with `subsets: ["vietnamese", "latin"]`, `weight: ["400", "500", "600", "700"]`, `variable: "--font-be-vietnam-pro"`, `display: "swap"`. Used for `h1`–`h4`, verdict headlines, primary nav labels, and hero metrics.
- **`--font-sans` (`Plus Jakarta Sans`)**: Loaded via `next/font/google` with `subsets: ["vietnamese", "latin"]`, `weight: ["400", "500", "600", "700"]`, `variable: "--font-plus-jakarta-sans"`, `display: "swap"`. Used for body copy, INCI ingredient lists, citations, forms, and metadata.
- **Anti-Cycle Mapping**: `@theme inline` aliases `--font-display` to `var(--font-be-vietnam-pro)` and `--font-sans` to `var(--font-plus-jakarta-sans)`.
- **Strict 12px Minimum Floor**: `text-xs` (`12px` / `0.75rem`) is the absolute minimum font size. `text-[10px]`, `text-[11px]`, or any `< 12px` sizing is forbidden.
- **Readability**: Body text defaults to `text-sm` (`14px`) or `text-base` (`16px`) with unitless `line-height: 1.5` (`leading-relaxed` for multi-line Vietnamese) and `max-w-prose` (`65ch`) measure on long-form guidance.

---

## 5. Shape, Radii & Elevation

- **Cards & Containers (`20px–28px`)**:
  - `--radius-lg`: `20px` (`calc(var(--radius) + 4px)`) — inner cards, disclaimers, alerts
  - `--radius-xl`: `24px` (`calc(var(--radius) + 8px)`) — primary cards
  - `--radius-2xl`: `28px` (`calc(var(--radius) + 12px)`) — hero / verdict / dialog cards
- **Inputs & Buttons**: `--radius-md` = `16px` (`1rem`, `rounded-2xl`).
- **Pills, Badges & Chips**: `--radius-pill` = `9999px` (`rounded-full`).
- **Light Elevation**: `1px solid var(--border)` + `box-shadow: var(--shadow-soft)`.
- **Dark Elevation**: `ring-1 ring-inset ring-white/10` + `box-shadow: var(--shadow-soft-dark)` + clear stepped surfaces (`#111A16` -> `#18241F` -> `#203029`).

---

## 6. Spacing, Responsive Layout & Safe Areas

- **4px / 8px Rhythm**: `gap-2` (`8px`), `p-4` (`16px`), `p-6` (`24px`), `space-y-4`, `space-y-6`.
- **Mobile (`< 768px`)**:
  - Single-column layout, `px-4`, bottom clearance `pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))]` (`pb-24` minimum).
  - Fixed 5-tab `MobileBottomNav` (`Trang chủ`, `Khám phá`, `Quét` raised center CTA `>= 56x56px`, `Routine`, `Hồ sơ`) with `pb-[env(safe-area-inset-bottom,0px)]`.
- **Desktop (`>= 768px`, `md+`)**:
  - Fixed left `DesktopSidebar` (`w-64`), centered main content (`max-w-5xl mx-auto px-6 md:px-8`).
- **Overflow Safety**: Root shell uses `overflow-x-hidden`; flex/grid children use `min-w-0` + `break-words` so long INCI names never create horizontal scroll at `320px`/`375px`.

---

## 7. Touch Targets, Focus, Scroll Padding & Motion

- **Touch Targets**: Minimum `44x44px` (`min-h-11 min-w-11`) for ALL interactive controls; `>= 48x48px` (`min-h-12 min-w-12`) for mobile bottom nav items and primary CTAs; `>= 8px` (`gap-2`) gap between adjacent interactive controls.
- **Focus Ring**: `:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible` draws a `2px` solid `--ring` outline with `2px` offset.
- **Focus Not Obscured (WCAG 2.2 AA 2.4.11)**: `html` sets `scroll-padding-top: 4.5rem;` and `scroll-padding-bottom: calc(6.5rem + env(safe-area-inset-bottom, 0px));`.
- **Reduced Motion**: `<MotionConfig reducedMotion="user">` wraps the React tree AND `@media (prefers-reduced-motion: reduce)` collapses CSS animation/transition durations to `0.01ms`.
- **Accessible Form Validation**: Multi-field forms retain inline `aria-invalid` + `aria-describedby` field errors AND render a top focusable `ErrorSummary` (`role="alert"`, `tabIndex={-1}`) with field jump links.

---

## 8. Iconography (`lucide-react` Only)

- Exclusive icon library: `lucide-react` (`strokeWidth={1.75}` or `2`).
- Zero emojis as structural UI/nav/status icons; zero mixing with Phosphor/Heroicons.
- Decorative icons next to visible text MUST include `aria-hidden="true"`. Standalone icon-only buttons MUST include an explicit `aria-label`.

---

## 9. Pre-Delivery M1 Acceptance Checklist

- [ ] `design-system/safelytic/MASTER.md` and `src/app/globals.css` token values match 1:1.
- [ ] `globals.css` starts with `@import "tailwindcss";`, `@import "tw-animate-css";`, `@custom-variant dark (&:is(.dark *));`, and `@theme inline { ... }`.
- [ ] `Be_Vietnam_Pro` (`--font-be-vietnam-pro`) & `Plus_Jakarta_Sans` (`--font-plus-jakarta-sans`) loaded with `vietnamese`, `latin`, `display: "swap"`.
- [ ] Zero `text-[10px]` / `text-[11px]` classes anywhere in `src/`.
- [ ] Light & Dark contrast `>= 4.5:1` for text, `>= 3.0:1` for UI borders (including dark inputs on elevated dialogs using `bg-background`/`bg-card`).
- [ ] All 4 verdict states pair Lucide icon + semantic color + localized text.
- [ ] Interactive touch targets `>= 44x44px` (`>= 48px` mobile nav/primary CTA; `>= 56px` scan CTA), `gap-2` (`>= 8px`) spacing.
- [ ] Visible `:focus-visible` ring + `scroll-padding-top/bottom` + skip-to-content link + single `<h1>` + root `aria-live="polite"`.
- [ ] `<MotionConfig reducedMotion="user">` + `@media (prefers-reduced-motion: reduce)`.
- [ ] `375x812` mobile (`MobileBottomNav`, zero horizontal overflow) and `1280x800` desktop (`DesktopSidebar`, zero horizontal overflow).
