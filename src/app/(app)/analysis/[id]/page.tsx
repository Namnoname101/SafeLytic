"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  WarningCircle as AlertTriangle,
  BookmarkSimple as Bookmark,
  BookmarkSimple as BookmarkCheck,
  CheckCircle as CheckCircle2,
  Flag,
  Stack as Layers,
  ArrowsClockwise as RefreshCw,
  Scales,
  CheckCircle as ShieldCheck,
  Leaf as Sparkles,
} from "@phosphor-icons/react";
import { FindingCard } from "@/components/analysis/finding-card";
import { CoverageRadialGauge } from "@/components/shared/coverage-radial-gauge";
import { InciSpectrumBar } from "@/components/shared/inci-spectrum-bar";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { ProductMiniThumb } from "@/components/shared/product-mini-thumb";
import { SkinReactionLogger } from "@/components/shared/skin-reaction-logger";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import { PRODUCTS_CATALOG, PRODUCT_BY_ID } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import {
  evaluateCompatibility,
  isAnalysisStale,
} from "@/lib/rules/compatibility-engine";
import { computeProductGoalMatch } from "@/lib/rules/skin-advisor";
import { SafeLyticRepository } from "@/lib/storage/repository";
import { cn } from "@/lib/utils";
import type { AnalysisSnapshot, RoutinePeriod } from "@/types/domain";

const REPORT_ISSUE_TYPES = [
  "wrong_inci",
  "reformulated",
  "wrong_verdict",
  "other",
] as const;

type ReportIssueType = (typeof REPORT_ISSUE_TYPES)[number];

