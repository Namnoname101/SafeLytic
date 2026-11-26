"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  BookmarkCheck,
  FlaskConical,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { SafeLyticRepository } from "@/lib/storage/repository";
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
  { key: "uv_filter", label: "Màng lọc UV" },
  { key: "fragrance", label: "Hương liệu" },
  { key: "alcohol", label: "Cồn khô" },
  { key: "preservative", label: "Chất bảo quản" },
];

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

export default function IngredientsListPage() {
  const { t } = useT();
  const { profile } = useSafeLyticData();

  const [query, setQuery] = useState<string>("");
  const [groupFilter, setGroupFilter] = useState<"all" | ActiveGroup>("all");

  const filtered = INGREDIENTS_KB.filter((ing) => {
    if (groupFilter !== "all" && ing.activeGroup !== groupFilter) {
      return false;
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

  const handleToggleWatchlist = async (ing: Ingredient) => {
    await SafeLyticRepository.toggleWatchlistIngredient(ing.id);
  };

  return (
    <div className="space-y-6">
      <Card radius="hero" className="bg-card/90 backdrop-blur-md">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="font-mono">
              <FlaskConical className="size-3.5" aria-hidden="true" />
              <span>{INGREDIENTS_KB.length} INCI MOLECULES</span>
            </Badge>
            <Badge variant="outline" className="font-mono">
              COSING • CIR • SCCS • PUBMED • FDA
            </Badge>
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
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("ingredients.searchPlaceholder")}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {GROUP_FILTERS.map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => setGroupFilter(g.key)}
                aria-pressed={groupFilter === g.key}
                className={`min-h-9 rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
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

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {filtered.map((ing) => {
          const inWatchlist =
            profile?.watchlistIngredientIds.includes(ing.id) ?? false;
          const inAllergy =
            profile?.allergies.some((a) => a.matchedIngredientId === ing.id) ??
            false;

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
              className="flex flex-col justify-between bg-card-soft/90 backdrop-blur-sm transition-all hover:border-primary/40"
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
                  <Badge variant="outline" className="font-mono">
                    {ing.activeGroup.toUpperCase()}
                  </Badge>
                </div>

                {inAllergy && (
                  <span className="inline-flex w-fit items-center gap-1 rounded-full border border-verdict-avoid-border bg-verdict-avoid-bg px-2.5 py-0.5 text-xs font-semibold text-verdict-avoid-fg">
                    <ShieldAlert className="size-3" aria-hidden="true" />
                    <span>Khớp dị ứng hồ sơ</span>
                  </span>
                )}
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
    </div>
  );
}
