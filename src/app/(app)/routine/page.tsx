"use client";

import { useState } from "react";
import Link from "next/link";
import {
  WarningCircle as AlertTriangle,
  CheckCircle as CheckCircle2,
  Compass,
  Moon,
  Plus,
  MagnifyingGlass as Search,
  Prohibit as ShieldAlert,
  CheckCircle as ShieldCheck,
  Leaf as Sparkles,
  Sun,
  Trash as Trash2,
} from "@phosphor-icons/react";
import {
  AnimatedStepPanel,
  FadeInUp,
} from "@/components/shared/motion-primitives";
import { ProductMiniThumb } from "@/components/shared/product-mini-thumb";
import { REACTION_META } from "@/components/shared/skin-reaction-logger";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { PRODUCTS_CATALOG, PRODUCT_BY_ID } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { evaluateRoutineConflicts } from "@/lib/rules/routine-conflict-engine";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type {
  ApplicationType,
  ProductCategory,
  RoutineFrequency,
  RoutinePeriod,
} from "@/types/domain";

const STEP_CATEGORIES: ProductCategory[] = [
  "cleanser",
  "toner",
  "serum",
  "treatment",
  "moisturizer",
  "sunscreen",
];

export default function RoutinePage() {
  const { t, locale } = useT();
  const { routine, profile, reactionLogs } = useSafeLyticData();

  const [activePeriod, setActivePeriod] = useState<RoutinePeriod>("morning");
  const [addMode, setAddMode] = useState<"catalog" | "custom">("catalog");
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("serum");
  const [selectedProductId, setSelectedProductId] = useState<string>(
    PRODUCTS_CATALOG[8]?.id ?? PRODUCTS_CATALOG[0].id,
  );
  const [catalogSearchQuery, setCatalogSearchQuery] = useState<string>("");
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState<
    "all" | ProductCategory
  >("all");
  const [customName, setCustomName] = useState<string>("");
  const [customInci, setCustomInci] = useState<string>("");
  const [customAppType, setCustomAppType] =
    useState<ApplicationType>("leave_on");
  const [frequency, setFrequency] = useState<RoutineFrequency>("daily");

  const todayIso = new Date().toISOString().slice(0, 10);

  if (!routine) {
    return (
      <Card radius="default">
        <CardHeader>
          <CardTitle>{t("common.loading")}</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  const conflicts = evaluateRoutineConflicts(routine, profile);
  const realConflicts = conflicts.filter((c) => c.type !== "smart_split");
  const smartSplits = conflicts.filter((c) => c.type === "smart_split");

  const activeSteps =
    activePeriod === "morning" ? routine.morning : routine.evening;
  const totalStepsCount = routine.morning.length + routine.evening.length;

  const filteredCatalogOptions = PRODUCTS_CATALOG.filter((p) => {
    if (catalogCategoryFilter !== "all" && p.category !== catalogCategoryFilter) {
      return false;
    }
    const q = catalogSearchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    );
  }).slice(0, 40);

  const effectiveSelectedProductId = filteredCatalogOptions.some(
    (p) => p.id === selectedProductId,
  )
    ? selectedProductId
    : (filteredCatalogOptions[0]?.id ?? "");

  const handleAddStep = async (e: React.FormEvent) => {
    e.preventDefault();
    const daysOfWeek =
      frequency === "daily"
        ? [0, 1, 2, 3, 4, 5, 6]
        : frequency === "alternate_days"
          ? [1, 3, 5]
          : [2, 5];

    if (addMode === "catalog") {
      const prod = PRODUCT_BY_ID.get(effectiveSelectedProductId);
      if (!prod) return;
      await SafeLyticRepository.addRoutineStep({
        period: activePeriod,
        category: prod.category,
        productId: prod.id,
        applicationType: prod.applicationType,
        frequency,
        daysOfWeek,
      });
    } else {
      if (!customName.trim()) return;
      await SafeLyticRepository.addRoutineStep({
        period: activePeriod,
        category: selectedCategory,
        customProductName: customName.trim(),
        customInciText: customInci.trim() || undefined,
        applicationType: customAppType,
        frequency,
        daysOfWeek,
      });
      setCustomName("");
      setCustomInci("");
    }
  };

  const handleToggleDone = async (stepId: string) => {
    await SafeLyticRepository.toggleRoutineStepCompletion(stepId, todayIso);
  };

  const handleRemoveStep = async (stepId: string) => {
    await SafeLyticRepository.removeRoutineStep(stepId);
  };

  return (
    <div className="space-y-6">
      {/* Header & Period Switcher */}
      <FadeInUp>
        <Card radius="hero" className="border-border/65 bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-1.5">
            <p className="text-eyebrow font-medium uppercase tracking-[0.08em] text-primary">
              Atelier Routine · AM / PM
            </p>
            <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {t("routine.title")}
            </h1>
            <CardDescription>{t("routine.subtitle")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div data-tour="routine-periods" className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActivePeriod("morning")}
                aria-pressed={activePeriod === "morning"}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-display text-subtitle font-bold transition-all cursor-pointer ${
                  activePeriod === "morning"
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <Sun className="size-4.5" aria-hidden="true" />
                <span>
                  {t("routine.periodMorning")} ({routine.morning.length})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActivePeriod("evening")}
                aria-pressed={activePeriod === "evening"}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-display text-subtitle font-bold transition-all cursor-pointer ${
                  activePeriod === "evening"
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <Moon className="size-4.5" aria-hidden="true" />
                <span>
                  {t("routine.periodEvening")} ({routine.evening.length})
                </span>
              </button>
            </div>
          </CardContent>
        </Card>
      </FadeInUp>

      {/* Helpful Empty Routine Guide + Opt-In Sample Loader */}
      {totalStepsCount === 0 && (
        <Card radius="default" className="border-primary/20 bg-secondary/30">
          <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-display text-label font-bold text-foreground">
                Routine của bạn đang trống
              </p>
              <p className="text-reading text-muted-foreground">
                Hãy thêm từng sản phẩm bạn đang dùng bên dưới, chọn từ trang Khám phá, hoặc nạp nhanh 1 routine mẫu để thử tính năng kiểm tra xung đột.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => void SafeLyticRepository.applySampleRoutine()}
              >
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>Nạp routine mẫu tham khảo</span>
              </Button>
              <Link
                href="/discover?fit=compatible"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                <Compass className="size-3.5" aria-hidden="true" />
                <span>Tìm sản phẩm hợp da</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Module 7: Real-Time Routine Conflict Checker Panel */}
      <Card data-tour="routine-conflicts" radius="default" soft>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              {realConflicts.length > 0 ? (
                <AlertTriangle
                  className="size-5 text-verdict-caution-fg"
                  aria-hidden="true"
                />
              ) : (
                <ShieldCheck
                  className="size-5 text-verdict-compatible-fg"
                  aria-hidden="true"
                />
              )}
              <span>{t("routine.conflictPanelTitle")}</span>
            </CardTitle>
            <Badge
              variant={realConflicts.length > 0 ? "destructive" : "secondary"}
            >
              {realConflicts.length} Cảnh báo xung đột • {smartSplits.length} Phân bổ hợp lý
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {realConflicts.length === 0 && (
            <div className="rounded-2xl border border-verdict-compatible-border bg-verdict-compatible-bg/50 p-3.5 text-reading font-semibold text-verdict-compatible-fg flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              <span>{t("routine.conflictNone")}</span>
            </div>
          )}

          {conflicts.map((item) => {
            const isSmart = item.type === "smart_split";
            const boxStyle = isSmart
              ? "border-verdict-compatible-border bg-verdict-compatible-bg/40 text-verdict-compatible-fg"
              : item.severity === "high"
                ? "border-verdict-avoid-border bg-verdict-avoid-bg/50 text-verdict-avoid-fg"
                : "border-verdict-caution-border bg-verdict-caution-bg/50 text-verdict-caution-fg";

            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 space-y-1.5 ${boxStyle}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-label font-bold flex items-center gap-1.5">
                    {isSmart ? (
                      <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.title}</span>
                  </p>
                  <Badge variant="outline">
                    {item.period === "morning"
                      ? "Buổi sáng"
                      : item.period === "evening"
                        ? "Buổi tối"
                        : "Sáng ↔ Tối"}
                  </Badge>
                </div>
                <p className="text-reading leading-relaxed opacity-90">
                  {item.explanation}
                </p>
                <p className="text-reading font-semibold pt-0.5">
                  Khuyến nghị: {item.recommendation}
                </p>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Active Period Steps List */}
      <AnimatedStepPanel stepKey={activePeriod}>
      <Card radius="default" soft>
        <CardHeader>
          <CardTitle className="text-lg">
            Danh sách các bước{" "}
            {activePeriod === "morning"
              ? t("routine.periodMorning")
              : t("routine.periodEvening")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {activeSteps.length > 0 ? (
            activeSteps.map((step) => {
              const prod = step.productId
                ? PRODUCT_BY_ID.get(step.productId)
                : undefined;
              const isDoneToday = step.completedDates.includes(todayIso);
              const label = prod
                ? `${prod.brand} — ${prod.name}`
                : step.customProductName || "Sản phẩm tự nhập";
              const matchedReaction = reactionLogs.find(
                (entry) =>
                  (step.productId && entry.productId === step.productId) ||
                  entry.productName.toLowerCase() === label.toLowerCase(),
              );

              return (
                <div
                  key={step.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <ProductMiniThumb
                      product={prod}
                      category={step.category}
                      alt={label}
                      size="md"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">
                          Bước #{step.stepOrder} •{" "}
                          {t(`routine.categories.${step.category}`)}
                        </Badge>
                        <Badge variant="outline">
                          {t(`routine.frequencies.${step.frequency}`)}
                        </Badge>
                        <Badge variant="outline">
                          {step.applicationType === "rinse_off"
                            ? t("common.rinseOff")
                            : t("common.leaveOn")}
                        </Badge>
                        {matchedReaction && (
                          <span
                            className={`rounded-full border px-2 py-0.5 text-chip font-medium ${REACTION_META[matchedReaction.status].badgeClass}`}
                          >
                            {locale === "en"
                              ? REACTION_META[matchedReaction.status].labelEn
                              : REACTION_META[matchedReaction.status].labelVi}
                          </span>
                        )}
                      </div>
                      <p className="font-display text-label font-bold text-foreground truncate">
                        {label}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={isDoneToday ? "default" : "outline"}
                      onClick={() => handleToggleDone(step.id)}
                    >
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      <span>
                        {isDoneToday
                          ? t("routine.markedDone")
                          : t("routine.markDone")}
                      </span>
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Xóa bước ${label}`}
                      onClick={() => handleRemoveStep(step.id)}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-reading text-muted-foreground">
              {t("routine.emptyPeriod")}
            </p>
          )}
        </CardContent>
      </Card>
      </AnimatedStepPanel>

      {/* Add Step Form (Searchable Catalog or Custom Product with INCI) */}
      <Card radius="default" soft>
        <CardHeader>
          <CardTitle className="text-lg">{t("routine.addStepCta")}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddStep} className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAddMode("catalog")}
                aria-pressed={addMode === "catalog"}
                className={`min-h-11 rounded-2xl border px-4 py-2 text-chip font-semibold cursor-pointer ${
                  addMode === "catalog"
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-foreground"
                }`}
              >
                {t("routine.catalogOption")}
              </button>
              <button
                type="button"
                onClick={() => setAddMode("custom")}
                aria-pressed={addMode === "custom"}
                className={`min-h-11 rounded-2xl border px-4 py-2 text-chip font-semibold cursor-pointer ${
                  addMode === "custom"
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-foreground"
                }`}
              >
                {t("routine.customOption")}
              </button>
            </div>

            {addMode === "catalog" ? (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      aria-label="Tìm nhanh sản phẩm để thêm"
                      value={catalogSearchQuery}
                      onChange={(e) => setCatalogSearchQuery(e.target.value)}
                      placeholder="Gõ tên sản phẩm hoặc hãng (vd: CeraVe, BHA...)"
                      className="h-11 pl-9 text-reading"
                    />
                  </div>
                  <select
                    aria-label="Lọc theo danh mục"
                    value={catalogCategoryFilter}
                    onChange={(e) =>
                      setCatalogCategoryFilter(
                        e.target.value as "all" | ProductCategory,
                      )
                    }
                    className="h-11 rounded-xl border border-input bg-card px-3 text-reading text-foreground"
                  >
                    <option value="all">Tất cả danh mục</option>
                    {STEP_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {t(`routine.categories.${cat}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <Label htmlFor="routine-catalog-select">
                  Chọn sản phẩm ({filteredCatalogOptions.length} gợi ý khớp)
                </Label>
                <select
                  id="routine-catalog-select"
                  value={effectiveSelectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="min-h-11 w-full rounded-2xl border border-input bg-card px-3 text-reading text-foreground"
                >
                  {filteredCatalogOptions.length > 0 ? (
                    filteredCatalogOptions.map((p) => (
                      <option key={p.id} value={p.id}>
                        [{t(`routine.categories.${p.category}`)}] {p.brand} —{" "}
                        {p.name}
                      </option>
                    ))
                  ) : (
                    <option value="">
                      Không thấy sản phẩm khớp — hãy chuyển tab Tự nhập sản phẩm
                    </option>
                  )}
                </select>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="custom-step-name">
                      {t("routine.customNameLabel")} *
                    </Label>
                    <Input
                      id="custom-step-name"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="VD: Serum BHA 2% tự nhập"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="custom-step-cat">Nhóm bước</Label>
                    <select
                      id="custom-step-cat"
                      value={selectedCategory}
                      onChange={(e) =>
                        setSelectedCategory(e.target.value as ProductCategory)
                      }
                      className="min-h-11 w-full rounded-2xl border border-input bg-card px-3 text-reading text-foreground"
                    >
                      {STEP_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {t(`routine.categories.${cat}`)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="custom-step-apptype">
                    {t("scanner.applicationTypeLabel")}
                  </Label>
                  <select
                    id="custom-step-apptype"
                    value={customAppType}
                    onChange={(e) =>
                      setCustomAppType(e.target.value as ApplicationType)
                    }
                    className="min-h-11 w-full rounded-2xl border border-input bg-card px-3 text-reading text-foreground"
                  >
                    <option value="leave_on">{t("common.leaveOn")}</option>
                    <option value="rinse_off">{t("common.rinseOff")}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="custom-step-inci">
                    {t("routine.customInciLabel")}
                  </Label>
                  <Textarea
                    id="custom-step-inci"
                    rows={2}
                    value={customInci}
                    onChange={(e) => setCustomInci(e.target.value)}
                    placeholder="VD: Aqua, Salicylic Acid, Glycolic Acid, Retinol..."
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="routine-freq-select">
                {t("routine.frequencyLabel")}
              </Label>
              <select
                id="routine-freq-select"
                value={frequency}
                onChange={(e) =>
                  setFrequency(e.target.value as RoutineFrequency)
                }
                className="min-h-11 w-full rounded-2xl border border-input bg-card px-3 text-reading text-foreground"
              >
                <option value="daily">{t("routine.frequencies.daily")}</option>
                <option value="alternate_days">
                  {t("routine.frequencies.alternate_days")}
                </option>
                <option value="weekly_2_3">
                  {t("routine.frequencies.weekly_2_3")}
                </option>
              </select>
            </div>

            <Button type="submit">
              <Plus className="size-4" aria-hidden="true" />
              <span>
                {t("routine.addStepCta")} (
                {activePeriod === "morning"
                  ? t("routine.periodMorning")
                  : t("routine.periodEvening")}
                )
              </span>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
