"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  Compass,
  HelpCircle,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { ProductStudioThumbnail } from "@/components/shared/product-studio-thumbnail";
import { VerdictBadge } from "@/components/shared/verdict-badge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import {
  getDiscoverFitNote,
  getProductPlainSummary,
} from "@/lib/data/product-summaries";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";
import { computeProductGoalMatch } from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory, Verdict } from "@/types/domain";

const FIT_VERDICT_STYLES: Record<
  Verdict,
  { Icon: typeof ShieldCheck; textClass: string }
> = {
  compatible: { Icon: ShieldCheck, textClass: "text-verdict-compatible-fg" },
  caution: { Icon: AlertTriangle, textClass: "text-verdict-caution-fg" },
  avoid: { Icon: ShieldAlert, textClass: "text-verdict-avoid-fg" },
  unknown: { Icon: HelpCircle, textClass: "text-verdict-unknown-fg" },
};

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
  const initialFit = searchParams.get("fit");
  const validInitialFit: FitFilter =
    initialFit === "compatible" ||
    initialFit === "caution" ||
    initialFit === "avoid"
      ? initialFit
      : "all";

  const { profile, savedProducts, communityProducts } = useSafeLyticData();

  const [categoryFilter, setCategoryFilter] = useState<"all" | ProductCategory>(
    "all",
  );
  const [fitFilterOverride, setFitFilterOverride] = useState<FitFilter | null>(
    null,
  );
  const fitFilter: FitFilter = fitFilterOverride ?? validInitialFit;
  const [query, setQuery] = useState<string>("");
  const [visibleLimit, setVisibleLimit] = useState<number>(DISCOVER_PAGE_SIZE);

  const allProducts: Product[] = [
    ...communityProducts.filter(
      (cp) => !PRODUCTS_CATALOG.some((p) => p.barcode === cp.barcode),
    ),
    ...PRODUCTS_CATALOG,
  ];

  const evaluatedProducts = allProducts
    .filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) {
        return false;
      }
      const q = query.toLowerCase().trim();
      if (!q) return true;
      const summary = getProductPlainSummary(p, locale);
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.rawInciText.toLowerCase().includes(q) ||
        summary.benefit.toLowerCase().includes(q) ||
        summary.highlights.some((h) => h.toLowerCase().includes(q))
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
      if (!profile || fitFilter === "all") return true;
      return assessment.verdict === fitFilter;
    });

  if (profile && fitFilter === "compatible") {
    evaluatedProducts.sort(
      (a, b) => (b.goalMatch.score ?? 0) - (a.goalMatch.score ?? 0),
    );
  }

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

  return (
    <div className="space-y-5">
      <FadeInUp>
        <Card radius="hero" className="bg-card/90 backdrop-blur-md">
          <CardHeader className="space-y-2 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="secondary">
                <Compass className="size-3.5" aria-hidden="true" />
                <span>
                  {t("discover.catalogBadge", {
                    count: allProducts.length,
                  })}
                </span>
              </Badge>
              {!profile && (
                <Link
                  href="/onboarding"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t("dashboard.noProfileCta")}</span>
                </Link>
              )}
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {t("discover.title")}
            </h1>
            <CardDescription>{t("discover.subtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                aria-label={t("discover.searchPlaceholder")}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(DISCOVER_PAGE_SIZE);
                }}
                placeholder={t("discover.searchPlaceholder")}
                className="pl-10"
              />
            </div>

            {/* Category filter row: single horizontal swipe row on mobile so first card fits above the fold */}
            <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(tab.key);
                    setVisibleLimit(DISCOVER_PAGE_SIZE);
                  }}
                  aria-pressed={categoryFilter === tab.key}
                  className={`min-h-9 shrink-0 rounded-full border px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    categoryFilter === tab.key
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {t(tab.labelKey as Parameters<typeof t>[0])}
                </button>
              ))}
            </div>

            {/* Personalized Compatibility Fit Filters when user has a profile */}
            {profile && (
              <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5">
                <span className="text-xs font-semibold text-muted-foreground mr-1">
                  Lọc theo da bạn:
                </span>
                {(
                  [
                    { key: "all", label: "Tất cả" },
                    { key: "compatible", label: "Hợp nhất với da tôi" },
                    { key: "caution", label: "Cần thận trọng" },
                    { key: "avoid", label: "Nên tránh" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setFitFilterOverride(item.key);
                      setVisibleLimit(DISCOVER_PAGE_SIZE);
                    }}
                    aria-pressed={fitFilter === item.key}
                    className={`min-h-8 rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      fitFilter === item.key
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </FadeInUp>

      {evaluatedProducts.length > 0 ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {locale === "en" ? (
                <>
                  Showing{" "}
                  <strong className="text-foreground">
                    {visibleEntries.length}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-foreground">
                    {evaluatedProducts.length}
                  </strong>{" "}
                  verified products
                </>
              ) : (
                <>
                  Đang hiển thị{" "}
                  <strong className="text-foreground">
                    {visibleEntries.length}
                  </strong>{" "}
                  /{" "}
                  <strong className="text-foreground">
                    {evaluatedProducts.length}
                  </strong>{" "}
                  sản phẩm thật đã đối chiếu
                </>
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleEntries.map(({ product, assessment, goalMatch }) => {
              const isBookmarked = savedProducts.some(
                (s) => s.productId === product.id,
              );
              const summary = getProductPlainSummary(product, locale);
              const fitNote = getDiscoverFitNote(
                assessment,
                product,
                profile,
                locale,
              );
              const { Icon: FitIcon, textClass: fitTextClass } =
                FIT_VERDICT_STYLES[assessment.verdict];

              return (
                <Card
                  key={product.id}
                  radius="default"
                  className="group flex flex-col justify-between overflow-hidden bg-card transition-all duration-200 hover:border-primary/40 hover:shadow-md"
                >
                  <div>
                    <ProductStudioThumbnail
                      product={product}
                      badgeSlot={
                        <div className="flex flex-col items-end gap-1">
                          <VerdictBadge verdict={assessment.verdict} size="sm" />
                          {profile && goalMatch.score !== null && (
                            <span className="rounded-full border border-border/80 bg-card/95 px-2 py-0.5 text-xs font-semibold text-foreground shadow-2xs backdrop-blur-xs">
                              {goalMatch.label}
                            </span>
                          )}
                        </div>
                      }
                    />

                    <CardHeader className="space-y-1.5 pb-2 pt-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                          {product.brand}
                        </p>
                        <span className="text-xs font-medium text-muted-foreground">
                          {t(`routine.categories.${product.category}`)} ·{" "}
                          {t("discover.ingredientCountTag", {
                            count: product.ingredients.length,
                          })}
                        </span>
                      </div>
                      <CardTitle className="text-base font-bold leading-snug">
                        {product.name}
                      </CardTitle>
                    </CardHeader>
                  </div>

                  <CardContent className="space-y-3 pt-0">
                    <p className="text-sm leading-relaxed text-foreground/85">
                      {summary.benefit}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {summary.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-muted px-2.5 py-0.5 font-medium text-foreground/85"
                        >
                          {item}
                        </span>
                      ))}
                      {product.originTag === "community" && (
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 font-medium text-secondary-foreground">
                          {locale === "en" ? "Community" : "Cộng đồng"}
                        </span>
                      )}
                      {product.originTag === "open_beauty_facts" && (
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 font-medium text-secondary-foreground">
                          Open Beauty Facts
                        </span>
                      )}
                    </div>

                    <div
                      className={`flex items-start gap-2 border-t border-border/50 pt-2.5 text-xs font-medium leading-snug ${fitTextClass}`}
                    >
                      <FitIcon
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{fitNote}</span>
                    </div>

                    <div className="flex items-center gap-2 pt-0.5">
                      <Button
                        type="button"
                        size="sm"
                        className="min-h-10 flex-1"
                        onClick={() => handleAnalyzeProduct(product)}
                      >
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        <span>{t("common.viewDetail")}</span>
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        className="min-h-10 shrink-0"
                        variant={isBookmarked ? "secondary" : "outline"}
                        onClick={() => handleToggleBookmark(product.id)}
                      >
                        {isBookmarked ? (
                          <BookmarkCheck
                            className="size-3.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Bookmark className="size-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isBookmarked
                            ? t("discover.bookmarked")
                            : t("discover.bookmark")}
                        </span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {visibleLimit < evaluatedProducts.length && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setVisibleLimit((prev) => prev + DISCOVER_PAGE_SIZE)
                }
              >
                {locale === "en"
                  ? `Load ${Math.min(DISCOVER_PAGE_SIZE, evaluatedProducts.length - visibleLimit)} more products (${evaluatedProducts.length - visibleLimit} remaining)`
                  : `Xem thêm ${Math.min(DISCOVER_PAGE_SIZE, evaluatedProducts.length - visibleLimit)} sản phẩm (còn ${evaluatedProducts.length - visibleLimit})`}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle>{t("discover.emptyTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setCategoryFilter("all");
                setFitFilterOverride("all");
                setQuery("");
              }}
            >
              {t("discover.resetFilters")}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense fallback={null}>
      <DiscoverContent />
    </Suspense>
  );
}
