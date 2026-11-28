"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Aperture,
  ArrowRight,
  ArrowsClockwise,
  ArrowUpRight,
  Compass,
  Drop,
  Leaf,
  MagnifyingGlass,
  WarningCircle,
} from "@phosphor-icons/react";
import { GettingStartedChecklist } from "@/components/guide/getting-started-checklist";
import { useGuideFlag } from "@/components/guide/use-guide-flag";
import { FadeInUp, StaggerGrid, StaggerItem } from "@/components/shared/motion-primitives";
import { SkinIngredientGuidePanel } from "@/components/shared/skin-ingredient-guide-panel";
import { VerdictBadge } from "@/components/shared/verdict-badge";
import { openBeginnerGuide } from "@/components/shared/first-visit-guide";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { PRODUCT_BY_ID } from "@/lib/data/products";
import {
  countRoutineSteps,
  getGettingStartedProgress,
} from "@/lib/guide/getting-started";
import { CHECKLIST_HIDDEN_KEY } from "@/lib/guide/guide-storage";
import { useT } from "@/lib/i18n/use-t";
import { evaluateCompatibility, isAnalysisStale } from "@/lib/rules/compatibility-engine";
import { formatSkinTypeLabel } from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { AnalysisSnapshot } from "@/types/domain";

