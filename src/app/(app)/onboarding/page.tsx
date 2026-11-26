"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import {
  ErrorSummary,
  type ErrorSummaryItem,
} from "@/components/shared/error-summary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import { SAMPLE_PERSONAS } from "@/lib/data/personas";
import { useT } from "@/lib/i18n/use-t";
import { resolveSingleIngredient } from "@/lib/rules/inci-normalizer";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { generateUuidV7 } from "@/lib/storage/sync-engine";
import type {
  AllergyCertainty,
  AllergyEntry,
  ExperienceLevel,
  SensitivityLevel,
  SkinConcern,
  SkinType,
} from "@/types/domain";

const SKIN_TYPES: SkinType[] = ["oily", "dry", "combination", "normal"];
const SENSITIVITY_LEVELS: SensitivityLevel[] = ["low", "medium", "high"];
const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "beginner",
  "intermediate",
  "enthusiast",
];
const ALL_CONCERNS: SkinConcern[] = [
  "acne",
  "hyperpigmentation",
  "aging",
  "dehydration",
  "redness",
  "pores",
  "dullness",
  "barrier_damage",
];

const QUICK_WATCHLIST_CANDIDATES = [
  "ing-parfum",
  "ing-alcohol-denat",
  "ing-sodium-lauryl-sulfate",
  "ing-methylisothiazolinone",
  "ing-cocos-nucifera-oil",
  "ing-isopropyl-myristate",
];

