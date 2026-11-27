"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  FlaskConical,
  Layers,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { LabTelemetryHud } from "@/components/shared/lab-telemetry-hud";
import {
  FadeInUp,
  StaggerGrid,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { SkinIngredientGuidePanel } from "@/components/shared/skin-ingredient-guide-panel";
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
import { Progress } from "@/components/ui/progress";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCT_BY_ID } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import {
  evaluateCompatibility,
  isAnalysisStale,
} from "@/lib/rules/compatibility-engine";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { AnalysisSnapshot } from "@/types/domain";

export default function HomePage() {
  const { t, locale } = useT();
  const router = useRouter();
  const { profile, analyses, routine, loading } = useSafeLyticData();

  const todayIso = new Date().toISOString().slice(0, 10);
  const allSteps = routine ? [...routine.morning, ...routine.evening] : [];
  const completedStepsCount = allSteps.filter((s) =>
    s.completedDates.includes(todayIso),
  ).length;
  const routinePercent =
    allSteps.length > 0
      ? Math.round((completedStepsCount / allSteps.length) * 100)
      : 0;

  const routineProgressText = t("dashboard.routineProgressLabel", {
    done: completedStepsCount,
    total: allSteps.length,
  });

  const recentScans = analyses.slice(0, 4);
  const staleSnapshots = recentScans.filter((snap) => {
    const prod = snap.productId ? PRODUCT_BY_ID.get(snap.productId) : undefined;
    return isAnalysisStale(snap, profile, prod?.formulaVersion).isStale;
  });

  const handleQuickPersona = async (personaId: string) => {
    await SafeLyticRepository.applyPersona(personaId);
  };

  const handleReanalyze = async (snap: AnalysisSnapshot) => {
    const prod = snap.productId ? PRODUCT_BY_ID.get(snap.productId) : undefined;
    const fresh = evaluateCompatibility({
      productId: snap.productId,
      productName: snap.productName,
      brand: snap.brand,
      applicationType: snap.applicationType,
      rawInciText: prod?.rawInciText ?? snap.rawInciText,
      formulaVersion: prod?.formulaVersion ?? snap.formulaVersion,
      profile,
    });
    await SafeLyticRepository.saveAnalysis(fresh);
    router.push(`/analysis/${fresh.id}`);
  };

  const hasProfile = Boolean(profile);

  return (
    <div className="space-y-6">
      {/* Asymmetric 12-Col Hero */}
      <FadeInUp>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          <Card
            radius="hero"
            className="lg:col-span-7 flex flex-col justify-between overflow-hidden border-primary/15 bg-card/90 backdrop-blur-md"
          >
            <CardHeader className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>{t("common.phaseALocalBadge")}</span>
                </Badge>
                {profile?.displayName && (
                  <Badge variant="outline">
                    <UserCheck className="size-3.5" aria-hidden="true" />
                    <span>{profile.displayName}</span>
                  </Badge>
                )}
              </div>

              <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                {!loading && !hasProfile
                  ? locale === "en"
                    ? "Start with a 60s skin survey to personalize your ingredients"
                    : "Bắt đầu bằng khảo sát 60 giây để biết da bạn hợp & kỵ chất gì"
                  : t("dashboard.greeting")}
              </h1>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t("disclaimer.medicalFull")}
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              {!loading && !hasProfile ? (
                /* Brand-new user flow: Prioritize Skin Survey first */
                <>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href="/onboarding"
                      className={cn(
                        buttonVariants({ variant: "default", size: "lg" }),
                      )}
                    >
                      <Sparkles className="size-5" aria-hidden="true" />
                      <span>{t("dashboard.noProfileCta")}</span>
                    </Link>
                    <Link
                      href="/scan"
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "default" }),
                      )}
                    >
                      <ScanLine className="size-4" aria-hidden="true" />
                      <span>{t("dashboard.primaryScanCta")}</span>
                    </Link>
                    <Link
                      href="/discover"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "default" }),
                      )}
                    >
                      <Compass className="size-4" aria-hidden="true" />
                      <span>{t("nav.discover")}</span>
                    </Link>
                  </div>

                  {/* Quick 3-step visual roadmap for newcomers */}
                  <div className="grid grid-cols-1 gap-2 rounded-2xl border border-border/80 bg-card-soft/80 p-3 sm:grid-cols-3">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-primary">
                        1. Làm khảo sát 60s
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Trả lời tình trạng đổ dầu & độ nhạy cảm.
                      </p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-primary">
                        2. Nhận bản đồ chất hợp
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Biết rõ hoạt chất nên tìm & nên né.
                      </p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-primary">
                        3. Quét & Lọc sản phẩm
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Chụp mã vạch, bao bì hoặc lọc 185+ sản phẩm.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/70 bg-muted/40 p-3">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">
                      {t("onboarding.personaQuickTitle")} ({t("onboarding.personaQuickHint")}):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SAMPLE_PERSONAS.map((persona) => (
                        <Button
                          key={persona.id}
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuickPersona(persona.id)}
                        >
                          <span>
                            {locale === "vi" ? persona.badgeVi : persona.badgeEn}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* Profiled user flow: Scan & Discover matched products front-and-center */
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/scan"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                    )}
                  >
                    <ScanLine className="size-5" aria-hidden="true" />
                    <span>{t("dashboard.primaryScanCta")}</span>
                  </Link>
                  <Link
                    href="/discover?fit=compatible"
                    className={cn(
                      buttonVariants({ variant: "secondary", size: "default" }),
                    )}
                  >
                    <Compass className="size-4" aria-hidden="true" />
                    <span>Sản phẩm hợp da bạn</span>
                  </Link>
                  <Link
                    href="/onboarding"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "default" }),
                    )}
                  >
                    <Sparkles className="size-4" aria-hidden="true" />
                    <span>{t("profile.editProfileCta")}</span>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <LabTelemetryHud
              profile={profile}
              routinePercent={routinePercent}
              completedSteps={completedStepsCount}
              totalSteps={allSteps.length}
              totalScans={analyses.length}
            />
          </div>
        </div>
      </FadeInUp>

      {/* Personalized Ingredient Blueprint when profile exists */}
      {!loading && profile && (
        <FadeInUp delay={0.05}>
          <SkinIngredientGuidePanel profile={profile} compact />
        </FadeInUp>
      )}

      {/* Stale Analysis Alert if profile or formula changed */}
      {staleSnapshots.length > 0 && (
        <Card
          radius="default"
          className="border-verdict-caution-border bg-verdict-caution-bg/50"
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-verdict-caution-fg">
              <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
              <span>{t("dashboard.staleAlertTitle")}</span>
            </CardTitle>
            <CardDescription className="text-verdict-caution-fg/90">
              {t("dashboard.staleAlertDesc")}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => handleReanalyze(staleSnapshots[0])}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              <span>
                {t("dashboard.reanalyzeCta")}: {staleSnapshots[0].productName}
              </span>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Bento Grid: Skin Profile Summary & Today's Routine */}
      <StaggerGrid className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <StaggerItem>
          <Card radius="default" soft className="h-full bg-card-soft/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <span>{t("dashboard.profileSummaryTitle")}</span>
                <Link
                  href="/onboarding"
                  className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {profile ? t("common.edit") : t("nav.onboarding")}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!loading && profile ? (
                <div className="space-y-3 text-sm">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {t(`onboarding.skinTypes.${profile.skinType}`)}
                    </Badge>
                    <Badge variant="outline">
                      {t(
                        `onboarding.sensitivityLevels.${profile.sensitivityLevel}`,
                      )}
                    </Badge>
                    <Badge variant="outline">
                      {t(
                        `onboarding.experienceLevels.${profile.experienceLevel}`,
                      )}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">
                    <strong>Mối quan tâm:</strong>{" "}
                    {profile.concerns.length > 0
                      ? profile.concerns
                          .map((c) => t(`onboarding.concerns.${c}`))
                          .join(", ")
                      : "Chưa chọn"}
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Dị ứng đã ghi nhận:</strong>{" "}
                    {profile.allergies.length > 0
                      ? profile.allergies
                          .map(
                            (a) =>
                              `${a.ingredientName} (${a.certainty === "confirmed" ? "Tránh tuyệt đối" : "Nhạy cảm"})`,
                          )
                          .join(", ")
                      : "Chưa ghi nhận"}
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Thành phần đang kiêng:</strong>{" "}
                    <span className="font-semibold text-foreground">
                      {profile.watchlistIngredientIds.length} chất
                    </span>
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    {t("dashboard.noProfileTitle")}
                  </p>
                  <Link
                    href="/onboarding"
                    className={cn(
                      buttonVariants({ variant: "default", size: "sm" }),
                    )}
                  >
                    <span>{t("dashboard.noProfileCta")}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card radius="default" soft className="h-full bg-card-soft/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <span>{t("dashboard.routineTodayTitle")}</span>
                <Link
                  href="/routine"
                  className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {t("common.viewDetail")}
                </Link>
              </CardTitle>
              <CardDescription className="text-xs">
                {allSteps.length > 0
                  ? `${routineProgressText} (${routinePercent}%)`
                  : "Chưa có bước nào trong routine — bạn có thể thêm sản phẩm hoặc nạp gợi ý mẫu."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress
                value={routinePercent}
                aria-label={`${routineProgressText} (${routinePercent}%)`}
              />
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/routine"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "sm" }),
                  )}
                >
                  <Layers className="size-4" aria-hidden="true" />
                  <span>{allSteps.length > 0 ? t("nav.routine") : "Tạo Routine ngay"}</span>
                </Link>
                <Link
                  href="/ingredients"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                  )}
                >
                  <FlaskConical className="size-4" aria-hidden="true" />
                  <span>{t("nav.ingredients")}</span>
                </Link>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerGrid>

      {/* Recent Scans & Verdict Badges */}
      <FadeInUp delay={0.1}>
        <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-lg">
              <span>{t("dashboard.recentScansTitle")}</span>
              <Link
                href="/scan"
                className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
              >
                + {t("nav.scan")}
              </Link>
            </CardTitle>
            <CardDescription>{t("analysis.confidenceDisclaimer")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentScans.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {recentScans.map((scan) => {
                  const prod = scan.productId
                    ? PRODUCT_BY_ID.get(scan.productId)
                    : undefined;
                  const staleInfo = isAnalysisStale(
                    scan,
                    profile,
                    prod?.formulaVersion,
                  );
                  return (
                    <Link
                      key={scan.id}
                      href={`/analysis/${scan.id}`}
                      className="group flex flex-col justify-between gap-2 rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display font-semibold text-foreground group-hover:text-primary">
                            {scan.productName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {scan.applicationType === "rinse_off"
                              ? t("common.rinseOff")
                              : t("common.leaveOn")}{" "}
                            • Nhận diện {Math.round(scan.coverageRatio * 100)}% bảng thành phần
                          </p>
                        </div>
                        <VerdictBadge verdict={scan.verdict} size="sm" />
                      </div>
                      {staleInfo.isStale && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-verdict-caution-fg">
                          <AlertTriangle className="size-3.5" aria-hidden="true" />
                          <span>Cần phân tích lại theo hồ sơ mới</span>
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border p-6 text-center space-y-3">
                <p className="text-sm text-muted-foreground">
                  {t("dashboard.emptyScans")}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <VerdictBadge verdict="compatible" size="sm" />
                  <VerdictBadge verdict="caution" size="sm" />
                  <VerdictBadge verdict="avoid" size="sm" />
                  <VerdictBadge verdict="unknown" size="sm" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </FadeInUp>
    </div>
  );
}
