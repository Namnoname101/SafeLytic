"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Plus,
  RotateCcw,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import { motion } from "motion/react";
import {
  ErrorSummary,
  type ErrorSummaryItem,
} from "@/components/shared/error-summary";
import {
  AnimatedStepPanel,
  FadeInUp,
} from "@/components/shared/motion-primitives";
import { SkinIngredientGuidePanel } from "@/components/shared/skin-ingredient-guide-panel";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { useT } from "@/lib/i18n/use-t";
import { resolveSingleIngredient } from "@/lib/rules/inci-normalizer";
import {
  ACTIVES_HABIT_OPTIONS,
  OIL_RESPONSE_OPTIONS,
  REACTIVITY_OPTIONS,
  deriveSkinTraitsFromQuiz,
  formatExperienceLabel,
  formatSensitivityLabel,
  formatSkinTypeLabel,
  inferQuizAnswersFromProfile,
  searchQuickIngredientsVi,
  type ActivesHabitAnswer,
  type OilResponseAnswer,
  type ReactivityAnswer,
} from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import { cn } from "@/lib/utils";
import type {
  AllergyCertainty,
  AllergyEntry,
  ExperienceLevel,
  SensitivityLevel,
  SkinConcern,
  SkinProfile,
  SkinType,
} from "@/types/domain";

const SKIN_TYPES: SkinType[] = ["oily", "dry", "combination", "normal"];
const SENSITIVITY_LEVELS: SensitivityLevel[] = ["low", "medium", "high"];
const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "beginner",
  "intermediate",
  "enthusiast",
];
const ALL_CONCERNS: Array<{ key: SkinConcern; hintVi: string; hintEn: string }> = [
  { key: "acne", hintVi: "Mụn ẩn, mụn sưng, đầu đen", hintEn: "Breakouts, blackheads, clogged pores" },
  { key: "pores", hintVi: "Đổ dầu chữ T, lỗ chân lông rõ", hintEn: "Oily T-zone & enlarged pores" },
  { key: "dehydration", hintVi: "Khô căng, thiếu nước bề mặt", hintEn: "Tightness & surface dehydration" },
  { key: "redness", hintVi: "Dễ ửng đỏ, châm chích khi đổi đồ", hintEn: "Flushing & stinging sensitivity" },
  { key: "hyperpigmentation", hintVi: "Thâm sau mụn, đốm nâu", hintEn: "Post-acne marks & uneven tone" },
  { key: "dullness", hintVi: "Thiếu sức sống, kém rạng rỡ", hintEn: "Tired & dull complexion" },
  { key: "barrier_damage", hintVi: "Đang bong tróc, rát sau treatment", hintEn: "Flaking or over-exfoliated barrier" },
  { key: "aging", hintVi: "Nếp nhăn mảnh, kém đàn hồi", hintEn: "Fine lines & early elasticity loss" },
];

const FRIENDLY_WATCHLIST_PRESETS: Array<{
  id: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}> = [
  {
    id: "ing-parfum",
    titleVi: "Hương liệu (Parfum / Fragrance)",
    titleEn: "Fragrance (Parfum)",
    descVi: "Dễ gây đỏ rát, châm chích da nhạy cảm",
    descEn: "Common trigger for sensitive skin",
  },
  {
    id: "ing-alcohol-denat",
    titleVi: "Cồn khô (Alcohol Denat.)",
    titleEn: "Drying Alcohol (Alcohol Denat.)",
    descVi: "Dễ làm khô căng khi đứng đầu bảng",
    descEn: "Can strip moisture in high amounts",
  },
  {
    id: "ing-sodium-lauryl-sulfate",
    titleVi: "Chất tạo bọt mạnh (SLS)",
    titleEn: "Harsh Surfactant (SLS)",
    descVi: "Có thể gây khô rít sau khi rửa mặt",
    descEn: "Harsh foaming cleanser agent",
  },
  {
    id: "ing-methylisothiazolinone",
    titleVi: "Chất bảo quản MIT",
    titleEn: "Preservative MIT",
    descVi: "Nguy cơ cao gây viêm da tiếp xúc",
    descEn: "High contact dermatitis risk",
  },
  {
    id: "ing-cocos-nucifera-oil",
    titleVi: "Dầu dừa (Cocos Nucifera Oil)",
    titleEn: "Coconut Oil",
    descVi: "Dễ bít tắc lỗ chân lông với da dầu mụn",
    descEn: "Comedogenic for oily, acne skin",
  },
  {
    id: "ing-isopropyl-myristate",
    titleVi: "Isopropyl Myristate",
    titleEn: "Isopropyl Myristate",
    descVi: "Chỉ số sinh nhân mụn cao (5/5)",
    descEn: "High comedogenic rating (5/5)",
  },
];

