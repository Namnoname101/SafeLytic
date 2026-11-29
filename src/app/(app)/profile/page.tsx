"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle as CheckCircle2,
  DownloadSimple as Download,
  Translate as Languages,
  Moon,
  Plus,
  MagnifyingGlass as Search,
  Prohibit as ShieldAlert,
  CheckCircle as ShieldCheck,
  Sun,
  Trash as Trash2,
} from "@phosphor-icons/react";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { SkinIngredientGuidePanel } from "@/components/shared/skin-ingredient-guide-panel";
import { REACTION_META } from "@/components/shared/skin-reaction-logger";
import { useTheme } from "@/components/shared/theme-provider";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCT_BY_ID } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { resolveSingleIngredient } from "@/lib/rules/inci-normalizer";
import { searchQuickIngredientsVi } from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import { cn } from "@/lib/utils";
import type { AllergyCertainty, AllergyEntry } from "@/types/domain";

export default function ProfilePage() {
  const { t, locale, setLocale } = useT();
  const { theme, toggleTheme } = useTheme();
  const { profile, analyses, savedProducts, reactionLogs } = useSafeLyticData();

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>("");
  const [inlineAllergyQuery, setInlineAllergyQuery] = useState<string>("");
  const [inlineCertainty, setInlineCertainty] =
    useState<AllergyCertainty>("confirmed");

  const handleExportJson = async () => {
    const bundle = await SafeLyticRepository.exportAllUserData();
    const jsonString = JSON.stringify(bundle, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `safelytic-data-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setNotice("Đã tải xuống tệp sao lưu hồ sơ cá nhân.");
  };

  const handleHardDelete = async () => {
    await SafeLyticRepository.hardDeleteAllUserData();
    setConfirmDeleteOpen(false);
    setNotice(t("privacy.hardDeleteSuccess"));
  };

  const handleRemoveWatchlist = async (ingId: string) => {
    await SafeLyticRepository.toggleWatchlistIngredient(ingId);
  };

  const handleSwitchPersona = async (personaId: string) => {
    const applied = await SafeLyticRepository.applyPersona(personaId);
    if (applied) {
      setNotice(`Đã chuyển sang hồ sơ mẫu: ${applied.displayName}`);
    }
  };

  const handleAddInlineAllergy = async (customName?: string, customId?: string) => {
    if (!profile) return;
    const raw = (customName ?? inlineAllergyQuery).trim();
    if (!raw) return;

    const resolved = customId
      ? { ingredient: { id: customId, inciName: raw } }
      : resolveSingleIngredient(raw);
    const finalName = resolved.ingredient?.inciName ?? raw;
    const finalId = customId ?? resolved.ingredient?.id;

    if (
      profile.allergies.some(
        (a) =>
          a.ingredientName.toLowerCase() === finalName.toLowerCase() ||
          (finalId && a.matchedIngredientId === finalId),
      )
    ) {
      setInlineAllergyQuery("");
      return;
    }

    const entry: AllergyEntry = {
      id: generateUuidV7(),
      ingredientName: finalName,
      matchedIngredientId: finalId,
      certainty: inlineCertainty,
    };

    await SafeLyticRepository.saveSkinProfile({
      ...profile,
      allergies: [...profile.allergies, entry],
    });
    setInlineAllergyQuery("");
    setNotice(`Đã thêm "${finalName}" vào danh sách dị ứng cần tránh.`);
  };

  const handleRemoveInlineAllergy = async (allergyId: string) => {
    if (!profile) return;
    await SafeLyticRepository.saveSkinProfile({
      ...profile,
      allergies: profile.allergies.filter((a) => a.id !== allergyId),
    });
  };

  const inlineSuggestions =
    inlineAllergyQuery.trim().length >= 2
      ? searchQuickIngredientsVi(inlineAllergyQuery, 5)
      : [];

  return (
    <div className="space-y-6 pb-8">
      <FadeInUp>
        <Card data-tour="profile-summary" radius="hero">
          <CardHeader className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-eyebrow font-medium uppercase tracking-[0.08em] text-primary">
                {profile?.displayName ??
                  (locale === "en" ? "New Member" : "Khách chưa lập hồ sơ")}
              </p>
              <Link
                href="/onboarding"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "rounded-full px-4",
                )}
              >
                <span>
                  {profile
                    ? t("profile.editProfileCta")
                    : t("dashboard.noProfileCta")}
                </span>
              </Link>
            </div>
            <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {t("profile.title")}
            </h1>
            <CardDescription>{t("profile.subtitle")}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {profile ? (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Loại da: {t(`onboarding.skinTypes.${profile.skinType}`)}
                  </Badge>
                  <Badge variant="outline">
                    Độ nhạy cảm:{" "}
                    {t(
                      `onboarding.sensitivityLevels.${profile.sensitivityLevel}`,
                    )}
                  </Badge>
                  <Badge variant="outline">
                    Kinh nghiệm:{" "}
                    {t(`onboarding.experienceLevels.${profile.experienceLevel}`)}
                  </Badge>
                </div>

                {profile.concerns.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-subtitle font-semibold text-muted-foreground mr-1">
                      Mối quan tâm làn da:
                    </span>
                    {profile.concerns.map((c) => (
                      <Badge key={c} variant="outline">
                        {t(`onboarding.concerns.${c}`)}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-reading text-muted-foreground">
                {t("dashboard.noProfileTitle")} — Hãy bấm nút{" "}
                <strong>{t("dashboard.noProfileCta")}</strong> ở góc trên để tạo hồ sơ cá nhân.
              </p>
            )}

            {notice && (
              <p
                role="status"
                className="inline-flex items-center gap-1.5 text-reading font-semibold text-verdict-compatible-fg"
              >
                <CheckCircle2 className="size-4" aria-hidden="true" />
                <span>{notice}</span>
              </p>
            )}
          </CardContent>
        </Card>
      </FadeInUp>

      {/* Personalized Ingredient Map when profile is available */}
      {profile && (
        <FadeInUp delay={0.05}>
          <SkinIngredientGuidePanel profile={profile} />
        </FadeInUp>
      )}

      {/* Allergies & Watchlist */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle>
              {t("profile.allergiesTitle")} ({profile?.allergies.length ?? 0})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {profile && (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <div className="relative flex-1 min-w-44">
                    <Search
                      className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      value={inlineAllergyQuery}
                      onChange={(e) => setInlineAllergyQuery(e.target.value)}
                      placeholder="Thêm nhanh chất kích ứng..."
                      className="h-11 pl-9 text-reading"
                    />
                  </div>
                  <select
                    aria-label="Mức độ dị ứng"
                    value={inlineCertainty}
                    onChange={(e) =>
                      setInlineCertainty(e.target.value as AllergyCertainty)
                    }
                    className="h-11 rounded-xl border border-input bg-card px-2.5 text-reading text-foreground"
                  >
                    <option value="confirmed">Tránh tuyệt đối</option>
                    <option value="self_reported">Từng kích ứng</option>
                  </select>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={!inlineAllergyQuery.trim()}
                    onClick={() => void handleAddInlineAllergy()}
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                    <span>Thêm</span>
                  </Button>
                </div>

                {inlineSuggestions.length > 0 && (
                  <div className="rounded-xl border border-border bg-card p-1 shadow-xs space-y-0.5">
                    {inlineSuggestions.map((ing) => (
                      <button
                        key={ing.id}
                        type="button"
                        onClick={() =>
                          void handleAddInlineAllergy(ing.inciName, ing.id)
                        }
                        className="flex w-full items-center justify-between rounded-lg px-2.5 min-h-11 py-1.5 text-left text-subtitle hover:bg-secondary/60 cursor-pointer"
                      >
                        <span>
                          <strong>{ing.inciName}</strong> —{" "}
                          <span className="text-muted-foreground">
                            {ing.viName}
                          </span>
                        </span>
                        <span className="font-semibold text-primary">+ Thêm</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {profile && profile.allergies.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {profile.allergies.map((al) => (
                  <span
                    key={al.id}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-verdict-avoid-border bg-verdict-avoid-bg px-3 py-1 text-chip font-semibold text-verdict-avoid-fg break-words"
                  >
                    <ShieldAlert className="size-3.5" aria-hidden="true" />
                    <span>
                      {al.ingredientName} (
                      {al.certainty === "confirmed"
                        ? "Tránh tuyệt đối"
                        : "Tự theo dõi"}
                      )
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleRemoveInlineAllergy(al.id)}
                      aria-label={`Xóa ${al.ingredientName}`}
                      className="-m-2 inline-flex size-11 items-center justify-center hover:opacity-75 cursor-pointer"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-reading text-muted-foreground">
                {t("common.noData")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card radius="default" soft>
          <CardHeader>
            <CardTitle>
              {t("profile.watchlistTitle")} (
              {profile?.watchlistIngredientIds.length ?? 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {profile && profile.watchlistIngredientIds.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {profile.watchlistIngredientIds.map((ingId) => {
                  const ing = INGREDIENT_BY_ID.get(ingId);
                  return (
                    <span
                      key={ingId}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-chip font-semibold text-foreground"
                    >
                      <span>{ing?.inciName ?? ingId}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveWatchlist(ingId)}
                        aria-label={`Bỏ ${ing?.inciName ?? ingId}`}
                        className="-m-2 inline-flex size-11 items-center justify-center hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-reading text-muted-foreground">
                {t("common.noData")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Scan History & Saved Products */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle>
              {t("profile.scanHistoryTitle")} ({analyses.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {analyses.length > 0 ? (
              analyses.slice(0, 6).map((snap) => (
                <Link
                  key={snap.id}
                  href={`/analysis/${snap.id}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-primary"
                >
                  <div>
                    <p className="font-display text-label font-semibold text-foreground">
                      {snap.productName}
                    </p>
                    <p className="text-subtitle text-muted-foreground">
                      {snap.createdAt.slice(0, 10)} • Độ phủ{" "}
                      {Math.round(snap.coverageRatio * 100)}%
                    </p>
                  </div>
                  <VerdictBadge verdict={snap.verdict} size="sm" />
                </Link>
              ))
            ) : (
              <p className="text-reading text-muted-foreground">
                {t("profile.emptyHistory")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card radius="default" soft>
          <CardHeader>
            <CardTitle>
              {t("profile.savedProductsTitle")} ({savedProducts.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {savedProducts.length > 0 ? (
              savedProducts.map((entry) => {
                const prod = PRODUCT_BY_ID.get(entry.productId);
                return (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-3"
                  >
                    <div>
                      <p className="font-display text-label font-semibold text-foreground">
                        {prod ? `${prod.brand} — ${prod.name}` : entry.productId}
                      </p>
                      <p className="text-subtitle text-muted-foreground">
                        Đã lưu: {entry.createdAt.slice(0, 10)}
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        SafeLyticRepository.toggleSavedProduct(entry.productId)
                      }
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                );
              })
            ) : (
              <p className="text-reading text-muted-foreground">
                {t("profile.emptySaved")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Real-world Skin Reaction Journal */}
      <Card radius="default" soft>
        <CardHeader>
          <CardTitle>
            {locale === "en"
              ? `Skin Reaction Journal (${reactionLogs.length})`
              : `Nhật ký phản ứng thực tế (${reactionLogs.length})`}
          </CardTitle>
          <CardDescription>
            {locale === "en"
              ? "Your logged notes after real usage (days 1–30)."
              : "Các ghi nhận cảm nhận thực tế sau khi bôi thử (ngày 1–30)."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {reactionLogs.length > 0 ? (
            reactionLogs.slice(0, 8).map((entry) => {
              const meta = REACTION_META[entry.status];
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-label font-semibold text-foreground truncate">
                        {entry.productName}
                      </p>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-chip font-medium",
                          meta.badgeClass,
                        )}
                      >
                        {locale === "en" ? meta.labelEn : meta.labelVi}
                      </span>
                    </div>
                    <p className="text-subtitle text-muted-foreground">
                      {locale === "en" ? `Day ${entry.dayCount}` : `Ngày ${entry.dayCount}`}{" "}
                      · {entry.createdAt.slice(0, 10)}
                      {entry.note ? ` — ${entry.note}` : ""}
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    aria-label={`Delete log ${entry.productName}`}
                    onClick={() => void SafeLyticRepository.deleteReactionLog(entry.id)}
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              );
            })
          ) : (
            <p className="text-reading text-muted-foreground">
              {locale === "en"
                ? "No reaction logs yet. Open any product analysis to record how your skin responded."
                : "Chưa có nhật ký phản ứng nào. Mở trang phân tích một sản phẩm để ghi lại cảm nhận sau khi dùng."}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Preferences & Persona Switcher */}
      <Card radius="default" soft>
        <CardHeader>
          <CardTitle>
            {t("profile.preferencesTitle")} & {t("profile.personaTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="outline" onClick={toggleTheme}>
              {theme === "dark" ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
              <span>
                {t("profile.themeLabel")}:{" "}
                {theme === "dark"
                  ? t("nav.themeDarkLabel")
                  : t("nav.themeLightLabel")}
              </span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setLocale(locale === "vi" ? "en" : "vi")}
            >
              <Languages className="size-4" aria-hidden="true" />
              <span>
                {t("profile.languageLabel")}: {locale.toUpperCase()}
              </span>
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {SAMPLE_PERSONAS.map((p) => (
              <Button
                key={p.id}
                type="button"
                size="sm"
                variant={profile?.personaId === p.id ? "default" : "secondary"}
                onClick={() => handleSwitchPersona(p.id)}
              >
                {locale === "vi" ? p.badgeVi : p.badgeEn}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Vietnam Decree 13/2023/NĐ-CP Privacy, Export JSON & Hard Delete */}
      <Card data-tour="profile-privacy" radius="default" className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            <span>{t("privacy.sectionTitle")}</span>
          </CardTitle>
          <CardDescription>{t("privacy.decreeSummary")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="list-disc pl-5 space-y-1 text-reading text-muted-foreground">
            <li>{t("privacy.rightsList.accessAndExport")}</li>
            <li>{t("privacy.rightsList.withdrawAndDelete")}</li>
            <li>{t("privacy.rightsList.localFirstNotice")}</li>
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={handleExportJson}
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{t("privacy.exportJsonCta")}</span>
            </Button>

            <Button
              type="button"
              variant="destructive"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              <Trash2 className="size-4" aria-hidden="true" />
              <span>{t("privacy.hardDeleteCta")}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Centered Dialog Modal so mobile bottom nav never hides confirm buttons */}
      <Dialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("privacy.hardDeleteConfirmTitle")}</DialogTitle>
            <DialogDescription>
              {t("privacy.hardDeleteConfirmBody")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmDeleteOpen(false)}
            >
              {t("common.cancel")}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleHardDelete}
            >
              {t("privacy.hardDeleteConfirmButton")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
