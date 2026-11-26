# SafeLytic — AI-Powered Personalized Skincare Companion

**SafeLytic** (*trợ lý phân tích thành phần mỹ phẩm và chăm sóc da cá nhân hóa bằng AI*) là Web App / PWA tối ưu mobile-first (`375px+`) và desktop responsive dành cho người dùng Gen Z tại Việt Nam.

## Kiến trúc cốt lõi (Production-Ready Modular Monolith)

- **Stack**: Next.js 16.4.6 (App Router, Turbopack), React 19.3.1, TypeScript, Tailwind CSS v4 (OKLCH semantic tokens), `shadcn/ui`, `lucide-react`, `motion`, `zod`, `idb` (IndexedDB), `vitest`.
- **Design System**: *Soft UI Evolution* (`design-system/safelytic/MASTER.md`) với bảng màu Cream `#FAF8F4`, Forest `#263D34`, Mint `#CDE8D5`, Soft Pink `#FFDCE5`, Lavender `#E7DFFF`, Dark Base Deep Forest `#111A16`, font `Be Vietnam Pro` & `Plus Jakarta Sans`.
- **4-Tier Fuzzy INCI Resolver** (`src/lib/rules/inci-normalizer.ts`): Hỗ trợ chuẩn EU/ASEAN INCI, nhãn FDA OTC (`Active` / `Inactive`), mục `May Contain (+/-)`, và sửa lỗi chính tả OCR bằng thuật toán Levenshtein.
- **Deterministic Rule Engine** (`src/lib/rules/compatibility-engine.ts`): Đánh giá tương thích `< 200ms` tạo bản ghi bất biến `AnalysisSnapshot` (`ruleVersion`, `formulaVersion`, `profileSnapshotHash`, phát hiện `isStale`) với 4 kết luận (`compatible`, `caution`, `avoid`, `unknown`), phân biệt `leave_on` vs `rinse_off` và vị trí Top 5 INCI.
- **Routine Conflict Checker** (`src/lib/rules/routine-conflict-engine.ts`): Phát hiện trùng lặp nhóm hoạt chất, rủi ro layering cùng buổi (`Retinoid + AHA/BHA`, `Retinoid + Benzoyl Peroxide`), và nhận diện phân bổ khoa học Sáng/Tối (`Smart Split`).
- **Gemini AI Adapter & Circuit Breaker** (`src/lib/ai/provider.ts`, `src/lib/constants/ai-models.ts`): Tích hợp `@google/genai` (Gemini 3.8 Flash / Gemini 3.5 Flash / Gemini 4 Argon) kèm Zod output validation (AI không bao giờ được ghi đè kết luận của Rule Engine) và tự động fallback về mẫu giải thích tiếng Việt tất định khi chạy local/offline không cần API key.
- **Offline-First IndexedDB & Nghị định 13/2023/NĐ-CP** (`src/lib/storage/`): Định danh `UUIDv7`, cơ chế merge Guest-to-Cloud không mất dữ liệu, xuất toàn bộ dữ liệu JSON và xóa vĩnh viễn dữ liệu cá nhân (Hard Delete).
- **Phase B Cloud Artifacts**: Drizzle ORM (`drizzle.config.ts`, `src/db/schema.ts`, `src/db/index.ts`) đồng bộ với migration PostgreSQL/Supabase (`supabase/migrations/0001_init.sql` gồm `pgvector`, `pg_trgm` và Row-Level Security policies).

## 9 Module Chức Năng Chính + Admin Curation

1. `/onboarding` — Thiết lập hồ sơ da cá nhân hóa (Wizard 4 bước + 3 Persona mẫu)
2. `/` — Trang chủ cá nhân hóa (Home Dashboard)
3. `/scan` — Quét và nhận diện sản phẩm thông minh (Ảnh EXIF Strip / Barcode & Tìm tên / Dán INCI + Bước xác nhận User Confirmation Gate)
4. `/analysis/[id]` — Báo cáo phân tích sản phẩm cá nhân hóa (4 trạng thái + Độ tin cậy + Bằng chứng khoa học)
5. `/ingredients` & `/ingredients/[slug]` — Tra cứu 64 hoạt chất/thành phần INCI & Watchlist
6. `/routine` — Xây dựng chu trình chăm sóc da Sáng / Tối
7. `/routine` (Conflict Panel) — Kiểm tra xung đột giữa các sản phẩm theo buổi & tần suất
8. `/discover` — Khám phá 22 sản phẩm phổ biến tại Việt Nam thuộc 6 danh mục
9. `/profile` — Hồ sơ cá nhân, lịch sử quét, sản phẩm đã lưu, xuất JSON & xóa dữ liệu
10. `/admin/curation` — Hàng đợi duyệt báo lỗi (Feedback Queue) & thống kê Unknown Ingredients

## Lệnh phát triển & Kiểm thử

```bash
npm run dev          # Chạy server phát triển tại http://localhost:3000
npm run typecheck    # Kiểm tra kiểu TypeScript (tsc --noEmit)
npm run lint         # Kiểm tra ESLint
npx vitest run       # Chạy toàn bộ unit tests & Golden INCI eval suite
npm run build        # Build production
```
