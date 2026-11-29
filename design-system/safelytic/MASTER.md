# SafeLytic Design System (MASTER)

> **Status:** Single source of truth for SafeLytic UI and accessibility.
> **Audience:** Gen Z in Vietnam (18-28), Vietnamese-first (`vi` default, `en` secondary).
> **Look:** Sapphire Atelier. Porcelain canvas, Cobalt primary, Sky secondary, Champagne Gold accents, generous rounded surfaces. Dark mode is Midnight Sapphire.

The values below mirror `src/app/globals.css`. If they disagree, `globals.css` wins; update this file.

---

## 1. Principles

1. **Non-medical companion tone.** Transparent, cited cosmetic ingredient information. No medical claims, no fake safety scores.
2. **Semantic tokens only.** Components use semantic Tailwind utilities (`bg-background`, `text-foreground`, `bg-card`, `bg-primary`, `border-input`, `bg-verdict-compatible-bg`, ...). No hardcoded palette values in `.tsx` files.
3. **Surface depth.** Light: background, then white card or `card-soft`, with `1px` `--border` and `--shadow-soft`. Dark: background, card, soft surface, elevated sheet/dialog/popover, with `--shadow-soft-dark`.
4. **Dark input contrast.** Inputs, textareas and select triggers use `bg-background` or `bg-card`, never `bg-transparent`, inside elevated dialogs, sheets and popovers.
5. **Decorative vs interactive borders.** `--border` is for card outlines and separators only. Interactive control boundaries (inputs, checkboxes, switches, outline buttons) use `--input` (`border-input`) or a solid fill with at least 3:1 contrast.

---

## 2. Color System

### 2.1 Light (`:root`)

| CSS Token | Hex | OKLCH |
|---|---|---|
| `--background` | `#F7F9FC` | `oklch(0.982 0.004 248)` |
| `--foreground` | `#10213A` | `oklch(0.245 0.045 252)` |
| `--card` | `#FFFFFF` | `oklch(1.0000 0.0000 0.00)` |
| `--card-foreground` | `#10213A` | `oklch(0.245 0.045 252)` |
| `--card-soft` | `#EEF3F9` | `oklch(0.958 0.010 246)` |
| `--card-elevated` | `#FFFFFF` | `oklch(1.0000 0.0000 0.00)` |
| `--popover` | `#FFFFFF` | `oklch(1.0000 0.0000 0.00)` |
| `--popover-foreground` | `#10213A` | `oklch(0.245 0.045 252)` |
| `--primary` | `#1B4D89` | `oklch(0.395 0.115 253)` |
| `--primary-foreground` | `#F8FAFD` | `oklch(0.985 0.004 248)` |
| `--secondary` | `#DCE9F8` | `oklch(0.918 0.036 244)` |
| `--secondary-foreground` | `#132D52` | `oklch(0.265 0.055 253)` |
| `--muted` | `#EAEEF5` | `oklch(0.946 0.012 246)` |
| `--muted-foreground` | `#475871` | `oklch(0.455 0.036 250)` |
| `--accent` | `#E8EEF7` | `oklch(0.942 0.016 246)` |
| `--accent-foreground` | `#10213A` | `oklch(0.245 0.045 252)` |
| `--accent-pink` | `#FFDCE5` | `oklch(0.9261 0.0404 0.61)` |
| `--accent-pink-foreground` | `#5C1929` | `oklch(0.3277 0.0978 10.12)` |
| `--accent-lavender` | `#E7DFFF` | `oklch(0.9197 0.0439 296.97)` |
| `--accent-lavender-foreground` | `#2E2252` | `oklch(0.2936 0.0842 291.91)` |
| `--destructive` | `#BE123C` | `oklch(0.5143 0.1978 16.93)` |
| `--destructive-foreground` | `#FFF8F9` | `oklch(0.9848 0.0076 7.28)` |
| `--border` | `#D2DCE8` | `oklch(0.885 0.016 246)` |
| `--input` | `#76869C` | `oklch(0.610 0.030 248)` |
| `--ring` | `#2563A8` | `oklch(0.460 0.125 252)` |

### 2.2 Dark (`.dark`)

