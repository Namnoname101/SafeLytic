"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/shared/motion-primitives";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useT } from "@/lib/i18n/use-t";
import { buildSkinIngredientGuide } from "@/lib/rules/skin-advisor";
import type { SkinProfile } from "@/types/domain";

export function SkinIngredientGuidePanel({
  profile,
  compact = false,
}: {
  profile: SkinProfile | null;
  compact?: boolean;
}) {
  const { locale } = useT();
  const guide = buildSkinIngredientGuide(profile, locale);

  if (!profile) {
    return null;
  }

  const columns = [
    {
      key: "seek",
      title:
        locale === "en" ? "Ingredients to Look For" : "Hoạt chất nên ưu tiên tìm",
      subtitle:
        locale === "en"
          ? "Supports your current skin goals safely"
          : "Phù hợp trực tiếp với loại da & vấn đề bạn đang gặp",
      items: compact ? guide.seek.slice(0, 3) : guide.seek,
      Icon: CheckCircle2,
      borderClass: "border-verdict-compatible-border/60",
      bgClass: "bg-verdict-compatible-bg/35",
      badgeClass:
        "border-verdict-compatible-border bg-verdict-compatible-bg text-verdict-compatible-fg",
    },
    {
      key: "caution",
      title:
        locale === "en" ? "Use Slowly / Space Out" : "Nhóm cần dùng giãn cách",
      subtitle:
        locale === "en"
          ? "Effective actives — watch frequency & concentration"
          : "Có ích cho mục tiêu da nhưng cần bắt đầu từ từ",
      items: compact ? guide.caution.slice(0, 2) : guide.caution,
      Icon: AlertTriangle,
      borderClass: "border-verdict-caution-border/60",
      bgClass: "bg-verdict-caution-bg/35",
      badgeClass:
        "border-verdict-caution-border bg-verdict-caution-bg text-verdict-caution-fg",
    },
    {
      key: "avoid",
      title: locale === "en" ? "Best to Avoid" : "Thành phần nên tránh",
      subtitle:
        locale === "en"
          ? "Flagged by your allergies or skin sensitivity"
          : "Dựa theo dị ứng đã khai báo & ngưỡng chịu đựng của da",
      items: compact ? guide.avoid.slice(0, 3) : guide.avoid,
      Icon: ShieldAlert,
      borderClass: "border-verdict-avoid-border/60",
      bgClass: "bg-verdict-avoid-bg/35",
      badgeClass:
        "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg",
    },
  ].filter((col) => col.items.length > 0);

  return (
    <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
      <CardHeader className="pb-3 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="secondary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>
              {locale === "en"
                ? "Personalized Ingredient Map"
                : "Bản đồ hoạt chất dành riêng cho bạn"}
            </span>
          </Badge>
          <span className="text-xs font-medium text-muted-foreground">
            {guide.headline}
          </span>
        </div>
        <CardTitle className="text-lg">
          {locale === "en"
            ? "What suits your skin vs. what to skip"
            : "Da bạn nên tìm chất gì & nên tránh chất gì"}
        </CardTitle>
        <CardDescription>
          {locale === "en"
            ? "Calculated directly from your skin survey, concerns, and allergy settings."
            : "Tính toán tự động dựa trên tình trạng đổ dầu, mức độ nhạy cảm, mục tiêu da và chất bạn kiêng."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <StaggerGrid className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {columns.map(({ key, title, subtitle, items, Icon, borderClass, bgClass, badgeClass }) => (
            <StaggerItem key={key}>
              <div
                className={`flex h-full flex-col gap-3 rounded-2xl border p-4 ${borderClass} ${bgClass}`}
              >
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 font-display text-sm font-bold text-foreground">
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{title}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{subtitle}</p>
                </div>

                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={`${key}-${item.id}`}
                      className="rounded-xl border border-border/70 bg-card/90 p-2.5 space-y-1 transition-colors hover:border-primary/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${badgeClass}`}
                        >
                          {item.shortLabel}
                        </span>
                        {item.slug && (
                          <Link
                            href={`/ingredients/${item.slug}`}
                            className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>{locale === "en" ? "Details" : "Xem"}</span>
                            <ArrowUpRight className="size-3" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </CardContent>
    </Card>
  );
}
