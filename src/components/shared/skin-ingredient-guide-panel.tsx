"use client";

import Link from "next/link";
import { Drop, Leaf, Prohibit } from "@phosphor-icons/react";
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
        locale === "en" ? "Seek in formulas" : "Hoạt chất ưu tiên",
      subtitle:
        locale === "en"
          ? "Supports your current skin balance"
          : "Hỗ trợ tốt cho trạng thái da hiện tại",
      items: compact ? guide.seek.slice(0, 3) : guide.seek,
      Icon: Leaf,
      tintClass:
        "bg-verdict-compatible-bg/35 border-verdict-compatible-border/45",
      chipClass:
        "bg-verdict-compatible-bg/85 text-verdict-compatible-fg border-verdict-compatible-border/60",
    },
    {
      key: "caution",
      title:
        locale === "en" ? "Pace slowly" : "Dùng giãn cách",
      subtitle:
        locale === "en"
          ? "Introduce gently & observe"
          : "Bắt đầu tần suất thấp để da quen",
      items: compact ? guide.caution.slice(0, 2) : guide.caution,
      Icon: Drop,
      tintClass: "bg-verdict-caution-bg/35 border-verdict-caution-border/45",
      chipClass:
        "bg-verdict-caution-bg/85 text-verdict-caution-fg border-verdict-caution-border/60",
    },
    {
      key: "avoid",
      title: locale === "en" ? "Keep clear of" : "Nên tránh",
      subtitle:
        locale === "en"
          ? "Matches your allergies or low threshold"
          : "Không hợp ngưỡng chịu đựng hoặc dị ứng",
      items: compact ? guide.avoid.slice(0, 3) : guide.avoid,
      Icon: Prohibit,
      tintClass: "bg-verdict-avoid-bg/35 border-verdict-avoid-border/45",
      chipClass:
        "bg-verdict-avoid-bg/85 text-verdict-avoid-fg border-verdict-avoid-border/60",
    },
  ].filter((col) => col.items.length > 0);

  return (
    <section
      aria-label={
        locale === "en"
          ? "Personalized Ingredient Map"
          : "Bản đồ hoạt chất cá nhân"
      }
      className="rounded-[26px] border border-border/70 bg-card/75 p-5 sm:p-7"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            {locale === "en"
              ? "What suits your skin"
              : "Hoạt chất hợp & nên tránh"}
          </h2>
          <p className="mt-1 text-subtitle text-muted-foreground">
            {guide.headline}
          </p>
        </div>
        <Link
          href="/ingredients"
          className="inline-flex min-h-11 items-center text-chip font-medium text-primary underline-offset-4 hover:underline"
        >
          {locale === "en" ? "Open INCI library →" : "Tra cứu từ điển INCI →"}
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        {columns.map(({ key, title, subtitle, items, Icon, tintClass, chipClass }) => (
          <div
            key={key}
            className={`min-w-0 rounded-2xl border p-4 transition-colors ${tintClass}`}
          >
            <div className="flex items-start gap-2.5">
              <Icon
                className="mt-0.5 size-4.5 shrink-0 text-foreground/75"
                weight="light"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h3 className="text-label font-semibold text-foreground">
                  {title}
                </h3>
                <p className="text-subtitle text-muted-foreground">{subtitle}</p>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5">
              {items.map((item) => {
                const showDistinctChip =
                  item.shortLabel.trim().toLowerCase() !==
                  item.inciName.trim().toLowerCase();

                return (
                  <div
                    key={item.id}
                    className="min-w-0 overflow-hidden rounded-xl bg-background/75 px-3 py-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 min-w-0">
                      {item.slug ? (
                        <Link
                          href={`/ingredients/${item.slug}`}
                          className="inline-flex min-h-11 min-w-11 max-w-full items-center break-words text-label font-semibold text-foreground underline-offset-2 hover:underline"
                        >
                          {item.inciName}
                        </Link>
                      ) : (
                        <span className="min-w-0 max-w-full break-words text-label font-semibold text-foreground">
                          {item.inciName}
                        </span>
                      )}
                      {showDistinctChip && (
                        <span
                          className={`max-w-full rounded-full border px-2.5 py-0.5 text-chip font-medium whitespace-normal break-words ${chipClass}`}
                        >
                          {item.shortLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 break-words text-reading text-muted-foreground">
                      {item.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