| CSS Token | Hex | OKLCH |
|---|---|---|
| `--background` | `#0D1522` | `oklch(0.188 0.026 254)` |
| `--foreground` | `#EEF2F8` | `oklch(0.960 0.008 245)` |
| `--card` | `#131E2E` | `oklch(0.228 0.030 254)` |
| `--card-foreground` | `#EEF2F8` | `oklch(0.960 0.008 245)` |
| `--card-soft` | `#18263A` | `oklch(0.260 0.034 254)` |
| `--card-elevated` | `#1D2E46` | `oklch(0.285 0.038 253)` |
| `--popover` | `#1D2E46` | `oklch(0.285 0.038 253)` |
| `--popover-foreground` | `#EEF2F8` | `oklch(0.960 0.008 245)` |
| `--primary` | `#79B6EB` | `oklch(0.775 0.095 242)` |
| `--primary-foreground` | `#0D1522` | `oklch(0.188 0.026 254)` |
| `--secondary` | `#1F3553` | `oklch(0.310 0.052 253)` |
| `--secondary-foreground` | `#D9EAFA` | `oklch(0.925 0.028 242)` |
| `--muted` | `#18263A` | `oklch(0.260 0.034 254)` |
| `--muted-foreground` | `#A4B6CC` | `oklch(0.775 0.028 246)` |
| `--accent` | `#1F3553` | `oklch(0.310 0.052 253)` |
| `--accent-foreground` | `#D9EAFA` | `oklch(0.925 0.028 242)` |
| `--accent-pink` | `#4A2530` | `oklch(0.3179 0.0575 1.87)` |
| `--accent-pink-foreground` | `#FFDCE5` | `oklch(0.9261 0.0404 0.61)` |
| `--accent-lavender` | `#2E2747` | `oklch(0.2966 0.0573 292.61)` |
| `--accent-lavender-foreground` | `#E7DFFF` | `oklch(0.9197 0.0439 296.97)` |
| `--destructive` | `#FB7185` | `oklch(0.7192 0.1690 13.43)` |
| `--destructive-foreground` | `#0D1522` | `oklch(0.188 0.026 254)` |
| `--border` | `#2B3E59` | `oklch(0.350 0.038 253)` |
| `--input` | `#607693` | `oklch(0.540 0.042 250)` |
| `--ring` | `#79B6EB` | `oklch(0.775 0.095 242)` |

Verdict triplets (light):

| Verdict | `bg` | `fg` | `border` |
|---|---|---|---|
| `compatible` | `#E3F4E8` | `#14532D` | `#3B7A57` |
| `caution` | `#FEF3C7` | `#78350F` | `#B45309` |
| `avoid` | `#FFE4EA` | `#881337` | `#BE123C` |
| `unknown` | `#EAE6F7` | `#3B2F63` | `#6D5CA8` |

Verdict triplets (dark):

| Verdict | `bg` | `fg` | `border` |
|---|---|---|---|
| `compatible` | `#163024` | `#A7F3C6` | `#4ADE80` |
| `caution` | `#332612` | `#FDE68A` | `#F59E0B` |
| `avoid` | `#3B1822` | `#FECDD3` | `#FB7185` |
| `unknown` | `#26203B` | `#DDD6FE` | `#A78BFA` |

Every verdict surface pairs an icon, the semantic `-bg` / `-fg` / `-border` triplet and a localized text label. Never convey a verdict by color alone.

| Verdict | Vietnamese | English |
|---|---|---|
| `compatible` | Phù hợp | Compatible |
| `caution` | Cần thận trọng | Use with Caution |
| `avoid` | Nên tránh | Avoid |
| `unknown` | Chưa đủ dữ liệu | Insufficient Data |

---

## 3. Typography

Fonts are self-hosted with `next/font/local` in `src/app/layout.tsx` and aliased in the `@theme inline` block of `globals.css`.

| Role | Font | Utility | Variable |
|---|---|---|---|
| Body, forms, INCI lists, metadata | Be Vietnam Pro (400/500/600/700) | `font-sans` | `--font-be-vietnam` |
| Display: headings, buttons, hero metrics | Plus Jakarta Sans (variable) | `font-display` | `--font-jakarta` |
| Editorial accents | Cormorant Garamond Medium Italic | `font-editorial` | `--font-cormorant` |

Vietnamese diacritics must render without clipping: keep Vietnamese line-heights at 1.3 or more.

### 3.1 Named text sizes

Screens use only these six sizes. They are defined in `@theme inline` in `globals.css`.