export default function HomePage() {
  const { t, locale } = useT();
  const router = useRouter();
  const { profile, analyses, routine, loading } = useSafeLyticData();
  const [quickQuery, setQuickQuery] = useState("");
  const isEn = locale === "en";
  const [checklistHidden, hideChecklist] = useGuideFlag(CHECKLIST_HIDDEN_KEY);
  const gettingStarted = getGettingStartedProgress({
    hasProfile: Boolean(profile),
    analysesCount: analyses.length,
    routineStepCount: countRoutineSteps(routine),
  });
  const showChecklist = !loading && !checklistHidden && !gettingStarted.isComplete;

  const todayIso = new Date().toISOString().slice(0, 10);
  const allSteps = routine ? [...routine.morning, ...routine.evening] : [];
  const completedStepsCount = allSteps.filter((s) =>
    s.completedDates.includes(todayIso),
  ).length;
  const routinePercent =
    allSteps.length > 0
      ? Math.round((completedStepsCount / allSteps.length) * 100)
      : 0;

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

  const handleQuickSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    router.push(trimmed ? `/discover?q=${encodeURIComponent(trimmed)}` : "/discover");
  };

  const hasProfile = Boolean(profile);

  return (
    <div className="space-y-12">
      {/* Editorial Asymmetric Hero */}
      <FadeInUp>
        <section className="grid grid-cols-1 items-center gap-8 pt-2 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-primary">
              <Leaf className="size-3.5" weight="light" aria-hidden="true" />
              <span>
                {isEn
                  ? "Independent Cosmetic Atelier · EU CosIng"
                  : "Atelier Thành Phần Độc Lập · EU CosIng"}
              </span>
            </p>

            <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-5xl">
              {hasProfile && profile ? (
                isEn ? (
                  <>
                    Hello{" "}
                    <span className="font-editorial text-[1.14em] text-primary">
                      {profile.displayName}
                    </span>
                    , curated care for{" "}
                    {formatSkinTypeLabel(profile.skinType, locale).toLowerCase()}.
                  </>
                ) : (
                  <>
                    Chào{" "}
                    <span className="font-editorial text-[1.14em] text-primary">
                      {profile.displayName}
                    </span>
                    , hôm nay chăm{" "}
                    {formatSkinTypeLabel(profile.skinType, locale).toLowerCase()}{" "}
                    thế nào?
                  </>
                )
              ) : isEn ? (
                <>
                  Understand every bottle{" "}
                  <span className="font-editorial text-[1.14em] text-primary">
                    before
                  </span>{" "}
                  it touches your skin.
                </>
              ) : (
                <>
                  Hiểu từng bảng thành phần{" "}
                  <span className="font-editorial text-[1.14em] text-primary">
                    trước khi
                  </span>{" "}
                  chạm lên da.
                </>
              )}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isEn
                ? "Zero sponsored ratings. Answer 4 quick taps about your skin or capture any bottle label to see what truly fits."
                : "Không quảng cáo tài trợ, không chấm điểm cảm tính. Chỉ cần 4 chạm để lập hồ sơ da hoặc chụp ảnh lọ mỹ phẩm bạn đang cầm trên tay."}
            </p>

            {/* Primary Minimal CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {!hasProfile ? (
                <>
                  <Link
                    href="/onboarding"
                    data-tour="home-primary-cta"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "rounded-full px-6 shadow-sm",
                    )}
                  >
                    <span>
                      {isEn ? "4-Tap Skin Profile" : "Khảo sát da · 4 chạm"}
                    </span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/scan"
                    data-tour="home-scan-cta"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "rounded-full bg-card/70 px-6",
                    )}
                  >
                    <Aperture className="size-4" weight="regular" aria-hidden="true" />
                    <span>{t("nav.scan")}</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/scan"
                    data-tour="home-scan-cta"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "rounded-full px-6 shadow-sm",
                    )}
                  >
                    <Aperture className="size-4" weight="regular" aria-hidden="true" />
                    <span>
                      {isEn ? "Scan a Product" : "Quét sản phẩm mới"}
                    </span>
                  </Link>
                  <Link
                    href="/discover?fit=compatible"
                    data-tour="home-primary-cta"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "rounded-full bg-card/70 px-6",
                    )}
                  >
                    <Compass className="size-4" weight="light" aria-hidden="true" />
                    <span>
                      {isEn ? "Curated for You" : "Gợi ý hợp da bạn"}
                    </span>
                  </Link>
                </>
              )}
            </div>

            {/* Quiet Underline Quick Search */}
            <form
              data-tour="home-search"
              onSubmit={handleQuickSearch}
              className="flex max-w-md items-center gap-2 border-b border-border/80 pb-2 pt-2 transition-colors focus-within:border-primary"
            >
              <MagnifyingGlass
                className="size-4 shrink-0 text-muted-foreground"
                weight="light"
                aria-hidden="true"
              />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={
                  isEn
                    ? "Find a cleanser, serum, sunscreen..."
                    : "Tìm tên sản phẩm, thương hiệu hoặc hoạt chất..."
                }
                aria-label={
                  isEn ? "Quick product search" : "Tìm nhanh sản phẩm"
                }
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
              />
              <button
                type="submit"
                className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full px-2 py-1"
              >
                {isEn ? "Search" : "Tìm"}
              </button>
            </form>

            {showChecklist && (
              <GettingStartedChecklist progress={gettingStarted} onHide={hideChecklist} />
            )}

            {/* Discreet Sample Personas & Step-by-Step Guide Trigger for First-Time Visitors */}
            {!hasProfile && !loading && (
              <div className="space-y-2 pt-1 text-xs text-muted-foreground">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    {isEn ? "Or preview with:" : "Hoặc thử nhanh mẫu da:"}
                  </span>
                  {SAMPLE_PERSONAS.map((persona) => (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={() => handleQuickPersona(persona.id)}
                      className="rounded-full border border-border/80 bg-card/65 px-3 py-1 text-xs font-medium text-foreground/85 transition-colors hover:border-primary/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {persona.profile.displayName}
                    </button>
                  ))}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => openBeginnerGuide(0)}
                    className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
                  >
                    <span>
                      {isEn
                        ? "First time here? Open step-by-step interactive guide →"
                        : "Lần đầu vào web? Xem hướng dẫn từng bước dễ hiểu →"}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Art-Directed Botanical Studio Still-Life */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-primary/10 blur-3xl"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[150px_150px_28px_28px] border border-border/70 bg-card shadow-[0_24px_60px_-20px_rgba(24,44,35,0.2)]">
                <Image
                  src="/images/atelier/hero-botanical-studio.jpg"
                  alt={
                    isEn
                      ? "Botanical serum dropper bottle on warm travertine stone"
                      : "Chai tinh chất thảo mộc tối giản trên đá tự nhiên"
                  }
                  fill
                  sizes="(max-width: 1024px) 320px, 360px"
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent"
                />
              </div>

              {hasProfile && profile && (
                <div className="absolute -bottom-2 -right-2 z-20 rounded-2xl border border-border/80 bg-card/92 px-4 py-2.5 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                    <Drop className="size-3.5 text-primary" weight="regular" aria-hidden="true" />
                    <span>
                      {formatSkinTypeLabel(profile.skinType, locale)}
                    </span>
                    {allSteps.length > 0 && (
                      <>
                        <span className="text-border">·</span>
                        <span className="text-muted-foreground">
                          {completedStepsCount}/{allSteps.length}{" "}
                          {isEn ? "routine" : "bước"}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </FadeInUp>

      {/* Slim Stale Analysis Strip */}
      {staleSnapshots.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-verdict-caution-border/70 bg-verdict-caution-bg/45 px-5 py-3.5 text-sm">
          <div className="flex items-center gap-2.5 text-verdict-caution-fg">
            <WarningCircle className="size-4.5 shrink-0" weight="regular" aria-hidden="true" />
            <span>{t("dashboard.staleAlertTitle")}</span>
          </div>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className="rounded-full"
            onClick={() => handleReanalyze(staleSnapshots[0])}
          >
            <ArrowsClockwise className="size-3.5" aria-hidden="true" />
            <span>{t("dashboard.reanalyzeCta")}</span>
          </Button>
        </div>
      )}

      {/* Compact Personalized Ingredient Map */}
      {hasProfile && profile && (
        <FadeInUp delay={0.05}>
          <SkinIngredientGuidePanel profile={profile} compact />
        </FadeInUp>
      )}

      {/* Calm Two-Column Workspace Snapshot */}
      <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Recent Analyses */}
        <StaggerItem>
          <section data-tour="home-recent-scans" className="flex h-full flex-col justify-between rounded-[26px] border border-border/70 bg-card/75 p-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-medium tracking-tight text-foreground">
                  {t("dashboard.recentScansTitle")}
                </h2>
                <Link
                  href="/scan"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  {isEn ? "Scan label →" : "Quét thêm →"}
                </Link>
              </div>

              {recentScans.length > 0 ? (
                <ul className="mt-4 divide-y divide-border/50">
                  {recentScans.map((scan) => (
                    <li key={scan.id}>
                      <Link
                        href={`/analysis/${scan.id}`}
                        className="group flex min-h-12 items-center justify-between gap-3 py-3 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                            {scan.productName}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {scan.brand ?? (isEn ? "Manual formula" : "Công thức tự nhập")}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <VerdictBadge verdict={scan.verdict} size="sm" />
                          <ArrowUpRight
                            className="size-4 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            weight="light"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "No products analyzed yet. Browse the catalog or snap any label."
                    : "Chưa có sản phẩm nào được kiểm tra. Chọn từ 185 sản phẩm có sẵn hoặc chụp ảnh nhãn."}
                </p>
              )}
            </div>

            {recentScans.length === 0 && (
              <div className="mt-5">
                <Link
                  href="/discover"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  <span>
                    {isEn ? "Open cosmetic gallery" : "Mở thư viện mỹ phẩm"}
                  </span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>
        </StaggerItem>

        {/* Today's Routine */}
        <StaggerItem>
          <section className="flex h-full flex-col justify-between rounded-[26px] border border-border/70 bg-card/75 p-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-medium tracking-tight text-foreground">
                  {t("dashboard.routineTodayTitle")}
                </h2>
                <Link
                  href="/routine"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  {isEn ? "Open routine →" : "Quản lý chu trình →"}
                </Link>
              </div>

              {allSteps.length > 0 ? (
                <div className="mt-4 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {completedStepsCount}/{allSteps.length}{" "}
                        {isEn ? "steps checked today" : "bước hoàn thành hôm nay"}
                      </span>
                      <span className="font-medium text-foreground">
                        {routinePercent}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${routinePercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {allSteps.slice(0, 5).map((step) => {
                      const done = step.completedDates.includes(todayIso);
                      const stepProduct = step.productId
                        ? PRODUCT_BY_ID.get(step.productId)
                        : undefined;
                      const stepLabel =
                        stepProduct?.name ??
                        step.customProductName ??
                        t(`routine.categories.${step.category}`);
                      return (
                        <span
                          key={step.id}
                          className={cn(
                            "rounded-full border px-3 py-1 text-xs",
                            done
                              ? "border-primary/35 bg-primary/10 text-primary font-medium"
                              : "border-border/80 bg-background/70 text-muted-foreground",
                          )}
                        >
                          {stepLabel}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {isEn
                    ? "Track your AM/PM lineup and let SafeLytic spot strong active conflicts."
                    : "Sắp xếp các bước sáng/tối để phát hiện sớm xung đột giữa BHA, Retinol hay Vitamin C."}
                </p>
              )}
            </div>

            <div className="mt-5">
              <Link
                href="/routine"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
              >
                <span>
                  {allSteps.length > 0
                    ? isEn
                      ? "Check off today's steps"
                      : "Cập nhật tick hôm nay"
                    : isEn
                      ? "Build your AM/PM routine"
                      : "Thiết lập chu trình sáng / tối"}
                </span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </StaggerItem>
      </StaggerGrid>
    </div>
  );
}
