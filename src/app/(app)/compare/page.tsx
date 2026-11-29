"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowsLeftRight,
  ArrowUpRight,
  CheckCircle,
  Leaf,
  Prohibit,
  Scales,
  WarningCircle,
} from "@phosphor-icons/react";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { ProductMiniThumb } from "@/components/shared/product-mini-thumb";
import { VerdictBadge } from "@/components/shared/verdict-badge";
import { Button } from "@/components/ui/button";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import {
  compareTwoProducts,
  FREE_FROM_OPTIONS,
} from "@/lib/rules/product-comparison";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/domain";

function CompareContent() {
  const { t, locale } = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile, communityProducts } = useSafeLyticData();
  const isEn = locale === "en";

  const combinedProducts: Product[] = useMemo(
    () => [...communityProducts, ...PRODUCTS_CATALOG],
    [communityProducts],
  );

  const paramA = searchParams.get("a");
  const paramB = searchParams.get("b");

  const defaultA =
    combinedProducts.find((p) => p.id === paramA)?.id ??
    combinedProducts[0]?.id ??
    "";
  const defaultB =
    combinedProducts.find((p) => p.id === paramB && p.id !== defaultA)?.id ??
    combinedProducts.find((p) => p.id !== defaultA)?.id ??
    "";

  const [selectedA, setSelectedA] = useState<string>(defaultA);
  const [selectedB, setSelectedB] = useState<string>(defaultB);

  const productA =
    combinedProducts.find((p) => p.id === selectedA) ?? combinedProducts[0];
  const productB =
    combinedProducts.find((p) => p.id === selectedB) ??
    combinedProducts.find((p) => p.id !== productA?.id) ??
    combinedProducts[0];

  const comparison = useMemo(() => {
    if (!productA || !productB) return null;
    return compareTwoProducts(productA, productB, profile, locale);
  }, [productA, productB, profile, locale]);

  const handleOpenFullAnalysis = async (product: Product) => {
    const snap =
      comparison?.left.product.id === product.id
        ? comparison.left.snapshot
        : comparison?.right.product.id === product.id
          ? comparison.right.snapshot
          : null;
    if (!snap) return;
    await SafeLyticRepository.saveAnalysis(snap);
    router.push(`/analysis/${snap.id}`);
  };

  if (!comparison) {
    return null;
  }

  const sides = [
    { key: "left", data: comparison.left },
    { key: "right", data: comparison.right },
  ] as const;

  return (
    <div className="space-y-8">
      {/* Unboxed Editorial Header */}
      <FadeInUp>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Link
              href="/discover"
              className="inline-flex min-h-11 items-center gap-1.5 text-subtitle font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>{isEn ? "Back to gallery" : "Quay lại Khám phá"}</span>
            </Link>
            <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {isEn ? "Compare Formulas Side-by-Side" : "So sánh công thức song song"}
            </h1>
            <p className="max-w-2xl text-reading text-muted-foreground">
              {isEn
                ? "Put any two bottles next to each other to inspect shared ingredients, irritants, and match against your skin profile."
                : "Đặt hai sản phẩm cạnh nhau để đối chiếu nhanh hoạt chất có lợi, thành phần dễ kích ứng và độ hợp hồ sơ da."}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11 w-fit rounded-full"
            onClick={() => {
              const prevA = productA.id;
              const prevB = productB.id;
              setSelectedA(prevB);
              setSelectedB(prevA);
            }}
          >
            <ArrowsLeftRight className="size-4" aria-hidden="true" />
            <span>{isEn ? "Swap A / B" : "Đổi vị trí A / B"}</span>
          </Button>
        </div>
      </FadeInUp>

      {/* Selector Strip */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <label className="block space-y-1.5 rounded-2xl border border-border/75 bg-card/80 p-4">
          <span className="flex items-center gap-1.5 text-eyebrow font-semibold uppercase tracking-[0.08em] text-primary">
            <Scales className="size-3.5" weight="regular" aria-hidden="true" />
            <span>{isEn ? "Product A" : "Sản phẩm A"}</span>
          </span>
          <select
            aria-label={isEn ? "Select product A" : "Chọn sản phẩm A"}
            value={productA.id}
            onChange={(e) => setSelectedA(e.target.value)}
            className="w-full rounded-xl border border-border bg-background min-h-11 px-3 py-2 text-reading text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {combinedProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand} — {p.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5 rounded-2xl border border-border/75 bg-card/80 p-4">
          <span className="flex items-center gap-1.5 text-eyebrow font-semibold uppercase tracking-[0.08em] text-primary">
            <Scales className="size-3.5" weight="regular" aria-hidden="true" />
            <span>{isEn ? "Product B" : "Sản phẩm B"}</span>
          </span>
          <select
            aria-label={isEn ? "Select product B" : "Chọn sản phẩm B"}
            value={productB.id}
            onChange={(e) => setSelectedB(e.target.value)}
            className="w-full rounded-xl border border-border bg-background min-h-11 px-3 py-2 text-reading text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {combinedProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand} — {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Key Contrasts & Shared Ingredients Summary */}
      <section className="rounded-[24px] border border-border/70 bg-card/75 p-5 sm:p-6 space-y-4">
        <div className="space-y-2">
          <h2 className="font-display text-title font-medium text-foreground">
            {isEn ? "Key Formula Differences" : "Điểm khác biệt đáng chú ý"}
          </h2>
          <ul className="space-y-1.5 text-reading text-foreground/90">
            {comparison.highlights.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Leaf
                  className="mt-1 size-3.5 shrink-0 text-primary"
                  weight="regular"
                  aria-hidden="true"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {comparison.sharedIngredients.length > 0 && (
          <div className="space-y-2 border-t border-border/60 pt-4">
            <p className="text-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {isEn
                ? `Shared INCI Ingredients (${comparison.sharedIngredients.length})`
                : `Thành phần dùng chung (${comparison.sharedIngredients.length} chất)`}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {comparison.sharedIngredients.slice(0, 12).map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-border/80 bg-background/80 px-3 py-1 text-chip text-foreground/85"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {sides.map(({ key, data }) => {
          const {
            product,
            snapshot,
            goalMatch,
            freeFrom,
            benefitActives,
            cautionOrAvoidNames,
          } = data;
          const freeFromBadges = [
            {
              key: "no_fragrance",
              ok: !freeFrom.hasFragrance,
              label: isEn ? FREE_FROM_OPTIONS[0].labelEn : FREE_FROM_OPTIONS[0].labelVi,
            },
            {
              key: "no_alcohol",
              ok: !freeFrom.hasDryingAlcohol,
              label: isEn ? FREE_FROM_OPTIONS[1].labelEn : FREE_FROM_OPTIONS[1].labelVi,
            },
            {
              key: "no_sulfate",
              ok: !freeFrom.hasHarshSulfate,
              label: isEn ? FREE_FROM_OPTIONS[2].labelEn : FREE_FROM_OPTIONS[2].labelVi,
            },
            {
              key: "no_paraben",
              ok: !freeFrom.hasParaben,
              label: isEn ? FREE_FROM_OPTIONS[3].labelEn : FREE_FROM_OPTIONS[3].labelVi,
            },
          ];

          return (
            <article
              key={key}
              className="flex flex-col justify-between rounded-[26px] border border-border/75 bg-card p-5 sm:p-6 space-y-5"
            >
              <div className="space-y-5">
                {/* Identity Row */}
                <div className="flex items-start gap-4">
                  <ProductMiniThumb
                    product={product}
                    alt={`${product.brand} ${product.name}`}
                    size="lg"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-eyebrow font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {product.brand} ·{" "}
                      {product.applicationType === "rinse_off"
                        ? t("common.rinseOff")
                        : t("common.leaveOn")}
                    </p>
                    <h2 className="font-display text-label font-semibold leading-snug text-foreground">
                      {product.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <VerdictBadge verdict={snapshot.verdict} size="sm" />
                      {profile && goalMatch.score !== null && (
                        <span className="rounded-full border border-border/80 bg-card-soft px-2.5 py-0.5 text-chip font-medium text-foreground">
                          {goalMatch.label}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Free-From Matrix */}
                <div className="space-y-2">
                  <p className="text-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    {isEn ? "Clean Formula Check" : "Sàng lọc nhanh"}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {freeFromBadges.map((item) => (
                      <div
                        key={item.key}
                        className={cn(
                          "flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-chip",
                          item.ok
                            ? "border-verdict-compatible-border/60 bg-verdict-compatible-bg/35 text-verdict-compatible-fg"
                            : "border-verdict-caution-border/60 bg-verdict-caution-bg/35 text-verdict-caution-fg",
                        )}
                      >
                        {item.ok ? (
                          <CheckCircle className="size-3.5 shrink-0" weight="regular" />
                        ) : (
                          <Prohibit className="size-3.5 shrink-0" weight="regular" />
                        )}
                        <span className="truncate font-medium">
                          {item.ok
                            ? item.label
                            : isEn
                              ? `Contains ${item.label.replace("-free", "")}`
                              : `Có ${item.label.replace("Không ", "")}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Beneficial Actives vs Flagged Triggers */}
                <div className="space-y-3 border-t border-border/55 pt-4 text-subtitle">
                  <div>
                    <p className="font-semibold text-foreground">
                      {isEn ? "Beneficial actives" : "Hoạt chất hỗ trợ"} (
                      {benefitActives.length})
                    </p>
                    {benefitActives.length > 0 ? (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {benefitActives.slice(0, 6).map((name) => (
                          <span
                            key={name}
                            className="rounded-full border border-verdict-compatible-border/60 bg-verdict-compatible-bg/45 px-2.5 py-0.5 text-chip font-medium text-verdict-compatible-fg"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-muted-foreground">
                        {isEn
                          ? "Basic cleansing/moisturizing base."
                          : "Công thức nền dịu nhẹ cơ bản."}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="font-semibold text-foreground">
                      {isEn ? "Watchpoints / Irritants" : "Điểm cần lưu ý / tránh"} (
                      {cautionOrAvoidNames.length})
                    </p>
                    {cautionOrAvoidNames.length > 0 ? (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {cautionOrAvoidNames.map((name) => (
                          <span
                            key={name}
                            className="inline-flex items-center gap-1 rounded-full border border-verdict-avoid-border/60 bg-verdict-avoid-bg/50 px-2.5 py-0.5 text-chip font-medium text-verdict-avoid-fg"
                          >
                            <WarningCircle className="size-3" />
                            <span>{name}</span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-verdict-compatible-fg">
                        {isEn
                          ? "No conflict flagged for your profile."
                          : "Không phát hiện chất xung đột với hồ sơ hiện tại."}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full rounded-full"
                  onClick={() => handleOpenFullAnalysis(product)}
                >
                  <span>
                    {isEn ? "Open full INCI breakdown" : "Xem giải mã đầy đủ"}
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-reading text-muted-foreground">
          ...
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