export default function OnboardingPage() {
  const { t, locale } = useT();
  const { profile } = useSafeLyticData();
  const topRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [displayName, setDisplayName] = useState<string>("");

  // Step 1 diagnostic quiz state
  const [oilResponse, setOilResponse] = useState<OilResponseAnswer>("shine_tzone");
  const [reactivity, setReactivity] = useState<ReactivityAnswer>("occasional_active");
  const [activesHabit, setActivesHabit] = useState<ActivesHabitAnswer>("basic_only");
  const [manualOverrideOpen, setManualOverrideOpen] = useState<boolean>(false);

  const [skinType, setSkinType] = useState<SkinType>("combination");
  const [sensitivityLevel, setSensitivityLevel] =
    useState<SensitivityLevel>("medium");
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceLevel>("beginner");

  const [concerns, setConcerns] = useState<SkinConcern[]>([]);
  const [allergies, setAllergies] = useState<AllergyEntry[]>([]);
  const [newAllergyName, setNewAllergyName] = useState<string>("");
  const [newAllergyCertainty, setNewAllergyCertainty] =
    useState<AllergyCertainty>("confirmed");
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [consentChecked, setConsentChecked] = useState<boolean>(false);
  const [errors, setErrors] = useState<ErrorSummaryItem[]>([]);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);
  const [savedNotice, setSavedNotice] = useState<string>("");
  const [completedProfile, setCompletedProfile] = useState<SkinProfile | null>(null);

  useEffect(() => {
    let active = true;
    void SafeLyticRepository.getSkinProfile().then((loaded) => {
      if (!active || !loaded) return;
      const inferred = inferQuizAnswersFromProfile(loaded);
      setOilResponse(inferred.oilResponse);
      setReactivity(inferred.reactivity);
      setActivesHabit(inferred.activesHabit);
      setDisplayName(loaded.displayName ?? "");
      setSkinType(loaded.skinType);
      setSensitivityLevel(loaded.sensitivityLevel);
      setExperienceLevel(loaded.experienceLevel);
      setConcerns(loaded.concerns);
      setAllergies(loaded.allergies);
      setWatchlistIds(loaded.watchlistIngredientIds);
      setConsentChecked(Boolean(loaded.consentAcceptedAt));
    });
    return () => {
      active = false;
    };
  }, []);

  const goToStep = (nextStep: number) => {
    setDirection(nextStep >= step ? 1 : -1);
    setStep(nextStep);
    setErrors([]);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const applyQuizTraitChange = (
    nextOil: OilResponseAnswer,
    nextReact: ReactivityAnswer,
    nextHabit: ActivesHabitAnswer,
  ) => {
    const derived = deriveSkinTraitsFromQuiz({
      oilResponse: nextOil,
      reactivity: nextReact,
      activesHabit: nextHabit,
    });
    setSkinType(derived.skinType);
    setSensitivityLevel(derived.sensitivityLevel);
    setExperienceLevel(derived.experienceLevel);
  };

  const handleLoadPersona = async (personaId: string) => {
    const applied = await SafeLyticRepository.applyPersona(personaId);
    if (applied) {
      const inferred = inferQuizAnswersFromProfile(applied);
      setOilResponse(inferred.oilResponse);
      setReactivity(inferred.reactivity);
      setActivesHabit(inferred.activesHabit);
      setDisplayName(applied.displayName ?? "");
      setSkinType(applied.skinType);
      setSensitivityLevel(applied.sensitivityLevel);
      setExperienceLevel(applied.experienceLevel);
      setConcerns(applied.concerns);
      setAllergies(applied.allergies);
      setWatchlistIds(applied.watchlistIngredientIds);
      setConsentChecked(true);
      setErrors([]);
      setSavedNotice(
        `Đã nạp hồ sơ mẫu: ${applied.displayName ?? personaId}`,
      );
      setCompletedProfile(applied);
      setDirection(1);
      setStep(5);
    }
  };

  const toggleConcern = (c: SkinConcern) => {
    setConcerns((prev) =>
      prev.includes(c) ? prev.filter((item) => item !== c) : [...prev, c],
    );
  };

  const toggleWatchlist = (ingId: string) => {
    setWatchlistIds((prev) =>
      prev.includes(ingId)
        ? prev.filter((id) => id !== ingId)
        : [...prev, ingId],
    );
  };

  const handleAddAllergy = (customName?: string, customId?: string) => {
    const trimmed = (customName ?? newAllergyName).trim();
    if (!trimmed) return;
    const resolved = customId
      ? { ingredient: { id: customId, inciName: trimmed } }
      : resolveSingleIngredient(trimmed);
    const finalName = resolved.ingredient?.inciName ?? trimmed;
    const finalId = customId ?? resolved.ingredient?.id;

    if (
      allergies.some(
        (a) =>
          a.ingredientName.toLowerCase() === finalName.toLowerCase() ||
          (finalId && a.matchedIngredientId === finalId),
      )
    ) {
      setNewAllergyName("");
      return;
    }

    const entry: AllergyEntry = {
      id: generateUuidV7(),
      ingredientName: finalName,
      matchedIngredientId: finalId,
      certainty: newAllergyCertainty,
    };
    setAllergies((prev) => [...prev, entry]);
    setNewAllergyName("");
  };

  const handleRemoveAllergy = (id: string) => {
    setAllergies((prev) => prev.filter((a) => a.id !== id));
  };

  const autocompleteMatches =
    newAllergyName.trim().length >= 2
      ? searchQuickIngredientsVi(newAllergyName, 6)
      : [];

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: ErrorSummaryItem[] = [];

    if (!skinType) {
      nextErrors.push({
        fieldId: "field-skin-type",
        message: t("onboarding.validation.skinTypeRequired"),
      });
    }

    if (!consentChecked) {
      nextErrors.push({
        fieldId: "field-consent-checkbox",
        message: t("onboarding.validation.consentRequired"),
      });
    }

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      setFocusTrigger((n) => n + 1);
      return;
    }

    setErrors([]);
    const now = new Date().toISOString();
    const saved = await SafeLyticRepository.saveSkinProfile({
      id: profile?.id ?? generateUuidV7(),
      personaId: undefined,
      displayName:
        displayName.trim() || (locale === "en" ? "SafeLytic Member" : "Hồ sơ của tôi"),
      skinType,
      sensitivityLevel,
      concerns,
      allergies,
      watchlistIngredientIds: watchlistIds,
      goals: concerns.map((c) => t(`onboarding.concerns.${c}`)),
      experienceLevel,
      consentAcceptedAt: now,
      updatedAt: now,
      syncStatus: "pending_push",
    });

    setCompletedProfile(saved);
    setDirection(1);
    setStep(5);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const progressPct = step >= 5 ? 100 : step * 25;

  return (
    <div ref={topRef} className="space-y-5">
      {/* Header + Animated Progress Bar */}
      <FadeInUp>
        <Card radius="hero" className="bg-card/95 backdrop-blur-md">
          <CardHeader className="space-y-3 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="secondary">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>
                  {step >= 5
                    ? locale === "en"
                      ? "Survey Complete"
                      : "Hoàn tất khảo sát"
                    : t("onboarding.stepCounter", { current: step, total: 4 })}
                </span>
              </Badge>
              <Badge variant="outline">
                {locale === "en" ? "Under 60 seconds" : "Khoảng 60 giây"}
              </Badge>
            </div>

            <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              {step >= 5
                ? locale === "en"
                  ? "Your Personalized Skin Blueprint"
                  : "Kết quả khảo sát làn da của bạn"
                : t("onboarding.title")}
            </h1>
            <CardDescription>
              {step >= 5
                ? locale === "en"
                  ? "Your device profile is saved. Below are ingredients matched to your skin."
                  : "Hồ sơ da đã được lưu trên thiết bị. Dưới đây là gợi ý thành phần nên tìm và nên tránh dành riêng cho bạn."
                : t("onboarding.subtitle")}
            </CardDescription>

            {/* Animated Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </CardHeader>

          {step === 1 && (
            <CardContent className="pt-0 space-y-2.5">
              <div className="rounded-2xl border border-border/80 bg-card-soft/75 p-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-medium text-muted-foreground">
                    {t("onboarding.personaQuickTitle")}:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_PERSONAS.map((p) => (
                      <Button
                        key={p.id}
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => handleLoadPersona(p.id)}
                        className="h-8 text-xs"
                      >
                        <UserCheck className="size-3.5 text-primary" aria-hidden="true" />
                        <span>{locale === "vi" ? p.badgeVi : p.badgeEn}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              {savedNotice && (
                <p
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-verdict-compatible-fg"
                >
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  <span>{savedNotice}</span>
                </p>
              )}
            </CardContent>
          )}
        </Card>
      </FadeInUp>

      <ErrorSummary errors={errors} focusTrigger={focusTrigger} />

      {/* Compact Single-Line Step Indicator Tabs (hidden on final result view) */}
      {step <= 4 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { num: 1, label: t("onboarding.steps.skinTypeTitle") },
            { num: 2, label: t("onboarding.steps.concernsTitle") },
            { num: 3, label: t("onboarding.steps.allergiesTitle") },
            { num: 4, label: t("onboarding.steps.consentTitle") },
          ].map((item) => {
            const active = step === item.num;
            const done = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => goToStep(item.num)}
                className={`relative flex min-h-11 items-center gap-2 rounded-2xl border px-3 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : done
                      ? "border-verdict-compatible-border/60 bg-verdict-compatible-bg/40 text-verdict-compatible-fg"
                      : "border-border bg-card text-foreground hover:bg-accent"
                }`}
              >
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-background/20 font-mono text-xs">
                  {done ? <Check className="size-3.5" aria-hidden="true" /> : item.num}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Animated Multi-Step Survey + Result Screen */}
      {step <= 4 ? (
        <form onSubmit={handleFinalSubmit} noValidate>
          <AnimatedStepPanel stepKey={step} direction={direction}>
            {/* Step 1: Natural Behavioral Questions -> Auto Skin Classification */}
            {step === 1 && (
              <Card radius="default" soft>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">
                    {locale === "en"
                      ? "How does your skin behave day-to-day?"
                      : "Làn da của bạn thường phản ứng thế nào?"}
                  </CardTitle>
                  <CardDescription>
                    {locale === "en"
                      ? "Answer based on how your face feels — SafeLytic calculates your skin type automatically."
                      : "Chọn theo cảm nhận thực tế, hệ thống sẽ tự phân loại da cho bạn (không cần tự đoán)."}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="field-display-name">
                      {locale === "en"
                        ? "Your name or nickname (optional)"
                        : "Tên gọi của bạn (tùy chọn)"}
                    </Label>
                    <Input
                      id="field-display-name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="VD: Lan Anh, Minh..."
                    />
                  </div>

                  {/* Q1: Post-cleanse feel -> Skin Type */}
                  <div id="field-skin-type" tabIndex={-1} className="space-y-2.5">
                    <Label className="text-sm font-bold text-foreground">
                      1. Sau khi rửa mặt 1–2 tiếng (chưa bôi gì), da bạn thấy thế nào? *
                    </Label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {OIL_RESPONSE_OPTIONS.map((opt) => {
                        const selected = oilResponse === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setOilResponse(opt.value);
                              applyQuizTraitChange(opt.value, reactivity, activesHabit);
                            }}
                            aria-pressed={selected}
                            className={`flex flex-col items-start gap-1 rounded-2xl border p-3.5 text-left transition-all cursor-pointer active:scale-[0.99] ${
                              selected
                                ? "border-primary bg-secondary/85 text-secondary-foreground ring-2 ring-primary/25 shadow-xs"
                                : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/50"
                            }`}
                          >
                            <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">
                              <span>{locale === "en" ? opt.titleEn : opt.titleVi}</span>
                              {selected && (
                                <CheckCircle2
                                  className="size-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span className="text-xs leading-relaxed text-muted-foreground">
                              {locale === "en" ? opt.descEn : opt.descVi}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q2: Reactivity -> Sensitivity */}
                  <div className="space-y-2.5">
                    <Label className="text-sm font-bold text-foreground">
                      2. Khi đổi mỹ phẩm mới hoặc đi nắng gió, da có dễ đỏ rát/châm chích?
                    </Label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {REACTIVITY_OPTIONS.map((opt) => {
                        const selected = reactivity === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setReactivity(opt.value);
                              applyQuizTraitChange(oilResponse, opt.value, activesHabit);
                            }}
                            aria-pressed={selected}
                            className={`flex flex-col items-start gap-1 rounded-2xl border p-3.5 text-left transition-all cursor-pointer active:scale-[0.99] ${
                              selected
                                ? "border-primary bg-secondary/85 text-secondary-foreground ring-2 ring-primary/25 shadow-xs"
                                : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/50"
                            }`}
                          >
                            <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">
                              <span>{locale === "en" ? opt.titleEn : opt.titleVi}</span>
                              {selected && (
                                <CheckCircle2
                                  className="size-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span className="text-xs leading-relaxed text-muted-foreground">
                              {locale === "en" ? opt.descEn : opt.descVi}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q3: Experience */}
                  <div className="space-y-2.5">
                    <Label className="text-sm font-bold text-foreground">
                      3. Thói quen chăm da hiện tại của bạn đang ở mức nào?
                    </Label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {ACTIVES_HABIT_OPTIONS.map((opt) => {
                        const selected = activesHabit === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setActivesHabit(opt.value);
                              applyQuizTraitChange(oilResponse, reactivity, opt.value);
                            }}
                            aria-pressed={selected}
                            className={`flex flex-col items-start gap-1 rounded-2xl border p-3.5 text-left transition-all cursor-pointer active:scale-[0.99] ${
                              selected
                                ? "border-primary bg-secondary/85 text-secondary-foreground ring-2 ring-primary/25 shadow-xs"
                                : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/50"
                            }`}
                          >
                            <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">
                              <span>{locale === "en" ? opt.titleEn : opt.titleVi}</span>
                              {selected && (
                                <CheckCircle2
                                  className="size-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span className="text-xs leading-relaxed text-muted-foreground">
                              {locale === "en" ? opt.descEn : opt.descVi}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Diagnostic Preview + Optional Manual Override */}
                  <div className="rounded-2xl border border-primary/25 bg-secondary/35 p-3.5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Kết quả nhận định tạm thời
                        </p>
                        <p className="font-display text-sm font-bold text-foreground">
                          {formatSkinTypeLabel(skinType, locale)} •{" "}
                          {formatSensitivityLabel(sensitivityLevel, locale)} •{" "}
                          {formatExperienceLabel(experienceLevel, locale)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setManualOverrideOpen((p) => !p)}
                      >
                        {manualOverrideOpen ? "Ẩn chỉnh tay" : "Tự chỉnh tay"}
                      </Button>
                    </div>

                    {manualOverrideOpen && (
                      <div className="grid grid-cols-1 gap-3 border-t border-border/60 pt-3 sm:grid-cols-3">
                        <div className="space-y-1.5">
                          <Label className="text-xs">Loại da</Label>
                          <div className="flex flex-wrap gap-1.5">
                            {SKIN_TYPES.map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => setSkinType(st)}
                                className={`rounded-full border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                                  skinType === st
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-foreground"
                                }`}
                              >
                                {t(`onboarding.skinTypes.${st}`)}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <Label className="text-xs">Nhạy cảm</Label>
                          <div className="flex flex-wrap gap-1.5">
                            {SENSITIVITY_LEVELS.map((lvl) => (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => setSensitivityLevel(lvl)}
                                className={`rounded-full border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                                  sensitivityLevel === lvl
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-foreground"
                                }`}
                              >
                                {t(`onboarding.sensitivityLevels.${lvl}`)}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <Label className="text-xs">Kinh nghiệm</Label>
                          <div className="flex flex-wrap gap-1.5">
                            {EXPERIENCE_LEVELS.map((exp) => (
                              <button
                                key={exp}
                                type="button"
                                onClick={() => setExperienceLevel(exp)}
                                className={`rounded-full border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                                  experienceLevel === exp
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-foreground"
                                }`}
                              >
                                {t(`onboarding.experienceLevels.${exp}`)}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <Button type="button" size="lg" onClick={() => goToStep(2)}>
                      <span>{t("common.next")}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Skin Concerns */}
            {step === 2 && (
              <Card radius="default" soft>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("onboarding.steps.concernsTitle")}
                  </CardTitle>
                  <CardDescription>
                    Chọn một hoặc nhiều vấn đề da bạn muốn tập trung xử lý để SafeLytic tính chất phù hợp nhất.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {ALL_CONCERNS.map((c) => {
                      const selected = concerns.includes(c.key);
                      return (
                        <button
                          key={c.key}
                          type="button"
                          onClick={() => toggleConcern(c.key)}
                          aria-pressed={selected}
                          className={`flex flex-col items-start gap-1 rounded-2xl border p-3.5 text-left transition-all cursor-pointer active:scale-[0.99] ${
                            selected
                              ? "border-primary bg-secondary/85 text-secondary-foreground ring-2 ring-primary/25 shadow-xs"
                              : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/50"
                          }`}
                        >
                          <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">
                            <span>{t(`onboarding.concerns.${c.key}`)}</span>
                            {selected && (
                              <CheckCircle2
                                className="size-4 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {locale === "en" ? c.hintEn : c.hintVi}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => goToStep(1)}
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                      <span>{t("common.back")}</span>
                    </Button>
                    <Button type="button" size="lg" onClick={() => goToStep(3)}>
                      <span>{t("common.next")}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Allergies & Avoid List with Vietnamese Autocomplete */}
            {step === 3 && (
              <Card radius="default" soft>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("onboarding.steps.allergiesTitle")}
                  </CardTitle>
                  <CardDescription>
                    Bỏ qua nếu chưa từng dị ứng gì, hoặc tìm nhanh tên tiếng Việt / tiếng Anh những chất từng khiến da bạn mẩn đỏ, nổi mụn.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-3 rounded-2xl border border-border bg-muted/30 p-4">
                    <Label htmlFor="allergy-input">
                      {t("onboarding.allergyInputLabel")}
                    </Label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <div className="relative flex-1">
                        <Search
                          className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <Input
                          id="allergy-input"
                          value={newAllergyName}
                          onChange={(e) => setNewAllergyName(e.target.value)}
                          placeholder={t("onboarding.allergyPlaceholder")}
                          className="pl-9"
                        />
                      </div>
                      <select
                        aria-label="Mức độ phản ứng"
                        value={newAllergyCertainty}
                        onChange={(e) =>
                          setNewAllergyCertainty(
                            e.target.value as AllergyCertainty,
                          )
                        }
                        className="min-h-11 rounded-2xl border border-input bg-card px-3 text-sm text-foreground"
                      >
                        <option value="confirmed">
                          {t("onboarding.allergyCertaintyConfirmed")}
                        </option>
                        <option value="self_reported">
                          {t("onboarding.allergyCertaintySelf")}
                        </option>
                      </select>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => handleAddAllergy()}
                        disabled={!newAllergyName.trim()}
                      >
                        <Plus className="size-4" aria-hidden="true" />
                        <span>{t("onboarding.addAllergy")}</span>
                      </Button>
                    </div>

                    {autocompleteMatches.length > 0 && (
                      <div className="rounded-xl border border-border bg-card p-1.5 shadow-sm space-y-1">
                        <p className="px-2 py-1 text-xs font-medium text-muted-foreground">
                          Gợi ý khớp từ điển thành phần:
                        </p>
                        {autocompleteMatches.map((ing) => (
                          <button
                            key={ing.id}
                            type="button"
                            onClick={() => handleAddAllergy(ing.inciName, ing.id)}
                            className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-secondary/70 cursor-pointer"
                          >
                            <span>
                              <strong className="text-foreground">
                                {ing.inciName}
                              </strong>{" "}
                              <span className="text-muted-foreground">
                                — {ing.viName}
                              </span>
                            </span>
                            <span className="font-semibold text-primary">
                              + Chọn
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {allergies.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {allergies.map((al) => (
                          <span
                            key={al.id}
                            className="inline-flex items-center gap-2 rounded-full border border-verdict-avoid-border bg-verdict-avoid-bg px-3 py-1 text-xs font-semibold text-verdict-avoid-fg"
                          >
                            <span>
                              {al.ingredientName} (
                              {al.certainty === "confirmed"
                                ? "Tránh tuyệt đối"
                                : "Từng kích ứng"}
                              )
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveAllergy(al.id)}
                              aria-label={`Xóa ${al.ingredientName}`}
                              className="hover:opacity-75 cursor-pointer"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <Label>Nhóm thành phần nhiều người chọn tránh (bấm để chọn nhanh):</Label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {FRIENDLY_WATCHLIST_PRESETS.map((preset) => {
                        const active = watchlistIds.includes(preset.id);
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => toggleWatchlist(preset.id)}
                            aria-pressed={active}
                            className={`flex flex-col items-start gap-0.5 rounded-2xl border p-3 text-left transition-all cursor-pointer active:scale-[0.99] ${
                              active
                                ? "border-verdict-avoid-border bg-verdict-avoid-bg/85 text-verdict-avoid-fg ring-1 ring-verdict-avoid-border/40"
                                : "border-border bg-card text-foreground hover:bg-muted/60"
                            }`}
                          >
                            <span className="flex w-full items-center justify-between gap-2 text-xs font-semibold">
                              <span>
                                {locale === "en" ? preset.titleEn : preset.titleVi}
                              </span>
                              {active && (
                                <Check className="size-3.5 shrink-0" aria-hidden="true" />
                              )}
                            </span>
                            <span className="text-xs opacity-80">
                              {locale === "en" ? preset.descEn : preset.descVi}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => goToStep(2)}
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                      <span>{t("common.back")}</span>
                    </Button>
                    <Button type="button" size="lg" onClick={() => goToStep(4)}>
                      <span>{t("common.next")}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Consent & Summary Preview */}
            {step === 4 && (
              <Card radius="default" soft>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
                    <span>{t("onboarding.steps.consentTitle")}</span>
                  </CardTitle>
                  <CardDescription>{t("privacy.decreeSummary")}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Tóm tắt thông tin bạn vừa chọn
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">
                        {formatSkinTypeLabel(skinType, locale)}
                      </Badge>
                      <Badge variant="outline">
                        {formatSensitivityLabel(sensitivityLevel, locale)}
                      </Badge>
                      <Badge variant="outline">
                        {formatExperienceLabel(experienceLevel, locale)}
                      </Badge>
                      {concerns.map((c) => (
                        <Badge key={c} variant="outline">
                          {t(`onboarding.concerns.${c}`)}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm space-y-1.5">
                    <p className="font-semibold text-foreground">
                      {t("disclaimer.title")}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t("disclaimer.medicalFull")}
                    </p>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
                    <Checkbox
                      id="field-consent-checkbox"
                      checked={consentChecked}
                      onCheckedChange={(val) => {
                        setConsentChecked(val);
                        if (val) setErrors([]);
                      }}
                      aria-describedby="consent-error-text"
                    />
                    <div className="space-y-1">
                      <Label
                        htmlFor="field-consent-checkbox"
                        className="cursor-pointer leading-relaxed text-sm"
                      >
                        {t("onboarding.consentCheckboxLabel")}
                      </Label>
                      {errors.some(
                        (err) => err.fieldId === "field-consent-checkbox",
                      ) && (
                        <p
                          id="consent-error-text"
                          className="text-xs font-semibold text-destructive"
                        >
                          {t("onboarding.consentRequiredError")}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => goToStep(3)}
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                      <span>{t("common.back")}</span>
                    </Button>
                    <Button type="submit" size="lg">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      <span>{t("onboarding.submitComplete")}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </AnimatedStepPanel>
        </form>
      ) : (
        /* Step 5: Personalized Skin Result Reveal & Ingredient Blueprint */
        <AnimatedStepPanel stepKey="result-reveal" direction={1} className="space-y-5">
          <SkinIngredientGuidePanel profile={completedProfile ?? profile} />

          <Card radius="default" className="bg-card">
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-display text-base font-bold text-foreground">
                  Bước tiếp theo dành cho bạn
                </p>
                <p className="text-xs text-muted-foreground">
                  Dùng hồ sơ vừa lập để lọc nhanh mỹ phẩm hợp da hoặc quét ngay sản phẩm bạn đang có.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/discover?fit=compatible"
                  className={cn(buttonVariants({ variant: "default", size: "default" }))}
                >
                  <Compass className="size-4" aria-hidden="true" />
                  <span>Xem sản phẩm hợp da bạn</span>
                </Link>
                <Link
                  href="/scan"
                  className={cn(buttonVariants({ variant: "secondary", size: "default" }))}
                >
                  <ScanLine className="size-4" aria-hidden="true" />
                  <span>Quét sản phẩm đang dùng</span>
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => goToStep(1)}
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  <span>Làm lại khảo sát</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </AnimatedStepPanel>
      )}
    </div>
  );
}
