"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookmarkSimple as Bookmark,
  BookmarkSimple as BookmarkCheck,
  CheckCircle as CheckCircle2,
  Flask as FlaskConical,
  Prohibit as ShieldAlert,
  CheckCircle as ShieldCheck,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { INGREDIENT_BY_SLUG } from "@/lib/data/ingredients";
import { useT } from "@/lib/i18n/use-t";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";

export default function IngredientDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { t } = useT();
  const { profile } = useSafeLyticData();

  const ingredient = INGREDIENT_BY_SLUG.get(slug);

  if (!ingredient) {
    return (
      <Card radius="hero">
        <CardHeader>
          <CardTitle>{t("ingredients.notFoundTitle")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Link
            href="/ingredients"
            className={cn(buttonVariants({ variant: "default" }))}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{t("nav.ingredients")}</span>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const inWatchlist =
    profile?.watchlistIngredientIds.includes(ingredient.id) ?? false;
  const allergyMatch = profile?.allergies.find(
    (a) => a.matchedIngredientId === ingredient.id,
  );

  const handleToggleWatchlist = async () => {
    await SafeLyticRepository.toggleWatchlistIngredient(ingredient.id);
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/ingredients"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>{t("nav.ingredients")}</span>
        </Link>
      </div>

      <Card radius="hero">
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">
                <FlaskConical className="size-3.5" aria-hidden="true" />
                <span>{ingredient.category}</span>
              </Badge>
              <Badge variant="outline">
                Group: {ingredient.activeGroup.toUpperCase()}
              </Badge>
            </div>

            <Button
              type="button"
              variant={inWatchlist ? "secondary" : "default"}
              onClick={handleToggleWatchlist}
            >
              {inWatchlist ? (
                <BookmarkCheck className="size-4" aria-hidden="true" />
              ) : (
                <Bookmark className="size-4" aria-hidden="true" />
              )}
              <span>
                {inWatchlist
                  ? t("ingredients.watchlistAdded")
                  : t("ingredients.watchlistAdd")}
              </span>
            </Button>
          </div>

          <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            {ingredient.inciName}
          </h1>
          <p className="text-subtitle font-medium text-muted-foreground">
            {ingredient.viName}
          </p>

          {ingredient.aliases.length > 0 && (
            <p className="text-subtitle text-muted-foreground">
              <strong>Tên gọi khác (Aliases):</strong>{" "}
              {ingredient.aliases.join(", ")}
            </p>
          )}
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={
                ingredient.irritationLevel === "high"
                  ? "destructive"
                  : "secondary"
              }
            >
              {t("ingredients.irritationLabel")}: {ingredient.irritationLevel}
            </Badge>
            <Badge variant="outline">
              {t("ingredients.comedogenicLabel")}: {ingredient.comedogenicRating}
              /5
            </Badge>
          </div>

          {/* Personal Context Box */}
          <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-1.5">
            <p className="font-display text-label font-semibold text-foreground">
              {t("ingredients.personalContextTitle")}
            </p>
            {allergyMatch ? (
              <p className="inline-flex items-center gap-1.5 text-reading font-semibold text-verdict-avoid-fg">
                <ShieldAlert className="size-4" aria-hidden="true" />
                <span>
                  Thành phần này trùng với danh sách dị ứng (
                  {allergyMatch.certainty === "confirmed"
                    ? "Đã xác nhận"
                    : "Tự báo cáo"}
                  ) trong hồ sơ da của bạn.
                </span>
              </p>
            ) : inWatchlist ? (
              <p className="inline-flex items-center gap-1.5 text-reading font-semibold text-verdict-caution-fg">
                <ShieldAlert className="size-4" aria-hidden="true" />
                <span>
                  Bạn đang đánh dấu thành phần này trong Watchlist cần tránh.
                </span>
              </p>
            ) : (
              <p className="inline-flex items-center gap-1.5 text-reading text-muted-foreground">
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                <span>
                  Không nằm trong danh sách dị ứng hay Watchlist hiện tại của bạn.
                </span>
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="text-title">
              {t("ingredients.benefitsTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-reading text-foreground">
              {ingredient.benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="text-title">
              {t("ingredients.risksTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-reading text-foreground">
              {ingredient.potentialRisks.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card radius="default" soft>
        <CardHeader>
          <CardTitle className="text-title">
            {t("ingredients.evidenceTitle")} & {t("ingredients.sourcesTitle")}
          </CardTitle>
          <CardDescription>{ingredient.evidenceSummary}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {ingredient.sources.map((src, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between gap-1 rounded-2xl border border-border bg-card p-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-display text-label font-semibold text-foreground">
                  {src.source} — {src.reference}
                </p>
                <p className="text-subtitle text-muted-foreground">{src.summary}</p>
              </div>
              <Badge variant="secondary">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                <span>Verified Citation</span>
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
