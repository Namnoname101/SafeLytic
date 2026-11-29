"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Heart,
  MagnifyingGlass,
  Scales,
  X,
} from "@phosphor-icons/react";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { ProductStudioThumbnail } from "@/components/shared/product-studio-thumbnail";
import { REACTION_META } from "@/components/shared/skin-reaction-logger";
import { VerdictBadge } from "@/components/shared/verdict-badge";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import {
  getDiscoverFitNote,
  getProductPlainSummary,
} from "@/lib/data/product-summaries";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";
import {
  FREE_FROM_OPTIONS,
  matchesFreeFromFilters,
  type FreeFromFilterKey,
} from "@/lib/rules/product-comparison";
import { computeProductGoalMatch } from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types/domain";

const CATEGORY_TABS: Array<{ key: "all" | ProductCategory; labelKey: string }> =
  [
    { key: "all", labelKey: "discover.allCategories" },
    { key: "cleanser", labelKey: "routine.categories.cleanser" },
    { key: "toner", labelKey: "routine.categories.toner" },
    { key: "serum", labelKey: "routine.categories.serum" },
    { key: "treatment", labelKey: "routine.categories.treatment" },
    { key: "moisturizer", labelKey: "routine.categories.moisturizer" },
    { key: "sunscreen", labelKey: "routine.categories.sunscreen" },
  ];

type FitFilter = "all" | "compatible" | "caution" | "avoid";
const DISCOVER_PAGE_SIZE = 24;

