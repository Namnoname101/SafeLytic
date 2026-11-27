"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  BookmarkCheck,
  Database,
  ExternalLink,
  FlaskConical,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import { useT } from "@/lib/i18n/use-t";
import {
  evaluateIngredientFitForProfile,
  formatActiveGroupBadge,
} from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { ActiveGroup, Ingredient } from "@/types/domain";

const GROUP_FILTERS: Array<{ key: "all" | ActiveGroup; label: string }> = [
  { key: "all", label: `Tất cả (${INGREDIENTS_KB.length})` },
  { key: "niacinamide", label: "Niacinamide" },
  { key: "bha", label: "BHA / LHA" },
  { key: "aha", label: "AHA" },
  { key: "retinoid", label: "Retinoid" },
  { key: "vitamin_c", label: "Vitamin C" },
  { key: "soothing", label: "Làm dịu / Cica / B5" },
  { key: "humectant", label: "Cấp ẩm (HA / Glycerin)" },
  { key: "emollient", label: "Làm mềm / Khóa ẩm" },
  { key: "surfactant", label: "Làm sạch / Nhũ hóa" },
  { key: "uv_filter", label: "Màng lọc UV" },
  { key: "fragrance", label: "Hương liệu" },
  { key: "alcohol", label: "Cồn khô" },
  { key: "preservative", label: "Chất bảo quản" },
];

interface CosIngRemoteEntry {
  ref: string;
  inciName: string;
  casNo: string;
  ecNo: string;
  functions: string;
  restriction: string;
  description: string;
  cosingUrl: string;
}

const INGREDIENTS_PAGE_SIZE = 36;