export default function AnalysisDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { t, locale } = useT();
  const router = useRouter();
  const { profile, savedProducts } = useSafeLyticData();

  const [snapshot, setSnapshot] = useState<AnalysisSnapshot | null>(null);
  const [notFoundState, setNotFoundState] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [reportOpen, setReportOpen] = useState<boolean>(false);
  const [reportIssueType, setReportIssueType] =
    useState<ReportIssueType>("wrong_inci");
  const [reportNote, setReportNote] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      const existing = await SafeLyticRepository.getAnalysisById(id);
      if (existing) {
        if (mounted) setSnapshot(existing);
        return;
      }

      const catalogProd =
        PRODUCT_BY_ID.get(id) ??
        PRODUCTS_CATALOG.find((p) => p.slug === id);
      if (catalogProd) {
        const currentProfile = await SafeLyticRepository.getSkinProfile();
        const generated = evaluateCompatibility({
          productId: catalogProd.id,
          productName: `${catalogProd.brand} — ${catalogProd.name}`,
          brand: catalogProd.brand,
          applicationType: catalogProd.applicationType,
          rawInciText: catalogProd.rawInciText,
          formulaVersion: catalogProd.formulaVersion,
          profile: currentProfile,
        });
        await SafeLyticRepository.saveAnalysis(generated);
        if (mounted) setSnapshot(generated);
        return;
      }

      if (mounted) setNotFoundState(true);
    }
    void load();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (notFoundState) {
    return (
      <Card radius="hero">
        <CardHeader>
          <CardTitle>{t("errors.notFoundTitle")}</CardTitle>
          <CardDescription>{t("errors.notFoundDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/scan"
            className={cn(buttonVariants({ variant: "default" }))}
          >
            {t("nav.scan")}
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (!snapshot) {
    return (
      <Card radius="default">
        <CardHeader>
          <CardTitle>{t("common.loading")}</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  const catalogProduct = snapshot.productId
    ? PRODUCT_BY_ID.get(snapshot.productId)
    : undefined;
  const staleCheck = isAnalysisStale(
    snapshot,
    profile,
    catalogProduct?.formulaVersion,
  );
  const isSaved = snapshot.productId
    ? savedProducts.some((s) => s.productId === snapshot.productId)
    : false;
  const resolvedCount = snapshot.resolvedIngredients.filter(
    (i) => i.matchedIngredientId !== null,
  ).length;
  const coveragePct = Math.round(snapshot.coverageRatio * 100);
  const coverageSublabelText = t("analysis.coverageSublabel", {
    resolved: resolvedCount,
    total: snapshot.resolvedIngredients.length,
  });
  const syntheticProduct = catalogProduct ?? {
    id: snapshot.productId ?? snapshot.id,
    slug: snapshot.id,
    name: snapshot.productName,
    brand: snapshot.brand ?? "",
    category: "serum" as const,
    applicationType: snapshot.applicationType,
    barcode: "",
    formulaVersion: snapshot.formulaVersion,
    formulaHash: "",
    formulaUpdatedAt: snapshot.createdAt,
    dataSource: "",
    rawInciText: snapshot.rawInciText,
    ingredients: snapshot.resolvedIngredients,
  };
  const goalMatch = computeProductGoalMatch(
    snapshot,
    syntheticProduct,
    profile,
    locale,
  );

  const handleReanalyze = async () => {
    const reqBody = {
      productId: snapshot.productId,
      productName: snapshot.productName,
      brand: snapshot.brand,
      applicationType: snapshot.applicationType,
      rawInciText: catalogProduct?.rawInciText ?? snapshot.rawInciText,
      formulaVersion:
        catalogProduct?.formulaVersion ?? snapshot.formulaVersion,
      profile,
    };

    let fresh: AnalysisSnapshot;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqBody),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error("Analyze API error");
      const data = (await res.json()) as { snapshot?: AnalysisSnapshot };
      if (!data.snapshot) throw new Error("No snapshot");
      fresh = data.snapshot;
    } catch {
      fresh = evaluateCompatibility(reqBody);
    } finally {
      clearTimeout(timer);
    }

    await SafeLyticRepository.saveAnalysis(fresh);
    setSnapshot(fresh);
    setStatusMessage(t("analysis.statusMessages.reanalyzed"));
    router.replace(`/analysis/${fresh.id}`);
  };

  const handleToggleSaveProduct = async () => {
    const targetProductId = snapshot.productId ?? PRODUCTS_CATALOG[0].id;
    const saved = await SafeLyticRepository.toggleSavedProduct(targetProductId);
    setStatusMessage(
      saved
        ? t("analysis.statusMessages.productSaved")
        : t("analysis.statusMessages.productUnsaved"),
    );
  };

  const handleAddToRoutine = async (period: RoutinePeriod) => {
    await SafeLyticRepository.addRoutineStep({
      period,
      category: catalogProduct?.category ?? "serum",
      productId: snapshot.productId,
      customProductName: snapshot.productId
        ? undefined
        : snapshot.productName,
      customInciText: snapshot.productId ? undefined : snapshot.rawInciText,
      applicationType: snapshot.applicationType,
      frequency: "daily",
      daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
    });
    setStatusMessage(
      t(
        period === "morning"
          ? "analysis.statusMessages.addedToMorning"
          : "analysis.statusMessages.addedToEvening",
        { name: snapshot.productName },
      ),
    );
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportNote.trim()) return;
    await SafeLyticRepository.submitFeedbackReport({
      targetType: "analysis",
      targetId: snapshot.id,
      targetLabel: snapshot.productName,
      issueType: reportIssueType,
      note: reportNote.trim(),
    });
    setReportNote("");
    setReportOpen(false);
    setStatusMessage(t("analysis.report.sent"));
  };

  return (
    <div className="space-y-6">
      {/* Stale Snapshot Banner */}
      {staleCheck.isStale && (
        <Card
          radius="default"
          className="border-verdict-caution-border bg-verdict-caution-bg/60"
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-title text-verdict-caution-fg">
              <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
              <span>{t("analysis.staleWarningTitle")}</span>
            </CardTitle>
            <CardDescription className="text-verdict-caution-fg/90">
              {staleCheck.reasons.join(" ")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleReanalyze}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              <span>{t("analysis.actions.reanalyze")}</span>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Primary Scientific Verdict Report */}
      <FadeInUp>
      <Card radius="hero" className="bg-card/95 backdrop-blur-md">
        <CardHeader className="space-y-3">
          <div data-tour="analysis-verdict" className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">
                {snapshot.applicationType === "rinse_off"
                  ? t("common.rinseOff")
                  : t("common.leaveOn")}
              </Badge>
              {profile && goalMatch.score !== null && (
                <Badge variant="secondary">
                  <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{goalMatch.label}</span>
                </Badge>
              )}
            </div>
            <VerdictBadge verdict={snapshot.verdict} size="lg" />
          </div>

          <div className="flex items-start gap-4">
            <ProductMiniThumb
              product={catalogProduct}
              alt={snapshot.productName}
              size="lg"
              className="hidden sm:flex"
            />
            <div className="min-w-0 space-y-1.5">
              <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                {snapshot.productName}
              </h1>
              <p className="text-subtitle text-muted-foreground">
                {t(`analysis.verdictSummaries.${snapshot.verdict}`)}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* SVG Radial Coverage Gauge + Confidence Telemetry */}
          <div className="grid grid-cols-1 gap-4 rounded-[22px] border border-border bg-card-soft p-4 sm:grid-cols-2 sm:items-center">
            <CoverageRadialGauge
              percentage={coveragePct}
              label={t("analysis.coverageLabel")}
              sublabel={coverageSublabelText}
            />

            <div className="space-y-1.5 border-t border-border pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <p className="text-subtitle font-semibold text-foreground">
                {t("analysis.confidenceLabel")}:{" "}
                <span className="text-primary">
                  {t(`analysis.confidenceLevels.${snapshot.confidence}`)}
                </span>
              </p>
              <p className="text-reading text-muted-foreground">
                {t("analysis.confidenceDisclaimer")}
              </p>
            </div>
          </div>

          {/* INCI Concentration Spectrum Bar */}
          <InciSpectrumBar
            items={snapshot.resolvedIngredients}
            findings={snapshot.findings}
          />

          {/* Actions Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant={isSaved ? "secondary" : "default"}
              onClick={handleToggleSaveProduct}
            >
              {isSaved ? (
                <BookmarkCheck className="size-4" aria-hidden="true" />
              ) : (
                <Bookmark className="size-4" aria-hidden="true" />
              )}
              <span>
                {isSaved
                  ? t("analysis.actions.savedProduct")
                  : t("analysis.actions.saveProduct")}
              </span>
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => handleAddToRoutine("morning")}
            >
              <Layers className="size-4" aria-hidden="true" />
              <span>{t("analysis.addToMorning")}</span>
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => handleAddToRoutine("evening")}
            >
              <Layers className="size-4" aria-hidden="true" />
              <span>{t("analysis.addToEvening")}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleReanalyze}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              <span>{t("analysis.actions.reanalyze")}</span>
            </Button>

            {snapshot.productId && (
              <Link
                href={`/compare?a=${encodeURIComponent(snapshot.productId)}`}
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                <Scales className="size-4" weight="regular" aria-hidden="true" />
                <span>{t("analysis.actions.compare")}</span>
              </Link>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => setReportOpen((prev) => !prev)}
            >
              <Flag className="size-4" aria-hidden="true" />
              <span>{t("analysis.actions.reportIssue")}</span>
            </Button>
          </div>

          {statusMessage && (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 text-reading font-semibold text-verdict-compatible-fg"
            >
              <CheckCircle2 className="size-4" aria-hidden="true" />
              <span>{statusMessage}</span>
            </p>
          )}

          {/* Feedback / Report Issue Inline Dialog */}
          {reportOpen && (
            <form
              onSubmit={handleSubmitFeedback}
              className="space-y-3 rounded-2xl border border-border bg-muted/40 p-4"
            >
              <p className="font-display text-label font-semibold">
                {t("analysis.report.title")}
              </p>
              <div className="space-y-1.5">
                <Label htmlFor="issue-type-select">
                  {t("analysis.report.issueTypeLabel")}
                </Label>
                <select
                  id="issue-type-select"
                  value={reportIssueType}
                  onChange={(e) =>
                    setReportIssueType(e.target.value as ReportIssueType)
                  }
                  className="min-h-11 w-full rounded-2xl border border-input bg-card px-3 text-reading"
                >
                  {REPORT_ISSUE_TYPES.map((issueType) => (
                    <option key={issueType} value={issueType}>
                      {t(`analysis.report.issueTypes.${issueType}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="issue-note-input">
                  {t("analysis.report.noteLabel")}
                </Label>
                <Textarea
                  id="issue-note-input"
                  rows={2}
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder={t("analysis.report.notePlaceholder")}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setReportOpen(false)}
                >
                  {t("common.cancel")}
                </Button>
                <Button type="submit" size="sm">
                  {t("analysis.report.submit")}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      {/* Phase 2: Bounded AI / Template Explanation */}
      <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-title">
              <Sparkles className="size-5 text-primary" aria-hidden="true" />
              <span>{t("analysis.explanationTitle")}</span>
            </CardTitle>
            <Badge variant="outline">
              {snapshot.explanationMode === "gemini_ai"
                ? t("analysis.modeGemini")
                : t("analysis.modeFallback")}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="whitespace-pre-line text-reading text-foreground">
            {snapshot.aiExplanation}
          </div>
        </CardContent>
      </Card>

      {/* Phase 1: Deterministic Findings with Citations */}
      <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-title">
            {t("analysis.findingsTitle")} ({snapshot.findings.length})
          </CardTitle>
          <CardDescription>{t("analysis.findingsDescription")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {snapshot.findings.length > 0 ? (
            snapshot.findings.map((finding) => (
              <FindingCard
                key={finding.id}
                finding={finding}
                ingredientSlug={
                  finding.ingredientId
                    ? INGREDIENT_BY_ID.get(finding.ingredientId)?.slug
                    : undefined
                }
              />
            ))
          ) : (
            <p className="text-reading text-muted-foreground">
              {t("analysis.noFindingsNote")}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Full Resolved INCI List & Missing Data Transparency */}
      <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-title">
            {t("analysis.fullListTitle", {
              count: snapshot.resolvedIngredients.length,
            })}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {snapshot.resolvedIngredients.map((item) => {
              const ing = item.matchedIngredientId
                ? INGREDIENT_BY_ID.get(item.matchedIngredientId)
                : undefined;

              if (ing) {
                return (
                  <Link
                    key={`${item.position}-${item.rawName}`}
                    href={`/ingredients/${ing.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-3 py-1 text-chip font-semibold text-foreground transition-colors hover:border-primary"
                  >
                    <span className="text-primary">#{item.position}</span>
                    <span>{ing.inciName}</span>
                    <span className="text-muted-foreground">({ing.viName})</span>
                  </Link>
                );
              }

              if (item.matchedIngredientId) {
                const cosingRef = item.matchedIngredientId.replace(
                  /^ing-cosing-/,
                  "",
                );
                return (
                  <Link
                    key={`${item.position}-${item.rawName}`}
                    href={`/ingredients?q=${encodeURIComponent(item.rawName)}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-chip font-semibold text-foreground transition-colors hover:border-primary"
                  >
                    <span className="text-primary">#{item.position}</span>
                    <span>{item.rawName}</span>
                    <span className="text-muted-foreground">
                      (EU CosIng #{cosingRef})
                    </span>
                  </Link>
                );
              }

              return (
                <span
                  key={`${item.position}-${item.rawName}`}
                  className="inline-flex min-h-11 items-center gap-1 rounded-full border border-dashed border-border bg-muted px-3 py-1 text-chip text-muted-foreground"
                >
                  <span>#{item.position}</span>
                  <span>
                    {item.rawName} {t("analysis.notInLibrary")}
                  </span>
                </span>
              );
            })}
          </div>

          {snapshot.missingData.length > 0 && (
            <div className="rounded-2xl border border-verdict-unknown-border bg-verdict-unknown-bg/40 p-3.5 text-reading space-y-1">
              <p className="font-semibold text-verdict-unknown-fg">
                {t("analysis.missingDataTitle")} ({snapshot.missingData.length}):
              </p>
              <p className="text-verdict-unknown-fg/90">
                {t("analysis.missingDataDesc")}: {snapshot.missingData.join(", ")}
              </p>
            </div>
          )}

          {/* Mandatory Medical Disclaimer Footer */}
          <div className="rounded-2xl border border-border bg-muted/40 p-3.5 text-reading text-muted-foreground flex items-start gap-2">
            <ShieldCheck className="size-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>{snapshot.disclaimer}</span>
          </div>
        </CardContent>
      </Card>

      <div data-tour="analysis-reaction">
        <SkinReactionLogger
          productId={snapshot.productId}
          productName={snapshot.productName}
          brand={snapshot.brand}
        />
      </div>
      </FadeInUp>
    </div>
  );
}
