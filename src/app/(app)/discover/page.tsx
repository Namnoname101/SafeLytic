"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { ProductStudioThumbnail } from "@/components/shared/product-studio-thumbnail";
import { VerdictBadge } from "@/components/shared/verdict-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { SafeLyticRepository } from "@/lib/storage/repository";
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

const DISCOVER_PAGE_SIZE = 24;

export default function DiscoverPage() {
  const { t, locale } = useT();
  const router = useRouter();
  const { profile, savedProducts, communityProducts } = useSafeLyticData();

  const [categoryFilter, setCategoryFilter] = useState<"all" | ProductCategory>(
    "all",
  );
  const [query, setQuery] = useState<string>("");
  const [visibleLimit, setVisibleLimit] = useState<number>(DISCOVER_PAGE_SIZE);

  const allProducts: Product[] = [
    ...communityProducts.filter(
      (cp) => !PRODUCTS_CATALOG.some((p) => p.barcode === cp.barcode),
    ),
    ...PRODUCTS_CATALOG,
  ];

  const filteredProducts = allProducts.filter((p) => {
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
  });

  const visibleProducts = filteredProducts.slice(0, visibleLimit);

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
    <div className="space-y-6">
      <Card radius="hero" className="bg-card/90 backdrop-blur-md">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              <Compass className="size-3.5" aria-hidden="true" />
              <span>
                {t("discover.catalogBadge", {
                  count: allProducts.length,
                })}
              </span>
            </Badge>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            {t("discover.title")}
          </h1>
          <CardDescription>{t("discover.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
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

          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setCategoryFilter(tab.key);
                  setVisibleLimit(DISCOVER_PAGE_SIZE);
                }}
                aria-pressed={categoryFilter === tab.key}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  categoryFilter === tab.key
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                {t(tab.labelKey as Parameters<typeof t>[0])}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {filteredProducts.length > 0 ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              {locale === "en" ? (
                <>
                  Showing{" "}
                  <strong className="text-foreground">
                    {visibleProducts.length}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-foreground">
                    {filteredProducts.length}
                  </strong>{" "}
                  verified products
                </>
              ) : (
                <>
                  Đang hiển thị{" "}
                  <strong className="text-foreground">
                    {visibleProducts.length}
                  </strong>{" "}
                  /{" "}
                  <strong className="text-foreground">
                    {filteredProducts.length}
                  </strong>{" "}
                  sản phẩm thật đã đối chiếu
                </>
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleProducts.map((product) => {
            const isBookmarked = savedProducts.some(
              (s) => s.productId === product.id,
            );
            const previewAssessment = evaluateCompatibility({
              productId: product.id,
              productName: product.name,
              brand: product.brand,
              applicationType: product.applicationType,
              rawInciText: product.rawInciText,
              formulaVersion: product.formulaVersion,
              profile,
            });

            const summary = getProductPlainSummary(product, locale);
            const fitNote = getDiscoverFitNote(
              previewAssessment,
              product,
              profile,
              locale,
            );
            const { Icon: FitIcon, textClass: fitTextClass } =
              FIT_VERDICT_STYLES[previewAssessment.verdict];

            return (
              <Card
                key={product.id}
                radius="default"
                className="group flex flex-col justify-between overflow-hidden bg-card transition-colors hover:border-primary/40"
              >
                <div>
                  <ProductStudioThumbnail
                    product={product}
                    badgeSlot={
                      <VerdictBadge
                        verdict={previewAssessment.verdict}
                        size="sm"
                      />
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

          {visibleLimit < filteredProducts.length && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setVisibleLimit((prev) => prev + DISCOVER_PAGE_SIZE)
                }
              >
                {locale === "en"
                  ? `Load ${Math.min(DISCOVER_PAGE_SIZE, filteredProducts.length - visibleLimit)} more products (${filteredProducts.length - visibleLimit} remaining)`
                  : `Xem thêm ${Math.min(DISCOVER_PAGE_SIZE, filteredProducts.length - visibleLimit)} sản phẩm (còn ${filteredProducts.length - visibleLimit})`}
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