export default function OnboardingPage() {
  const { t, locale } = useT();
  const router = useRouter();
  const { profile } = useSafeLyticData();

  const [step, setStep] = useState<number>(1);
  const [displayName, setDisplayName] = useState<string>("");
  const [skinType, setSkinType] = useState<SkinType | "">("combination");
  const [sensitivityLevel, setSensitivityLevel] =
    useState<SensitivityLevel>("medium");
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceLevel>("beginner");
  const [concerns, setConcerns] = useState<SkinConcern[]>(["acne", "pores"]);
  const [allergies, setAllergies] = useState<AllergyEntry[]>([]);
  const [newAllergyName, setNewAllergyName] = useState<string>("");
  const [newAllergyCertainty, setNewAllergyCertainty] =
    useState<AllergyCertainty>("confirmed");
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [consentChecked, setConsentChecked] = useState<boolean>(false);
  const [errors, setErrors] = useState<ErrorSummaryItem[]>([]);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);
  const [savedNotice, setSavedNotice] = useState<string>("");

  useEffect(() => {
    let active = true;
    void SafeLyticRepository.getSkinProfile().then((loaded) => {
      if (!active || !loaded) return;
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

  const handleLoadPersona = async (personaId: string) => {
    const applied = await SafeLyticRepository.applyPersona(personaId);
    if (applied) {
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

  const handleAddAllergy = () => {
    const trimmed = newAllergyName.trim();
    if (!trimmed) return;
    const resolved = resolveSingleIngredient(trimmed);
    const entry: AllergyEntry = {
      id: generateUuidV7(),
      ingredientName: resolved.ingredient?.inciName ?? trimmed,
      matchedIngredientId: resolved.ingredient?.id,
      certainty: newAllergyCertainty,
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
    await SafeLyticRepository.saveSkinProfile({
      id: profile?.id ?? generateUuidV7(),
      personaId: profile?.personaId,
      displayName: displayName.trim() || "SafeLytic User",
      skinType: skinType as SkinType,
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

    router.push("/");
  };

  return (
    <div className="space-y-6">
      {/* Header & Quick Persona Switcher */}
      <Card radius="hero">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="secondary">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>Bước {step} / 4</span>
            </Badge>
            <Badge variant="outline">Hoàn thành &lt; 90 giây</Badge>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("onboarding.title")}
          </h1>
          <CardDescription>{t("onboarding.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("onboarding.personaQuickTitle")}
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {SAMPLE_PERSONAS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleLoadPersona(p.id)}
                className="flex flex-col items-start gap-1 rounded-2xl border border-border bg-card p-3 text-left transition-all hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-foreground">
                  <UserCheck className="size-4 text-primary" aria-hidden="true" />
                  <span>{locale === "vi" ? p.badgeVi : p.badgeEn}</span>
                </span>
                <span className="text-xs text-muted-foreground line-clamp-2">
                  {locale === "vi" ? p.summaryVi : p.summaryEn}
                </span>
              </button>
            ))}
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
      </Card>

      <ErrorSummary errors={errors} focusTrigger={focusTrigger} />

      {/* Step Indicator Tabs */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { num: 1, label: t("onboarding.steps.skinTypeTitle") },
          { num: 2, label: t("onboarding.steps.concernsTitle") },
          { num: 3, label: t("onboarding.steps.allergiesTitle") },
          { num: 4, label: t("onboarding.steps.consentTitle") },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setStep(item.num)}
            className={`min-h-11 rounded-2xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
              step === item.num
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-accent"
            }`}
          >
            {item.num}. {item.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleFinalSubmit} noValidate className="space-y-6">
        {/* Step 1: Skin Type, Sensitivity, Experience */}
        {step === 1 && (
          <Card radius="default" soft>
            <CardHeader>
              <CardTitle>{t("onboarding.steps.skinTypeTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="field-display-name">Tên hiển thị (Tùy chọn)</Label>
                <Input
                  id="field-display-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="VD: Minh Anh"
                />
              </div>

              <div id="field-skin-type" tabIndex={-1} className="space-y-2">
                <Label>Loại da chính của bạn *</Label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SKIN_TYPES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSkinType(st)}
                      aria-pressed={skinType === st}
                      className={`min-h-11 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                        skinType === st
                          ? "border-primary bg-secondary text-secondary-foreground ring-2 ring-primary/30"
                          : "border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {t(`onboarding.skinTypes.${st}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Mức độ nhạy cảm của làn da</Label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {SENSITIVITY_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSensitivityLevel(lvl)}
                      aria-pressed={sensitivityLevel === lvl}
                      className={`min-h-11 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                        sensitivityLevel === lvl
                          ? "border-primary bg-secondary text-secondary-foreground"
                          : "border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {t(`onboarding.sensitivityLevels.${lvl}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Kinh nghiệm sử dụng hoạt chất (Skincare Experience)</Label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {EXPERIENCE_LEVELS.map((exp) => (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => setExperienceLevel(exp)}
                      aria-pressed={experienceLevel === exp}
                      className={`min-h-11 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                        experienceLevel === exp
                          ? "border-primary bg-secondary text-secondary-foreground"
                          : "border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {t(`onboarding.experienceLevels.${exp}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="button" onClick={() => setStep(2)}>
                  <span>{t("common.next")}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Skin Concerns */}
        {step === 2 && (
          <Card radius="default" soft>
            <CardHeader>
              <CardTitle>{t("onboarding.steps.concernsTitle")}</CardTitle>
              <CardDescription>
                Chọn các vấn đề da bạn đang muốn cải thiện để Rule Engine đối chiếu hoạt chất phù hợp.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ALL_CONCERNS.map((c) => {
                  const selected = concerns.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleConcern(c)}
                      aria-pressed={selected}
                      className={`min-h-11 rounded-2xl border px-3 py-2.5 text-sm font-medium transition-all cursor-pointer ${
                        selected
                          ? "border-primary bg-secondary text-secondary-foreground font-semibold"
                          : "border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {t(`onboarding.concerns.${c}`)}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                >
                  {t("common.back")}
                </Button>
                <Button type="button" onClick={() => setStep(3)}>
                  {t("common.next")}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Allergies & Watchlist */}
        {step === 3 && (
          <Card radius="default" soft>
            <CardHeader>
              <CardTitle>{t("onboarding.steps.allergiesTitle")}</CardTitle>
              <CardDescription>
                Phân biệt rõ dị ứng đã xác nhận y khoa (Hard Block) và nhạy cảm do tự theo dõi.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-3 rounded-2xl border border-border bg-muted/30 p-4">
                <Label htmlFor="allergy-input">
                  {t("onboarding.allergyInputLabel")}
                </Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    id="allergy-input"
                    value={newAllergyName}
                    onChange={(e) => setNewAllergyName(e.target.value)}
                    placeholder={t("onboarding.allergyPlaceholder")}
                  />
                  <select
                    aria-label="Mức độ xác nhận dị ứng"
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
                    onClick={handleAddAllergy}
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    <span>{t("onboarding.addAllergy")}</span>
                  </Button>
                </div>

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
                            ? "Đã xác nhận"
                            : "Tự báo cáo"}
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

              <div className="space-y-2">
                <Label>Chọn nhanh thành phần đưa vào Watchlist cần tránh</Label>
                <div className="flex flex-wrap gap-2">
                  {QUICK_WATCHLIST_CANDIDATES.map((id) => {
                    const ing = INGREDIENTS_KB.find((item) => item.id === id);
                    if (!ing) return null;
                    const active = watchlistIds.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggleWatchlist(id)}
                        aria-pressed={active}
                        className={`min-h-11 rounded-2xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? "border-verdict-avoid-border bg-verdict-avoid-bg text-verdict-avoid-fg"
                            : "border-border bg-card text-foreground hover:bg-muted"
                        }`}
                      >
                        {ing.inciName} ({ing.viName})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(2)}
                >
                  {t("common.back")}
                </Button>
                <Button type="button" onClick={() => setStep(4)}>
                  {t("common.next")}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Decree 13/2023 Consent & Medical Disclaimer */}
        {step === 4 && (
          <Card radius="default" soft>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
                <span>{t("onboarding.steps.consentTitle")}</span>
              </CardTitle>
              <CardDescription>{t("privacy.decreeSummary")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm space-y-2">
                <p className="font-semibold text-foreground">
                  {t("disclaimer.title")}
                </p>
                <p className="text-muted-foreground">
                  {t("disclaimer.medicalFull")}
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-border p-4">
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
                    className="cursor-pointer leading-relaxed"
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

              <div className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(3)}
                >
                  {t("common.back")}
                </Button>
                <Button type="submit" size="lg">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  <span>{t("onboarding.submitComplete")}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </form>
    </div>
  );
}
