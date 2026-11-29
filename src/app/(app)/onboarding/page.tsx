"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MagnifyingGlass,
  Plus,
  X,
} from "@phosphor-icons/react";
import { SkinTraitGlyph } from "@/components/shared/atelier-art";
import {
  ErrorSummary,
  type ErrorSummaryItem,
} from "@/components/shared/error-summary";
import { openBeginnerGuide } from "@/components/shared/first-visit-guide";
import { AnimatedStepPanel } from "@/components/shared/motion-primitives";
import { SkinIngredientGuidePanel } from "@/components/shared/skin-ingredient-guide-panel";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SurveyWelcome } from "@/components/guide/survey-welcome";
import { useGuideFlag } from "@/components/guide/use-guide-flag";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { WELCOME_SEEN_KEY } from "@/lib/guide/guide-storage";
import { shouldShowSurveyWelcome } from "@/lib/guide/welcome-visibility";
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
import { setGuestModeEnabled } from "@/lib/storage/onboarding-flags";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import { cn } from "@/lib/utils";
import type {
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

const ALL_CONCERNS: Array<{ key: SkinConcern; vi: string; en: string }> = [
  { key: "acne", vi: "Mụn & bít tắc", en: "Breakouts & pores" },
  { key: "pores", vi: "Đổ dầu & lỗ chân lông", en: "Oiliness & pores" },
  { key: "dehydration", vi: "Khô căng thiếu nước", en: "Dehydration" },
  { key: "redness", vi: "Dễ ửng đỏ / kích ứng", en: "Redness & stinging" },
  { key: "hyperpigmentation", vi: "Thâm mụn & đốm nâu", en: "Dark marks" },
  { key: "dullness", vi: "Kém rạng rỡ", en: "Dullness" },
  { key: "barrier_damage", vi: "Hàng rào da đang yếu", en: "Compromised barrier" },
  { key: "aging", vi: "Nếp nhăn & đàn hồi", en: "Fine lines & firmness" },
];

const QUICK_AVOID_PRESETS = [
  { id: "ing-parfum", vi: "Hương liệu", en: "Fragrance (Parfum)" },
  { id: "ing-alcohol-denat", vi: "Cồn khô", en: "Alcohol Denat." },
  { id: "ing-sodium-lauryl-sulfate", vi: "SLS tạo bọt mạnh", en: "Harsh SLS" },
  { id: "ing-cocos-nucifera-oil", vi: "Dầu dừa (dễ bí)", en: "Coconut Oil" },
  { id: "ing-methylisothiazolinone", vi: "Bảo quản MIT", en: "MIT Preservative" },
];

export default function OnboardingPage() {
  const { t, locale } = useT();
  const router = useRouter();
  const { profile, loading } = useSafeLyticData();
  const [welcomeSeen, markWelcomeSeen] = useGuideFlag(WELCOME_SEEN_KEY);
  const topRef = useRef<HTMLDivElement>(null);
  const questionOneHeadingRef = useRef<HTMLHeadingElement>(null);
  const welcomeWasShownRef = useRef(false);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isEn = locale === "en";

  // Steps 1..4 = quick quiz; Step 5 = result reveal
  const [step, setStep] = useState<number>(1);
  const [displayName, setDisplayName] = useState<string>("");

  const [oilResponse, setOilResponse] =
    useState<OilResponseAnswer>("shine_tzone");
  const [reactivity, setReactivity] =
    useState<ReactivityAnswer>("occasional_active");
  const [activesHabit, setActivesHabit] =
    useState<ActivesHabitAnswer>("basic_only");

  const [skinType, setSkinType] = useState<SkinType>("combination");
  const [sensitivityLevel, setSensitivityLevel] =
    useState<SensitivityLevel>("medium");
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceLevel>("beginner");

  const [concerns, setConcerns] = useState<SkinConcern[]>([]);
  const [allergies, setAllergies] = useState<AllergyEntry[]>([]);
  const [newAllergyName, setNewAllergyName] = useState<string>("");
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [consentChecked, setConsentChecked] = useState<boolean>(true);
  const [errors, setErrors] = useState<ErrorSummaryItem[]>([]);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);
  const [completedProfile, setCompletedProfile] = useState<SkinProfile | null>(
    null,
  );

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
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, []);

  const clearPendingAdvance = () => {
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  };

  const goToStep = (next: number) => {
    clearPendingAdvance();
    setStep(Math.max(1, Math.min(5, next)));
  };

  const syncTraitsAndAdvance = (
    nextOil: OilResponseAnswer,
    nextReactivity: ReactivityAnswer,
    nextHabit: ActivesHabitAnswer,
    nextStep: number,
  ) => {
    const derived = deriveSkinTraitsFromQuiz({
      oilResponse: nextOil,
      reactivity: nextReactivity,
      activesHabit: nextHabit,
    });
    setSkinType(derived.skinType);
    setSensitivityLevel(derived.sensitivityLevel);
    setExperienceLevel(derived.experienceLevel);

    clearPendingAdvance();
    autoAdvanceRef.current = setTimeout(() => {
      setStep(nextStep);
    }, 240);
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
      setCompletedProfile(applied);
      if (!profile) {
        openBeginnerGuide(0, "/");
      }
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
      certainty: "confirmed",
    };

    setAllergies((prev) => [...prev, entry]);
    setNewAllergyName("");
  };

  const handleRemoveAllergy = (id: string) => {
    setAllergies((prev) => prev.filter((a) => a.id !== id));
  };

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
        displayName.trim() || (isEn ? "My Skin Profile" : "Hồ sơ của tôi"),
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
    openBeginnerGuide(0, "/");
    setStep(5);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSkipAsGuest = () => {
    setGuestModeEnabled(true);
    openBeginnerGuide(0, "/");
    router.push("/");
  };

  const quickAllergySuggestions = newAllergyName.trim()
    ? searchQuickIngredientsVi(newAllergyName, 4)
    : [];

  const activeProfile = completedProfile ?? profile;
  const showWelcome =
    step === 1 &&
    !loading &&
    shouldShowSurveyWelcome({
      hasProfile: Boolean(profile ?? completedProfile),
      welcomeSeen,
    });
  const hideStepOne = step === 1 && (loading || showWelcome);

  // Leaving the welcome cards unmounts the focused button; hand focus to question 1 instead
  // of letting it fall to <body>.
  useEffect(() => {
    if (welcomeWasShownRef.current && !showWelcome) {
      questionOneHeadingRef.current?.focus();
    }
    welcomeWasShownRef.current = showWelcome;
  }, [showWelcome]);

  const progressPct = step >= 5 ? 100 : step * 25;

  return (
    <div ref={topRef} className="mx-auto max-w-2xl space-y-6 pb-8">
      {/* Slim Editorial Progress Bar */}
      {step <= 4 && !hideStepOne && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-chip text-muted-foreground">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-foreground/80 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>{isEn ? "Back" : "Quay lại"}</span>
              </button>
            ) : (
              <span className="text-eyebrow font-medium uppercase tracking-[0.08em] text-primary">
                {isEn ? "Skin Studio · 4 Taps" : "Khảo sát da · 4 chạm"}
              </span>
            )}
            <span className="font-mono text-chip tabular-nums">
              0{step} / 04
            </span>
          </div>

          <div className="h-1 w-full overflow-hidden rounded-full bg-border/60">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      <ErrorSummary errors={errors} focusTrigger={focusTrigger} />

      <form onSubmit={handleFinalSubmit} noValidate>
        <AnimatedStepPanel stepKey={step}>
          {/* SLIDE 1: Oil & Hydration Response */}
          {showWelcome && (
            <SurveyWelcome
              onStartSurvey={markWelcomeSeen}
              onExploreAsGuest={() => {
                markWelcomeSeen();
                handleSkipAsGuest();
              }}
            />
          )}

          {step === 1 && !hideStepOne && (
            <div className="space-y-6 pt-2">
              <div className="space-y-2">
                <h1
                  ref={questionOneHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl font-medium tracking-tight text-foreground focus:outline-none sm:text-4xl"
                >
                  {isEn
                    ? "How does your skin feel 2 hours after cleansing?"
                    : "Sau khi rửa mặt 2 tiếng (chưa bôi kem), da bạn thấy thế nào?"}
                </h1>
                <p className="text-reading text-muted-foreground">
                  {isEn
                    ? "Tap one card to continue automatically."
                    : "Chạm chọn 1 đáp án — hệ thống tự chuyển tiếp."}
                </p>
              </div>

              <div data-tour="onboarding-quiz-grid" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {OIL_RESPONSE_OPTIONS.map((opt) => {
                  const selected = oilResponse === opt.value;
                  const swatchSrc =
                    opt.value === "shine_all"
                      ? "/images/atelier/skin-oily.jpg"
                      : opt.value === "shine_tzone"
                        ? "/images/atelier/skin-tzone.jpg"
                        : opt.value === "tight_dry"
                          ? "/images/atelier/skin-dry.jpg"
                          : "/images/atelier/skin-balanced.jpg";
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setOilResponse(opt.value);
                        syncTraitsAndAdvance(
                          opt.value,
                          reactivity,
                          activesHabit,
                          2,
                        );
                      }}
                      className={cn(
                        "group flex min-h-32 flex-col justify-between rounded-[22px] border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "border-primary bg-primary/8 shadow-sm ring-1 ring-primary/30"
                          : "border-border/80 bg-card/85 hover:border-primary/45",
                      )}
                    >
                      <div className="flex w-full items-start justify-between gap-2">
                        <div className="relative size-12 overflow-hidden rounded-xl border border-border/70 bg-muted">
                          <Image
                            src={swatchSrc}
                            alt={isEn ? opt.titleEn : opt.titleVi}
                            width={96}
                            height={96}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        {selected && (
                          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Check className="size-3" weight="bold" />
                          </span>
                        )}
                      </div>
                      <div className="mt-3 space-y-1">
                        <p className="text-label font-semibold text-foreground">
                          {isEn ? opt.titleEn : opt.titleVi}
                        </p>
                        <p className="text-reading leading-relaxed text-muted-foreground">
                          {isEn ? opt.descEn : opt.descVi}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quiet shortcut for testing with persona + guest escape hatch */}
              <div className="space-y-2.5 pt-2 text-subtitle text-muted-foreground">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    {isEn ? "Or load a sample profile:" : "Hoặc dùng nhanh mẫu có sẵn:"}
                  </span>
                  {SAMPLE_PERSONAS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleLoadPersona(p.id)}
                      className="inline-flex min-h-11 items-center rounded-full border border-border/75 bg-card/65 px-3 py-1 text-chip font-medium text-foreground/85 hover:border-primary/45"
                    >
                      {p.profile.displayName}
                    </button>
                  ))}
                </div>
                {!profile && (
                  <div>
                    <button
                      type="button"
                      onClick={handleSkipAsGuest}
                      className="inline-flex min-h-11 items-center text-chip font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {t("guide.welcome.exploreAsGuest")}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SLIDE 2: Reactivity */}
          {step === 2 && (
            <div className="space-y-6 pt-2">
              <div className="space-y-2">
                <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                  {isEn
                    ? "How easily does your skin flush or sting with new products?"
                    : "Khi đổi mỹ phẩm mới hoặc đi nắng, da phản ứng ra sao?"}
                </h1>
                <p className="text-reading text-muted-foreground">
                  {isEn
                    ? "Helps calibrate concentration and fragrance caution."
                    : "Giúp SafeLytic điều chỉnh ngưỡng cảnh báo hương liệu & acid."}
                </p>
              </div>

              <div className="space-y-3">
                {REACTIVITY_OPTIONS.map((opt) => {
                  const selected = reactivity === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setReactivity(opt.value);
                        syncTraitsAndAdvance(
                          oilResponse,
                          opt.value,
                          activesHabit,
                          3,
                        );
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-[22px] border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "border-primary bg-primary/8 shadow-sm ring-1 ring-primary/30"
                          : "border-border/80 bg-card/85 hover:border-primary/45",
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        <SkinTraitGlyph
                          kind={opt.value}
                          className="mt-0.5 size-8 shrink-0 text-primary"
                        />
                        <div className="space-y-1">
                          <p className="text-label font-semibold text-foreground">
                            {isEn ? opt.titleEn : opt.titleVi}
                          </p>
                          <p className="text-reading leading-relaxed text-muted-foreground">
                            {isEn ? opt.descEn : opt.descVi}
                          </p>
                        </div>
                      </div>
                      {selected && (
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="size-3.5" weight="bold" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SLIDE 3: Actives Habit */}
          {step === 3 && (
            <div className="space-y-6 pt-2">
              <div className="space-y-2">
                <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                  {isEn
                    ? "How familiar are you with active treatments?"
                    : "Bạn đã quen dùng hoạt chất mạnh (BHA, Retinol, Vitamin C) chưa?"}
                </h1>
                <p className="text-reading text-muted-foreground">
                  {isEn
                    ? "Prevents recommending overly harsh formulas too soon."
                    : "Tránh gợi ý các sản phẩm treatment nồng độ cao vượt ngưỡng da."}
                </p>
              </div>

              <div className="space-y-3">
                {ACTIVES_HABIT_OPTIONS.map((opt) => {
                  const selected = activesHabit === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setActivesHabit(opt.value);
                        syncTraitsAndAdvance(
                          oilResponse,
                          reactivity,
                          opt.value,
                          4,
                        );
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-[22px] border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "border-primary bg-primary/8 shadow-sm ring-1 ring-primary/30"
                          : "border-border/80 bg-card/85 hover:border-primary/45",
                      )}
                    >
                      <div className="space-y-1">
                        <p className="text-label font-semibold text-foreground">
                          {isEn ? opt.titleEn : opt.titleVi}
                        </p>
                        <p className="text-reading leading-relaxed text-muted-foreground">
                          {isEn ? opt.descEn : opt.descVi}
                        </p>
                      </div>
                      {selected && (
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="size-3.5" weight="bold" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SLIDE 4: Concerns, Quick Avoid & 1-Tap Save */}
          {step === 4 && (
            <div className="space-y-7 pt-2">
              <div className="space-y-2">
                <p className="text-subtitle font-medium text-primary">
                  {formatSkinTypeLabel(skinType, locale)} ·{" "}
                  {formatSensitivityLabel(sensitivityLevel, locale)} ·{" "}
                  {formatExperienceLabel(experienceLevel, locale)}
                </p>
                <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                  {isEn
                    ? "Anything you want to focus on or skip?"
                    : "Chạm chọn điều bạn quan tâm & chất muốn kiêng"}
                </h1>
              </div>

              {/* Skin Concerns Pills */}
              <div className="space-y-2.5">
                <p className="text-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {isEn ? "Current skin priorities" : "Mục tiêu chăm da"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ALL_CONCERNS.map((c) => {
                    const active = concerns.includes(c.key);
                    return (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => toggleConcern(c.key)}
                        className={cn(
                          "min-h-11 rounded-full border px-4 py-1.5 text-chip font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border/80 bg-card/80 text-foreground/85 hover:border-primary/45",
                        )}
                      >
                        {isEn ? c.en : c.vi}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Avoid & Custom Allergy Search */}
              <div className="space-y-3">
                <p className="text-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {isEn
                    ? "Quick skip list (optional)"
                    : "Muốn né nhanh (tuỳ chọn)"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_AVOID_PRESETS.map((item) => {
                    const active = watchlistIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleWatchlist(item.id)}
                        className={cn(
                          "min-h-11 rounded-full border px-3.5 py-1 text-chip font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          active
                            ? "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg"
                            : "border-border/80 bg-card/75 text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {isEn ? item.en : item.vi}
                      </button>
                    );
                  })}
                </div>

                {/* Inline Allergy Input */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="relative flex-1">
                    <MagnifyingGlass
                      className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                      weight="light"
                    />
                    <Input
                      id="allergy-input"
                      value={newAllergyName}
                      onChange={(e) => setNewAllergyName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddAllergy();
                        }
                      }}
                      placeholder={
                        isEn
                          ? "Add specific ingredient allergy..."
                          : "Thêm hoạt chất bạn từng bị dị ứng..."
                      }
                      className="rounded-full pl-9 text-reading"
                    />
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                    onClick={() => handleAddAllergy()}
                  >
                    <Plus className="size-3.5" />
                    <span>{isEn ? "Add" : "Thêm"}</span>
                  </Button>
                </div>

                {quickAllergySuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {quickAllergySuggestions.map((ing) => (
                      <button
                        key={ing.id}
                        type="button"
                        onClick={() => handleAddAllergy(ing.inciName, ing.id)}
                        className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-3 text-chip text-foreground/85 hover:border-primary/50"
                      >
                        + {ing.inciName}
                      </button>
                    ))}
                  </div>
                )}

                {allergies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {allergies.map((al) => (
                      <span
                        key={al.id}
                        className="inline-flex items-center rounded-full border border-verdict-avoid-border bg-verdict-avoid-bg pl-3.5 text-chip font-medium text-verdict-avoid-fg"
                      >
                        <span>{al.ingredientName}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveAllergy(al.id)}
                          aria-label={t("onboarding.removeAllergy", { name: al.ingredientName })}
                          className="inline-flex size-11 items-center justify-center rounded-full hover:bg-black/10"
                        >
                          <X className="size-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Optional Manual Fine-Tune Accordion */}
              <details className="rounded-2xl border border-border/70 bg-card/65 px-4 py-3 text-reading">
                <summary className="-mx-4 -my-3 cursor-pointer px-4 py-3 font-medium text-foreground/85 select-none">
                  {isEn
                    ? "Customize nickname or skin type manually"
                    : "Tùy chỉnh tên gọi & loại da thủ công (nếu muốn)"}
                </summary>
                <div className="mt-4 space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="field-display-name" className="text-label">
                      {isEn ? "Profile name" : "Tên hồ sơ"}
                    </Label>
                    <Input
                      id="field-display-name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={
                        isEn ? "e.g. An's skin" : "VD: Da của An"
                      }
                      className="rounded-xl text-reading"
                    />
                  </div>
                  <div id="field-skin-type" className="space-y-1.5">
                    <p className="text-label font-medium">
                      {isEn ? "Skin type" : "Loại da"}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SKIN_TYPES.map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setSkinType(st)}
                          className={cn(
                            "min-h-11 rounded-full border px-3 py-1 text-chip",
                            skinType === st
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background",
                          )}
                        >
                          {t(`onboarding.skinTypes.${st}`)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <p className="text-label font-medium">
                        {isEn ? "Sensitivity" : "Độ nhạy cảm"}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {SENSITIVITY_LEVELS.map((sv) => (
                          <button
                            key={sv}
                            type="button"
                            onClick={() => setSensitivityLevel(sv)}
                            className={cn(
                              "min-h-11 rounded-full border px-2.5 py-0.5 text-chip",
                              sensitivityLevel === sv
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background",
                            )}
                          >
                            {t(`onboarding.sensitivityLevels.${sv}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-label font-medium">
                        {isEn ? "Actives experience" : "Mức dùng hoạt chất"}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {EXPERIENCE_LEVELS.map((ex) => (
                          <button
                            key={ex}
                            type="button"
                            onClick={() => setExperienceLevel(ex)}
                            className={cn(
                              "min-h-11 rounded-full border px-2.5 py-0.5 text-chip",
                              experienceLevel === ex
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background",
                            )}
                          >
                            {t(`onboarding.experienceLevels.${ex}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </details>

              {/* Consent + 1-Tap Save */}
              <div className="space-y-4 border-t border-border/60 pt-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <Checkbox
                    id="field-consent-checkbox"
                    checked={consentChecked}
                    onCheckedChange={(checked) =>
                      setConsentChecked(Boolean(checked))
                    }
                  />
                  <span className="text-reading leading-relaxed text-muted-foreground">
                    {t("onboarding.consentCheckboxLabel")}
                  </span>
                </label>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full shadow-sm"
                >
                  <span>
                    {isEn
                      ? "Save Profile & Reveal My Map"
                      : "Hoàn tất & xem bản đồ làn da"}
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {/* SLIDE 5: Personalized Skin Result Reveal */}
          {step >= 5 && activeProfile && (
            <div className="space-y-6 pt-2">
              <div className="space-y-2">
                <p className="text-eyebrow font-medium uppercase tracking-[0.08em] text-primary">
                  {isEn ? "Profile Ready" : "Hồ sơ làn da đã thiết lập"}
                </p>
                <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                  {isEn
                    ? `Personal formula map for ${activeProfile.displayName}`
                    : `Bản đồ chăm da dành riêng cho ${activeProfile.displayName}`}
                </h1>
                <p className="text-reading text-muted-foreground">
                  {formatSkinTypeLabel(activeProfile.skinType, locale)} ·{" "}
                  {formatSensitivityLabel(
                    activeProfile.sensitivityLevel,
                    locale,
                  )}{" "}
                  ·{" "}
                  {formatExperienceLabel(
                    activeProfile.experienceLevel,
                    locale,
                  )}
                </p>
              </div>

              <SkinIngredientGuidePanel profile={activeProfile} />

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/"
                  onClick={() => openBeginnerGuide(0, "/")}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-full px-6 shadow-sm",
                  )}
                >
                  <span>
                    {isEn
                      ? "Go to Home & Guided Tour"
                      : "Về Trang chủ xem hướng dẫn từng bước"}
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/discover?fit=compatible"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full px-6",
                  )}
                >
                  <span>
                    {isEn
                      ? "See Matching Products"
                      : "Xem sản phẩm hợp da ngay"}
                  </span>
                </Link>
                <Link
                  href="/scan"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full px-6",
                  )}
                >
                  <span>{t("nav.scan")}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="ml-auto inline-flex min-h-11 items-center text-chip font-medium text-muted-foreground hover:text-foreground"
                >
                  {isEn ? "Retake quiz" : "Làm lại khảo sát"}
                </button>
              </div>
            </div>
          )}
        </AnimatedStepPanel>
      </form>
    </div>
  );
}