| Utility | Size | Line height | Use |
|---|---|---|---|
| `text-reading` | 16px (`1rem`) | 1.6 | Paragraphs, descriptions, instructions, form help, buttons |
| `text-label` | 17px (`1.0625rem`) | 1.4 | Ingredient and product names, list-item titles, form labels |
| `text-title` | 19px (`1.1875rem`) | 1.3 | Card and section titles |
| `text-subtitle` | 15px (`0.9375rem`) | 1.5 | Subtitles, secondary lines, metadata |
| `text-chip` | 13px (`0.8125rem`) | 1.3 | Badges, chips, pills, tags, small buttons |
| `text-eyebrow` | 12px (`0.75rem`) | 1.4 | Small uppercase lines above headings, bottom-bar labels |

Rules:
- **Minimum 13px.** The only exception is `text-eyebrow` (12px). `text-xs`, `text-sm`, `text-base`, `text-lg` and `text-[Npx]` below 20px are not used.
- `tracking-[0.08em]` is only for uppercase eyebrow lines (`text-eyebrow uppercase tracking-[0.08em]`). Bottom-bar labels use `text-eyebrow` with normal tracking.
- Page headings at `text-xl` and above keep their sizes.
- No responsive size variants such as `sm:text-sm`. If one is needed, use a named size (`sm:text-title`).
- A chip that does not fit beside a name wraps onto its own line (`flex-wrap`); it must not squeeze the name.
- Long-form guidance keeps a `max-w-prose` measure.
- `tests/ui/text-size-roles.test.ts` guards this: every `.tsx` file under `src/` must be free of the forbidden classes, except the files in its `EXCLUDED` list (admin and components that are not rendered).

---

## 4. Shape and Elevation

- `--radius-lg` 20px: inner cards, alerts. `--radius-xl` 24px: primary cards. `--radius-2xl` 28px: hero, verdict and dialog cards.
- Inputs and buttons: `--radius-md` 16px. Pills, badges and chips: `rounded-full`.
- Light elevation: `1px` `--border` plus `--shadow-soft`. Dark elevation: stepped surfaces plus `--shadow-soft-dark`.

---

## 5. Spacing, Layout and Safe Areas

- 4px / 8px rhythm (`gap-2`, `p-4`, `p-6`, `space-y-4`, `space-y-6`).
- Mobile (`< 768px`): single column, `px-4`, bottom clearance `pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))]`. Fixed 5-tab bottom nav with a raised center Scan button of at least 56x56px.
- Desktop (`>= 768px`): centered main content (`max-w-5xl mx-auto px-6 md:px-8`).
- Overflow safety: the root shell uses `overflow-x-hidden`; flex and grid children use `min-w-0` plus `break-words` so long INCI names never cause horizontal scroll.

---

## 6. Touch Targets, Focus and Motion

- **Touch targets:** at least 44x44px (`min-h-11 min-w-11`) for all interactive controls; at least 48px for bottom-nav items and primary CTAs; at least 8px (`gap-2`) between adjacent controls.
- **Focus ring:** `:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible` draws a `2px` solid `--ring` outline with `2px` offset.
- **Focus not obscured (WCAG 2.2 2.4.11):** `html` sets `scroll-padding-top: 4.5rem` and `scroll-padding-bottom: calc(6.5rem + env(safe-area-inset-bottom, 0px))`.
- **Reduced motion:** `<MotionConfig reducedMotion="user">` wraps the React tree and `@media (prefers-reduced-motion: reduce)` collapses CSS animation and transition durations.
- **Accessible validation:** multi-field forms keep inline `aria-invalid` plus `aria-describedby` errors and a top focusable `ErrorSummary` (`role="alert"`, `tabIndex={-1}`) with jump links.

---

## 7. Iconography

- Redesigned surfaces use Phosphor (`@phosphor-icons/react`); older components still use `lucide-react`. Do not mix the two inside one component.
- No emojis as structural UI, nav or status icons.
- Decorative icons next to visible text carry `aria-hidden="true"`. Icon-only buttons carry an explicit `aria-label`.

---

## 8. Acceptance Checklist

- [ ] `MASTER.md` and `src/app/globals.css` token values match.
- [ ] Only the six named text sizes; nothing under 13px except `text-eyebrow`.
- [ ] Light and dark contrast at least 4.5:1 for text and 3:1 for UI borders.
- [ ] All 4 verdict states pair an icon, semantic color and localized text.
- [ ] Touch targets at least 44px (Scan button 56px), `gap-2` spacing.
- [ ] Visible focus ring, scroll padding, skip-to-content link, single `<h1>`, root `aria-live="polite"`.
- [ ] Reduced motion honored.
- [ ] 390x844 phone and 1440x900 desktop, light and dark, with no horizontal overflow.