function DiscoverContent() {
  const { t, locale } = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEn = locale === "en";

  const initialFit = searchParams.get("fit");
  const validInitialFit: FitFilter =
    initialFit === "compatible" ||
    initialFit === "caution" ||
    initialFit === "avoid"
      ? initialFit
      : "all";

  const { profile, savedProducts, communityProducts, reactionLogs } =
    useSafeLyticData();

  const [categoryFilter, setCategoryFilter] = useState<
    "all" | ProductCategory
  >("all");
  const [fitFilterOverride, setFitFilterOverride] = useState<FitFilter | null>(
    null,
  );
  const fitFilter: FitFilter = fitFilterOverride ?? validInitialFit;
  const [freeFromFilters, setFreeFromFilters] = useState<FreeFromFilterKey[]>(
    [],
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [query, setQuery] = useState<string>(
    () => searchParams.get("q") ?? "",
  );
  const [visibleLimit, setVisibleLimit] =
    useState<number>(DISCOVER_PAGE_SIZE);

  const savedSet = new Set(savedProducts.map((s) => s.productId));
  const combinedProducts: Product[] = [
    ...communityProducts,
    ...PRODUCTS_CATALOG,
  ];
  const productById = new Map(combinedProducts.map((p) => [p.id, p]));

  const latestReactionByProduct = new Map(
    reactionLogs
      .filter((r) => Boolean(r.productId))
      .map((r) => [r.productId!, r]),
  );

  const evaluatedProducts = combinedProducts
    .filter((product) => {
      if (categoryFilter !== "all" && product.category !== categoryFilter) {
        return false;
      }
      if (!matchesFreeFromFilters(product.rawInciText, freeFromFilters)) {
        return false;
      }
      if (!query.trim()) return true;
      const needle = query.trim().toLowerCase();
      return (
        product.name.toLowerCase().includes(needle) ||
        product.brand.toLowerCase().includes(needle) ||
        product.rawInciText.toLowerCase().includes(needle) ||
        product.ingredients.some((item) =>
          item.rawName.toLowerCase().includes(needle),
        )
      );
    })
    .map((product) => {
      const assessment = evaluateCompatibility({
        productId: product.id,
        productName: product.name,
        brand: product.brand,
        applicationType: product.applicationType,
        rawInciText: product.rawInciText,
        formulaVersion: product.formulaVersion,
        profile,
      });
      const goalMatch = computeProductGoalMatch(
        assessment,
        product,
        profile,
        locale,
      );
      return { product, assessment, goalMatch };
    })
    .filter(({ assessment }) => {
      if (fitFilter === "all") return true;
      return assessment.verdict === fitFilter;
    });

  const visibleEntries = evaluatedProducts.slice(0, visibleLimit);

  const handleAnalyzeProduct = async (product: Product) => {
    const snap = evaluateCompatibility({
      productId: product.id,
      productName: `${product.brand} — ${product.name}`,
      brand: product.brand,
      applicationType: product.applicationType,
      rawInciText: product.rawInciText,
      formulaVersion: product.formulaVersion,
      profile,
    });
    await SafeLyticRepository.saveAnalysis(snap);
    router.push(`/analysis/${snap.id}`);
  };

  const handleToggleBookmark = async (productId: string) => {
    await SafeLyticRepository.toggleSavedProduct(productId);
  };

  const toggleFreeFrom = (key: FreeFromFilterKey) => {
    setFreeFromFilters((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
    setVisibleLimit(DISCOVER_PAGE_SIZE);
  };

  const toggleComparePin = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 2) {
        return [prev[1], productId];
      }
      return [...prev, productId];
    });
  };

  const fitOptions: Array<{ key: FitFilter; label: string }> = [
    { key: "all", label: isEn ? "All" : "Tất cả" },
    { key: "compatible", label: isEn ? "Compatible" : "Hợp da" },
    { key: "caution", label: isEn ? "Caution" : "Cân nhắc" },
    { key: "avoid", label: isEn ? "Avoid" : "Nên tránh" },
  ];

  const compareHref =
    compareIds.length === 2
      ? `/compare?a=${encodeURIComponent(compareIds[0])}&b=${encodeURIComponent(compareIds[1])}`
      : `/compare?a=${encodeURIComponent(compareIds[0] ?? "")}`;

  return (
    <div className="space-y-8">
      {/* Unboxed Airy Editorial Header */}
      <FadeInUp>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                {t("discover.title")}
              </h1>
              <span className="whitespace-nowrap text-subtitle font-medium text-muted-foreground">
                {evaluatedProducts.length} {isEn ? "formulas" : "sản phẩm"}
              </span>
            </div>
            <p className="max-w-xl text-reading text-muted-foreground">
              {profile
                ? isEn
                  ? "Filtered against your personal skin sensitivities and goals. Tap any bottle to inspect its full INCI."
                  : "Đánh giá tự động theo hồ sơ da của bạn. Chạm trực tiếp vào sản phẩm để xem giải mã thành phần."
                : isEn
                  ? "Tap any bottle for full EU CosIng analysis, or set your 4-tap skin profile first."
                  : "Chạm vào bất kỳ lọ sản phẩm nào để xem giải mã bảng thành phần EU CosIng."}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Link
              href="/compare"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-card/80 px-4 py-2 text-chip font-medium text-foreground transition-colors hover:border-primary/45"
            >
              <Scales className="size-3.5 text-primary" weight="regular" aria-hidden="true" />
              <span>{isEn ? "Compare" : "So sánh"}</span>
            </Link>
            {!profile && (
              <Link
                href="/onboarding"
                className="inline-flex min-h-11 items-center rounded-full border border-border bg-card/80 px-4 py-2 text-chip font-medium text-foreground transition-colors hover:border-primary/45"
              >
                {isEn ? "Set 4-tap skin profile" : "Khảo sát da (4 chạm)"}
              </Link>
            )}
            <Link
              href="/scan"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-chip font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              <Aperture className="size-3.5" weight="regular" aria-hidden="true" />
              <span>{t("nav.scan")}</span>
            </Link>
          </div>
        </div>
      </FadeInUp>

      {/* Clean Search Underline + Category / Fit / Free-From Filter Strips */}
      <div className="space-y-4">
        <div
          data-tour="discover-search"
          className="flex items-center gap-2.5 border-b border-border/80 pb-2.5 transition-colors focus-within:border-primary"
        >
          <MagnifyingGlass
            className="size-4.5 shrink-0 text-muted-foreground"
            weight="light"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleLimit(DISCOVER_PAGE_SIZE);
            }}
            placeholder={t("discover.searchPlaceholder")}
            aria-label={t("discover.searchPlaceholder")}
            className="min-h-11 w-full bg-transparent text-reading text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Categories */}
          <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 md:flex-wrap">
            {CATEGORY_TABS.map((cat) => {
              const active = categoryFilter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(cat.key);
                    setVisibleLimit(DISCOVER_PAGE_SIZE);
                  }}
                  className={cn(
                    "min-h-11 shrink-0 rounded-full px-3.5 py-1.5 text-chip font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-foreground text-background"
                      : "bg-card/70 text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {t(cat.labelKey as Parameters<typeof t>[0])}
                </button>
              );
            })}
          </div>

          {/* Compatibility Filter Pills */}
          <div className="flex shrink-0 items-center gap-1 rounded-full border border-border/75 bg-card/65 p-1">
            {fitOptions.map((opt) => {
              const active = fitFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setFitFilterOverride(opt.key);
                    setVisibleLimit(DISCOVER_PAGE_SIZE);
                  }}
                  className={cn(
                    "min-h-11 rounded-full px-3 py-1 text-chip font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1-Tap Free-From Sensitive Skin Filters */}
        <div
          data-tour="discover-freefrom"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 md:flex-wrap"
        >
          <span className="shrink-0 text-eyebrow font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {isEn ? "Free from:" : "Lọc nhanh:"}
          </span>
          {FREE_FROM_OPTIONS.map((opt) => {
            const active = freeFromFilters.includes(opt.key);
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleFreeFrom(opt.key)}
                className={cn(
                  "min-h-11 shrink-0 rounded-full border px-3 py-1 text-chip font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary/12 text-primary"
                    : "border-border/70 bg-background/70 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {isEn ? opt.labelEn : opt.labelVi}
              </button>
            );
          })}
          {freeFromFilters.length > 0 && (
            <button
              type="button"
              onClick={() => setFreeFromFilters([])}
              className="min-h-11 shrink-0 text-chip text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {isEn ? "Clear" : "Bỏ lọc"}
            </button>
          )}
        </div>
      </div>

      {/* Serene Minimalist Product Gallery */}
      {visibleEntries.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleEntries.map(({ product, assessment, goalMatch }, index) => {
              const isSaved = savedSet.has(product.id);
              const isCompared = compareIds.includes(product.id);
              const plainSummary = getProductPlainSummary(product, locale);
              const fitNote = profile
                ? getDiscoverFitNote(assessment, product, profile, locale)
                : plainSummary.benefit;
              const reaction = latestReactionByProduct.get(product.id);

              return (
                <article
                  key={product.id}
                  data-tour={index === 0 ? "discover-first-card" : undefined}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-[24px] border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(24,44,35,0.14)]",
                    isCompared
                      ? "border-primary ring-2 ring-primary/25"
                      : "border-border/65 hover:border-primary/35",
                  )}
                >
                  {/* Floating Heart Save + Compare Pin Toggles */}
                  <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={
                        isSaved
                          ? t("discover.bookmarked")
                          : t("discover.bookmark")
                      }
                      onClick={() => handleToggleBookmark(product.id)}
                      className={cn(
                        "inline-flex size-11 items-center justify-center rounded-full border bg-background/85 backdrop-blur-sm transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSaved
                          ? "border-rose-300/80 text-rose-600"
                          : "border-border/70 text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <Heart
                        className="size-4"
                        weight={isSaved ? "fill" : "light"}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      aria-label={
                        isCompared
                          ? isEn
                            ? `Remove ${product.name} from compare`
                            : `Bỏ so sánh ${product.name}`
                          : isEn
                            ? `Compare ${product.name}`
                            : `Chọn so sánh ${product.name}`
                      }
                      aria-pressed={isCompared}
                      onClick={() => toggleComparePin(product.id)}
                      className={cn(
                        "inline-flex size-11 items-center justify-center rounded-full border backdrop-blur-sm transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isCompared
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : "border-border/70 bg-background/85 text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <Scales
                        className="size-4"
                        weight={isCompared ? "fill" : "light"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Entire Card Click Target */}
                  <button
                    type="button"
                    onClick={() => handleAnalyzeProduct(product)}
                    className="flex flex-1 flex-col bg-card text-card-foreground text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[24px]"
                  >
                    <ProductStudioThumbnail
                      product={product}
                      badgeSlot={
                        <VerdictBadge verdict={assessment.verdict} size="sm" />
                      }
                    />

                    <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                      <div className="space-y-1.5">
                        <p className="text-eyebrow font-medium uppercase tracking-[0.08em] text-muted-foreground">
                          {product.brand} ·{" "}
                          {t(
                            `routine.categories.${product.category}` as Parameters<
                              typeof t
                            >[0],
                          )}
                        </p>
                        <h2 className="font-display text-label font-medium leading-snug tracking-tight text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                          {product.name}
                        </h2>
                        <p className="text-subtitle text-muted-foreground line-clamp-2">
                          {fitNote}
                        </p>
                        {reaction && (
                          <p className="pt-0.5 text-subtitle font-medium text-primary">
                            {isEn ? "Skin log:" : "Nhật ký da:"}{" "}
                            {isEn
                              ? REACTION_META[reaction.status].labelEn
                              : REACTION_META[reaction.status].labelVi}{" "}
                            ({isEn ? `Day ${reaction.dayCount}` : `Ngày ${reaction.dayCount}`})
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 text-subtitle text-muted-foreground">
                        <span className="truncate pr-2">
                          {profile && goalMatch.score !== null
                            ? goalMatch.label
                            : plainSummary.highlights[0]}
                        </span>
                        <ArrowUpRight
                          className="size-4 shrink-0 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          weight="light"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          {evaluatedProducts.length > visibleLimit && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((n) => n + DISCOVER_PAGE_SIZE)}
                className="min-h-11 rounded-full border border-border bg-card px-6 py-2.5 text-chip font-medium text-foreground transition-colors hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isEn
                  ? `Load more (${evaluatedProducts.length - visibleLimit} remaining)`
                  : `Xem thêm (${evaluatedProducts.length - visibleLimit} sản phẩm nữa)`}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-[24px] border border-border/70 bg-card/70 px-6 py-12 text-center space-y-3">
          <p className="font-display text-title font-medium text-foreground">
            {t("discover.emptyTitle")}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("all");
              setFitFilterOverride("all");
              setFreeFromFilters([]);
              setQuery("");
            }}
            className="min-h-11 text-chip font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("discover.resetFilters")}
          </button>
        </div>
      )}

      {/* Floating Comparison Bar when 1-2 products are pinned */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-20 left-1/2 z-30 flex w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-border/80 bg-card/95 px-4 py-2.5 shadow-xl backdrop-blur-xl md:bottom-6">
          <div className="flex min-w-0 items-center gap-2 text-subtitle">
            <Scales className="size-4 shrink-0 text-primary" weight="regular" aria-hidden="true" />
            <span className="truncate font-medium text-foreground">
              {compareIds.length === 1
                ? `${productById.get(compareIds[0])?.name ?? "1"} · ${
                    isEn ? "pick 1 more" : "chọn thêm 1 lọ"
                  }`
                : `${productById.get(compareIds[0])?.name ?? ""} vs ${
                    productById.get(compareIds[1])?.name ?? ""
                  }`}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              href={compareHref}
              className="inline-flex min-h-11 items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-chip font-semibold text-primary-foreground shadow-xs"
            >
              <span>{isEn ? "Compare" : "So sánh"}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              aria-label={isEn ? "Clear compare selection" : "Bỏ chọn so sánh"}
              onClick={() => setCompareIds([])}
              className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-reading text-muted-foreground">
          ...
        </div>
      }
    >
      <DiscoverContent />
    </Suspense>
  );
}