function SegmentMeter({
  value,
  max,
  tone,
  label,
}: {
  value: number;
  max: number;
  tone: "safe" | "warn" | "danger";
  label: string;
}) {
  const fillClass =
    tone === "danger"
      ? "bg-destructive"
      : tone === "warn"
        ? "bg-verdict-caution-border"
        : "bg-primary";

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-semibold text-foreground">
          {value}/{max}
        </span>
      </div>
      <div
        className="grid grid-cols-5 gap-1"
        role="img"
        aria-label={`${label}: ${value} trên ${max}`}
      >
        {Array.from({ length: max }).map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full ${
              idx < value ? fillClass : "bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function IngredientsListContent() {
  const { t, locale } = useT();
  const { profile } = useSafeLyticData();
  const searchParams = useSearchParams();
  const initialParamQ = searchParams.get("q")?.trim() ?? "";

  const [queryInput, setQueryInput] = useState<string | null>(null);
  const query = queryInput ?? initialParamQ;
  const [groupFilter, setGroupFilter] = useState<"all" | ActiveGroup>("all");
  const [profileFitFilter, setProfileFitFilter] = useState<
    "all" | "seek" | "risk"
  >("all");
  const [visibleLimit, setVisibleLimit] = useState<number>(INGREDIENTS_PAGE_SIZE);
  const [cosingRemoteState, setCosingRemoteState] = useState<{
    query: string;
    hits: CosIngRemoteEntry[];
    loading: boolean;
  }>({ query: "", hits: [], loading: false });
  const [cosingTotalCount, setCosingTotalCount] = useState<number>(30080);

  const filtered = INGREDIENTS_KB.filter((ing) => {
    if (groupFilter !== "all" && ing.activeGroup !== groupFilter) {
      return false;
    }
    if (profile && profileFitFilter !== "all") {
      const fit = evaluateIngredientFitForProfile(ing, profile, locale);
      if (profileFitFilter === "seek" && fit.tier !== "seek") return false;
      if (
        profileFitFilter === "risk" &&
        fit.tier !== "avoid" &&
        fit.tier !== "caution"
      ) {
        return false;
      }
    }
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      ing.inciName.toLowerCase().includes(q) ||
      ing.viName.toLowerCase().includes(q) ||
      ing.category.toLowerCase().includes(q) ||
      ing.aliases.some((a) => a.toLowerCase().includes(q))
    );
  });

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setCosingRemoteState((prev) => ({
        query: trimmed,
        hits: prev.query === trimmed ? prev.hits : [],
        loading: true,
      }));
      try {
        const res = await fetch(
          `/api/cosing?q=${encodeURIComponent(trimmed)}&limit=18`,
          { signal: controller.signal },
        );
        if (!res.ok) {
          setCosingRemoteState({ query: trimmed, hits: [], loading: false });
          return;
        }
        const data = (await res.json()) as {
          totalRegistryCount?: number;
          results?: CosIngRemoteEntry[];
        };
        if (typeof data.totalRegistryCount === "number") {
          setCosingTotalCount(data.totalRegistryCount);
        }
        setCosingRemoteState({
          query: trimmed,
          hits: data.results ?? [],
          loading: false,
        });
      } catch {
        setCosingRemoteState((prev) => ({
          query: trimmed,
          hits: prev.query === trimmed ? prev.hits : [],
          loading: false,
        }));
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const trimmedQuery = query.trim();
  const isSearchingRegistry =
    trimmedQuery.length >= 2 && cosingRemoteState.query !== trimmedQuery && cosingRemoteState.loading;
  const activeRemoteHits =
    trimmedQuery.length >= 2 && cosingRemoteState.query === trimmedQuery
      ? cosingRemoteState.hits
      : [];

  const localInciSet = new Set(
    filtered.map((item) => item.inciName.toLowerCase()),
  );
  const filteredRemoteHits = activeRemoteHits.filter(
    (entry) => !localInciSet.has(entry.inciName.toLowerCase()),
  );
  const visibleIngredients = filtered.slice(0, visibleLimit);

  const handleToggleWatchlist = async (ing: Ingredient) => {
    await SafeLyticRepository.toggleWatchlistIngredient(ing.id);
  };

  return (
    <div className="space-y-6">
      <FadeInUp>
        <Card radius="hero" className="bg-card/90 backdrop-blur-md">
          <CardHeader className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  <FlaskConical className="size-3.5" aria-hidden="true" />
                  <span>{INGREDIENTS_KB.length} thành phần chuyên sâu</span>
                </Badge>
                <Badge variant="outline">
                  <Database className="size-3.5" aria-hidden="true" />
                  <span>
                    {cosingTotalCount.toLocaleString("en-US")} dữ liệu EU CosIng
                  </span>
                </Badge>
              </div>
              {!profile && (
                <Link
                  href="/onboarding"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                  )}
                >
                  <span>Khảo sát da để xem chất hợp</span>
                </Link>
              )}
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {t("ingredients.title")}
            </h1>
            <CardDescription>{t("ingredients.subtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                aria-label={t("ingredients.searchPlaceholder")}
                value={query}
                onChange={(e) => {
                  setQueryInput(e.target.value);
                  setVisibleLimit(INGREDIENTS_PAGE_SIZE);
                }}
                placeholder={t("ingredients.searchPlaceholder")}
                className="pl-10"
              />
            </div>

            {profile && (
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-primary/20 bg-secondary/35 p-2.5">
                <span className="text-xs font-semibold text-foreground mr-1">
                  Lọc theo hồ sơ da của bạn:
                </span>
                {(
                  [
                    { key: "all", label: "Tất cả thành phần" },
                    { key: "seek", label: "Nên ưu tiên tìm" },
                    { key: "risk", label: "Cần tránh / Thận trọng" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setProfileFitFilter(item.key);
                      setVisibleLimit(INGREDIENTS_PAGE_SIZE);
                    }}
                    aria-pressed={profileFitFilter === item.key}
                    className={`min-h-8 rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      profileFitFilter === item.key
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {GROUP_FILTERS.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => {
                    setGroupFilter(g.key);
                    setVisibleLimit(INGREDIENTS_PAGE_SIZE);
                  }}
                  aria-pressed={groupFilter === g.key}
                  className={`min-h-9 shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    groupFilter === g.key
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </FadeInUp>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          Đang hiển thị{" "}
          <strong className="text-foreground">{visibleIngredients.length}</strong>{" "}
          / <strong className="text-foreground">{filtered.length}</strong> hoạt
          chất phù hợp (trong {INGREDIENTS_KB.length} chất phân tích chuyên sâu)
        </span>
        {query.trim().length >= 2 && (
          <span className="font-mono">
            {isSearchingRegistry
              ? "Đang tra 30.080 mục EU CosIng..."
              : `+${filteredRemoteHits.length} mục mở rộng từ EU CosIng`}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {visibleIngredients.map((ing) => {
          const inWatchlist =
            profile?.watchlistIngredientIds.includes(ing.id) ?? false;
          const inAllergy =
            profile?.allergies.some((a) => a.matchedIngredientId === ing.id) ??
            false;
          const fit = evaluateIngredientFitForProfile(ing, profile, locale);

          const irritationScore =
            ing.irritationLevel === "high"
              ? 5
              : ing.irritationLevel === "moderate"
                ? 3
                : 1;
          const irritationTone =
            ing.irritationLevel === "high"
              ? "danger"
              : ing.irritationLevel === "moderate"
                ? "warn"
                : "safe";

          return (
            <Card
              key={ing.id}
              radius="default"
              soft
              className="flex flex-col justify-between bg-card-soft/90 backdrop-blur-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              <CardHeader className="pb-2 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/ingredients/${ing.slug}`}
                      className="font-display text-base font-bold text-foreground hover:text-primary hover:underline"
                    >
                      {ing.inciName}
                    </Link>
                    <p className="text-xs font-medium text-muted-foreground">
                      {ing.viName}
                    </p>
                  </div>
                  <Badge variant="outline">
                    {formatActiveGroupBadge(ing.activeGroup, locale)}
                  </Badge>
                </div>

                {inAllergy ? (
                  <span className="inline-flex w-fit items-center gap-1 rounded-full border border-verdict-avoid-border bg-verdict-avoid-bg px-2.5 py-0.5 text-xs font-semibold text-verdict-avoid-fg">
                    <ShieldAlert className="size-3" aria-hidden="true" />
                    <span>Khớp dị ứng hồ sơ</span>
                  </span>
                ) : fit.tier !== "neutral" && fit.label ? (
                  <span
                    className={`inline-flex w-fit items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      fit.tier === "seek"
                        ? "border-verdict-compatible-border bg-verdict-compatible-bg text-verdict-compatible-fg"
                        : fit.tier === "caution"
                          ? "border-verdict-caution-border bg-verdict-caution-bg text-verdict-caution-fg"
                          : "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg"
                    }`}
                  >
                    <span>{fit.label}</span>
                  </span>
                ) : null}
              </CardHeader>

              <CardContent className="space-y-3 pt-1">
                <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border/70 bg-card/85 p-3">
                  <SegmentMeter
                    value={irritationScore}
                    max={5}
                    tone={irritationTone}
                    label="Nguy cơ kích ứng"
                  />
                  <SegmentMeter
                    value={ing.comedogenicRating}
                    max={5}
                    tone={ing.comedogenicRating >= 4 ? "warn" : "safe"}
                    label="Gây bít tắc"
                  />
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                  {ing.evidenceSummary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Link
                    href={`/ingredients/${ing.slug}`}
                    className="inline-flex min-h-9 items-center gap-1 font-mono text-xs font-semibold text-primary hover:underline"
                  >
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    <span>
                      {t("common.viewDetail")} • {ing.sources[0]?.source}
                    </span>
                  </Link>

                  <Button
                    type="button"
                    size="sm"
                    variant={inWatchlist ? "secondary" : "outline"}
                    onClick={() => handleToggleWatchlist(ing)}
                  >
                    {inWatchlist ? (
                      <BookmarkCheck className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Bookmark className="size-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {inWatchlist
                        ? t("ingredients.watchlistAdded")
                        : t("ingredients.watchlistAdd")}
                    </span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {visibleLimit < filtered.length && (
        <div className="flex justify-center pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setVisibleLimit((prev) => prev + INGREDIENTS_PAGE_SIZE)
            }
          >
            Xem thêm{" "}
            {Math.min(INGREDIENTS_PAGE_SIZE, filtered.length - visibleLimit)}{" "}
            thành phần (còn {filtered.length - visibleLimit})
          </Button>
        </div>
      )}

      {query.trim().length >= 2 && filteredRemoteHits.length > 0 && (
        <div className="space-y-3 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-foreground">
                Mở rộng từ Cơ sở dữ liệu EU Commission CosIng (30.080 chất)
              </h2>
              <p className="text-xs text-muted-foreground">
                Dữ liệu tra cứu gốc theo số tham chiếu Ref, CAS, EC và Phụ lục
                (Annex) của Ủy ban Châu Âu.
              </p>
            </div>
            <Badge variant="outline" className="font-mono">
              EU CosIng Inventory v2
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredRemoteHits.map((entry) => (
              <Card
                key={entry.ref}
                radius="default"
                soft
                className="flex flex-col justify-between bg-card/85"
              >
                <CardHeader className="pb-2 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {entry.inciName}
                    </h3>
                    <Badge variant="outline" className="font-mono text-xs">
                      Ref #{entry.ref}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-xs font-mono text-muted-foreground">
                    {entry.casNo && <span>CAS: {entry.casNo}</span>}
                    {entry.ecNo && <span>• EC: {entry.ecNo}</span>}
                    {entry.restriction && (
                      <Badge variant="secondary" className="text-xs">
                        Annex {entry.restriction}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2.5 pt-0 text-xs text-muted-foreground">
                  {entry.functions && (
                    <p className="font-medium text-foreground/90">
                      Công dụng: {entry.functions}
                    </p>
                  )}
                  {entry.description && (
                    <p className="line-clamp-2">{entry.description}</p>
                  )}
                  <a
                    href={entry.cosingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-primary hover:underline"
                  >
                    <span>Xem hồ sơ EU CosIng</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function IngredientsListPage() {
  return (
    <Suspense fallback={null}>
      <IngredientsListContent />
    </Suspense>
  );
}
