"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  Languages,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  UserCheck,
} from "lucide-react";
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
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCT_BY_ID } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { t, locale, setLocale } = useT();
  const { theme, toggleTheme } = useTheme();
  const { profile, analyses, savedProducts } = useSafeLyticData();

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>("");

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
    setNotice("Đã xuất toàn bộ dữ liệu cá nhân ra file JSON.");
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

  return (
    <div className="space-y-6">
      <Card radius="hero">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="secondary">
              <UserCheck className="size-3.5" aria-hidden="true" />
              <span>{profile?.displayName ?? "Guest User"}</span>
            </Badge>
            <Link
              href="/onboarding"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
              )}
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>{t("profile.editProfileCta")}</span>
            </Link>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("profile.title")}
          </h1>
          <CardDescription>{t("profile.subtitle")}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {profile ? (
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                Loại da: {t(`onboarding.skinTypes.${profile.skinType}`)}
              </Badge>
              <Badge variant="outline">
                Độ nhạy cảm:{" "}
                {t(`onboarding.sensitivityLevels.${profile.sensitivityLevel}`)}
              </Badge>
              <Badge variant="outline">
                Kinh nghiệm:{" "}
                {t(`onboarding.experienceLevels.${profile.experienceLevel}`)}
              </Badge>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t("dashboard.noProfileTitle")}
            </p>
          )}

          {notice && (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-verdict-compatible-fg"
            >
              <CheckCircle2 className="size-4" aria-hidden="true" />
              <span>{notice}</span>
            </p>
          )}
        </CardContent>
      </Card>

      {/* Allergies & Watchlist */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="text-lg">
              {t("profile.allergiesTitle")} ({profile?.allergies.length ?? 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {profile && profile.allergies.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {profile.allergies.map((al) => (
                  <span
                    key={al.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-verdict-avoid-border bg-verdict-avoid-bg px-3 py-1 text-xs font-semibold text-verdict-avoid-fg"
                  >
                    <ShieldAlert className="size-3.5" aria-hidden="true" />
                    <span>
                      {al.ingredientName} (
                      {al.certainty === "confirmed"
                        ? "Đã xác nhận"
                        : "Tự báo cáo"}
                      )
                    </span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t("common.noData")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="text-lg">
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
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold text-foreground"
                    >
                      <span>{ing?.inciName ?? ingId}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveWatchlist(ingId)}
                        aria-label={`Bỏ ${ing?.inciName ?? ingId} khỏi Watchlist`}
                        className="hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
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
            <CardTitle className="text-lg">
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
                    <p className="font-display text-sm font-semibold text-foreground">
                      {snap.productName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {snap.createdAt.slice(0, 10)} • Độ phủ{" "}
                      {Math.round(snap.coverageRatio * 100)}%
                    </p>
                  </div>
                  <VerdictBadge verdict={snap.verdict} size="sm" />
                </Link>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                {t("profile.emptyHistory")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="text-lg">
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
                      <p className="font-display text-sm font-semibold text-foreground">
                        {prod ? `${prod.brand} — ${prod.name}` : entry.productId}
                      </p>
                      <p className="text-xs text-muted-foreground">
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
              <p className="text-sm text-muted-foreground">
                {t("profile.emptySaved")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Preferences & Persona Switcher */}
      <Card radius="default" soft>
        <CardHeader>
          <CardTitle className="text-lg">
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
                {locale === "vi" ? p.labelVi : p.labelEn}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Vietnam Decree 13/2023/NĐ-CP Privacy, Export JSON & Hard Delete */}
      <Card radius="default" className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            <span>{t("privacy.sectionTitle")}</span>
          </CardTitle>
          <CardDescription>{t("privacy.decreeSummary")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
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

          {confirmDeleteOpen && (
            <div
              role="alertdialog"
              aria-labelledby="hard-delete-dialog-title"
              className="rounded-2xl border-2 border-destructive bg-verdict-avoid-bg/30 p-4 space-y-3"
            >
              <p
                id="hard-delete-dialog-title"
                className="font-display text-sm font-bold text-foreground"
              >
                {t("privacy.hardDeleteConfirmTitle")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("privacy.hardDeleteConfirmBody")}
              </p>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setConfirmDeleteOpen(false)}
                >
                  {t("common.cancel")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  onClick={handleHardDelete}
                >
                  {t("privacy.hardDeleteConfirmButton")}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
