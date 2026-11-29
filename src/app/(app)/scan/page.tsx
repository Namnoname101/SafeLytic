"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Barcode,
  Aperture as Camera,
  CheckCircle as CheckCircle2,
  ClipboardText as ClipboardPaste,
  FileText as FileCheck2,
  Globe,
  SpinnerGap as Loader2,
  MagnifyingGlass as Search,
  PaperPlaneTilt as Send,
  Leaf as Sparkles,
} from "@phosphor-icons/react";
import { InciSpectrumBar } from "@/components/shared/inci-spectrum-bar";
import { SampleScanCard } from "@/components/guide/sample-scan-card";
import { ScanEntryReader } from "@/components/scan/scan-entry-reader";
import { ScanHowItWorks } from "@/components/guide/scan-how-it-works";
import { FadeInUp } from "@/components/shared/motion-primitives";
import { ProductSpecimenIcon } from "@/components/shared/product-specimen-icon";
import { ScannerViewfinder } from "@/components/shared/scanner-viewfinder";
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
import { Textarea } from "@/components/ui/textarea";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import {
  decodeBarcodeFromDataUrl,
  runClientOcrOnDataUrl,
} from "@/lib/ai/client-optical-scanner";
import {
  sanitizeRawInciInput,
  stripExifAndPrepareImageClient,
} from "@/lib/ai/sanitizers";
import {
  PRODUCTS_CATALOG,
  PRODUCT_BY_BARCODE,
  resolveProductImageUrl,
} from "@/lib/data/products";
import type { ScanEntry, ScanMethod } from "@/lib/scan/scan-entry";
import { useT, type TranslationKey } from "@/lib/i18n/use-t";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";
import { parseAndResolveInciList } from "@/lib/rules/inci-normalizer";
import { SafeLyticRepository } from "@/lib/storage/repository";
import type {
  ApplicationType,
  Product,
  ProductCategory,
  ProductSubmission,
} from "@/types/domain";


async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

interface SamplePreset {
  labelKey: TranslationKey;
  productName: string;
  applicationType: ApplicationType;
  inci: string;
}

const SAMPLE_OCR_PRESETS: readonly SamplePreset[] = [
  {
    labelKey: "scanner.samplePresets.serum",
    productName: "SKIN1004 Madagascar Centella Tone Brightening Capsule Ampoule",
    applicationType: "leave_on",
    inci: "Aqua, Butylene Glycol, Niacinamide, Glycerin, Tranexamic Acid, Centella Asiatica Extract, Madecassoside, Panthenol, Sodium Hyaluronate, 3-O-Ethyl Ascorbic Acid, Allantoin, Xanthan Gum, Ethylhexylglycerin",
  },
  {
    labelKey: "scanner.samplePresets.acneTreatment",
    productName: "Galderma Benzac AC 5% Gel",
    applicationType: "leave_on",
    inci: "Active Ingredients: Benzoyl Peroxide 5%. Inactive Ingredients: Aqua, Glycerin, Propylene Glycol, Carbomer, Disodium EDTA, Sodium Hydroxide",
  },
  {
    labelKey: "scanner.samplePresets.blurryLabel",
    productName: "BHA Pore Clearing Gel",
    applicationType: "leave_on",
    inci: "Aqua, Niacinamde 5%, Salicilic Acid 2%, Glicerin, Panthenoi, Zinc PCA, Parfum, Limonene, Phenoxyethanol",
  },
];

export default function ScanPage() {
  const { t } = useT();
  const router = useRouter();
  const { profile, analyses, communityProducts, loading } = useSafeLyticData();

  const [activeTab, setActiveTab] = useState<ScanMethod>("photo");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [barcodeInput, setBarcodeInput] = useState<string>("");
  const [barcodeLookupLoading, setBarcodeLookupLoading] =
    useState<boolean>(false);
  const [barcodeLookupNote, setBarcodeLookupNote] = useState<string>("");
  const [barcodeLookupTone, setBarcodeLookupTone] = useState<"info" | "warn">(
    "info",
  );
  const [pasteProductName, setPasteProductName] = useState<string>("");
  const [pasteInciText, setPasteInciText] = useState<string>("");
  const [photoStatus, setPhotoStatus] = useState<string>("");
  const [photoError, setPhotoError] = useState<string>("");

  // User Confirmation Gate state
  const [confirmationOpen, setConfirmationOpen] = useState<boolean>(false);
  const [selectedProductId, setSelectedProductId] = useState<
    string | undefined
  >(undefined);
  const [pendingBarcode, setPendingBarcode] = useState<string>("");
  const [confirmProductName, setConfirmProductName] = useState<string>("");
  const [confirmBrand, setConfirmBrand] = useState<string>("");
  const [confirmCategory, setConfirmCategory] =
    useState<ProductCategory>("serum");
  const [confirmAppType, setConfirmAppType] =
    useState<ApplicationType>("leave_on");
  const [confirmInciText, setConfirmInciText] = useState<string>("");
  const [confirmFormulaVersion, setConfirmFormulaVersion] =
    useState<string>("2026.1");
  const [confirmSourceType, setConfirmSourceType] =
    useState<ProductSubmission["sourceType"]>("manual_paste");
  const [confirmAttribution, setConfirmAttribution] = useState<string>(
    "Người dùng SafeLytic đóng góp",
  );
  const [confirmImageUrl, setConfirmImageUrl] = useState<string | undefined>(
    undefined,
  );
  const [contributeToLibrary, setContributeToLibrary] =
    useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const confirmationGateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (confirmationOpen && confirmationGateRef.current) {
      confirmationGateRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [confirmationOpen, confirmInciText]);

  const openConfirmationGate = (params: {
    productId?: string;
    barcode?: string;
    productName: string;
    brand?: string;
    category?: ProductCategory;
    applicationType: ApplicationType;
    rawInciText: string;
    formulaVersion?: string;
    sourceType?: ProductSubmission["sourceType"];
    attribution?: string;
    imageUrl?: string;
  }) => {
    const sanitized = sanitizeRawInciInput(params.rawInciText);
    setSelectedProductId(params.productId);
    setPendingBarcode(params.barcode ?? "");
    setConfirmProductName(params.productName);
    setConfirmBrand(params.brand ?? "");
    setConfirmCategory(params.category ?? "serum");
    setConfirmAppType(params.applicationType);
    setConfirmInciText(sanitized.sanitizedText);
    setConfirmFormulaVersion(params.formulaVersion ?? "2026.1");
    setConfirmSourceType(params.sourceType ?? "manual_paste");
    setConfirmAttribution(
      params.attribution ?? "Người dùng SafeLytic đóng góp",
    );
    setConfirmImageUrl(params.imageUrl);
    setContributeToLibrary(false);
    setConfirmationOpen(true);
  };

  const openPresetGate = (preset: SamplePreset) => {
    openConfirmationGate({
      productName: preset.productName,
      applicationType: preset.applicationType,
      rawInciText: preset.inci,
    });
  };

  const applyScanEntry = (entry: ScanEntry) => {
    setActiveTab(entry.method);
    if (entry.openSample) openPresetGate(SAMPLE_OCR_PRESETS[0]);
  };

  const handleSelectCatalogProduct = (product: Product) => {
    setBarcodeLookupNote("");
    openConfirmationGate({
      productId: product.id,
      barcode: product.barcode,
      productName: `${product.brand} — ${product.name}`,
      brand: product.brand,
      category: product.category,
      applicationType: product.applicationType,
      rawInciText: product.rawInciText,
      formulaVersion: product.formulaVersion,
      attribution: product.dataSource,
    });
  };

  const resolveBarcodeWorkflow = async (
    rawCode: string,
    fromPhoto = false,
  ): Promise<"exact" | "partial" | "none"> => {
    const clean = rawCode.trim();
    if (!clean) return "none";
    setBarcodeLookupNote("");

    const localHit =
      PRODUCT_BY_BARCODE.get(clean) ??
      communityProducts.find((p) => p.barcode === clean);
    if (localHit) {
      if (fromPhoto) {
        setPhotoStatus(
          t("scanner.photoStatus.barcodeFound", {
            code: clean,
            name: `${localHit.brand} — ${localHit.name}`,
          }),
        );
      }
      handleSelectCatalogProduct(localHit);
      return "exact";
    }

    setBarcodeLookupLoading(true);
    try {
      const res = await fetchWithTimeout(
        "/api/scan/extract",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ barcode: clean }),
        },
        8500,
      );
      const data = await res.json();

      if (data.mode === "open_beauty_facts" && data.extractedInciText) {
        setBarcodeLookupTone("info");
        setBarcodeLookupNote(t("scanner.barcodeObfHit"));
        if (fromPhoto) {
          setPhotoStatus(
            t("scanner.photoStatus.barcodeFound", {
              code: clean,
              name: data.productName || "Open Beauty Facts",
            }),
          );
        }
        openConfirmationGate({
          barcode: clean,
          productName: data.productName || `Sản phẩm mã vạch #${clean}`,
          brand: data.brand || "Open Beauty Facts",
          category: data.category || "serum",
          applicationType: data.applicationType || "leave_on",
          rawInciText: data.extractedInciText,
          sourceType: "open_beauty_facts",
          attribution: data.attribution || "Open Beauty Facts (ODbL)",
          imageUrl: data.imageUrl,
        });
        return "exact";
      }

      if (data.mode === "open_beauty_facts_partial") {
        setBarcodeLookupTone("warn");
        setBarcodeLookupNote(
          `${t("scanner.barcodeObfPartial")} (${data.productName || clean})`,
        );
        setPendingBarcode(clean);
        if (data.productName) {
          setPasteProductName(data.productName);
        }
        setConfirmBrand(data.brand || "");
        if (!fromPhoto) {
          setActiveTab("paste");
        }
        return "partial";
      }

      setBarcodeLookupTone("warn");
      setBarcodeLookupNote(t("scanner.barcodeNotFound"));
      setPendingBarcode(clean);
      if (!fromPhoto) {
        setActiveTab("photo");
      }
      return "none";
    } catch {
      setBarcodeLookupTone("warn");
      setBarcodeLookupNote(t("scanner.barcodeNotFound"));
      setPendingBarcode(clean);
      return "none";
    } finally {
      setBarcodeLookupLoading(false);
    }
  };

  const handleBarcodeLookup = async () => {
    await resolveBarcodeWorkflow(barcodeInput, false);
  };

  const handlePhotoFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError("");
    setPhotoStatus(t("scanner.qualityGateChecking"));

    try {
      const cleaned = await stripExifAndPrepareImageClient(file);
      setPhotoStatus(t("scanner.photoStatus.preparing"));

      // Stage 1: Real barcode decoding from uploaded photo (@zxing/library + native BarcodeDetector)
      const decodedBarcode = await decodeBarcodeFromDataUrl(cleaned.cleanDataUrl);
      if (decodedBarcode) {
        setBarcodeInput(decodedBarcode);
        const hitStatus = await resolveBarcodeWorkflow(decodedBarcode, true);
        if (hitStatus === "exact") {
          return;
        }
      }

      // Stage 2: Server Vision AI (when GEMINI_API_KEY configured)
      setPhotoStatus(t("scanner.photoStatus.readingLabel"));
      let data: {
        mode?: string;
        barcode?: string;
        product?: { id?: string };
        productName?: string;
        brand?: string;
        category?: ProductCategory;
        applicationType?: ApplicationType;
        extractedInciText?: string;
        attribution?: string;
        imageUrl?: string;
      } = { mode: "needs_client_ocr" };
      try {
        const res = await fetchWithTimeout(
          "/api/scan/extract",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              imageBase64: cleaned.cleanDataUrl,
              mimeType: cleaned.mimeType,
              queryName: pasteProductName.trim() || undefined,
            }),
          },
          9000,
        );
        if (res.ok) {
          data = await res.json();
        }
      } catch {
        data = { mode: "needs_client_ocr" };
      }

      if (data.mode !== "needs_client_ocr" && data.extractedInciText) {
        setPhotoStatus(
          data.productName
            ? t("scanner.photoStatus.recognized", { name: data.productName })
            : t("scanner.photoStatus.readFromPhoto"),
        );
        openConfirmationGate({
          barcode: data.barcode || decodedBarcode || pendingBarcode,
          productId: data.product?.id,
          productName:
            data.productName ||
            pasteProductName ||
            "Sản phẩm quét từ ảnh bao bì",
          brand: data.brand || confirmBrand || undefined,
          category: data.category,
          applicationType: data.applicationType || "leave_on",
          rawInciText: data.extractedInciText,
          sourceType:
            data.mode === "open_beauty_facts" ? "open_beauty_facts" : "ocr_user",
          attribution:
            data.attribution || "Vision AI Camera bao bì (Người dùng xác nhận)",
          imageUrl: data.imageUrl,
        });
        return;
      }

      // Stage 3: Honest real offline OCR in browser (Tesseract.js) for back INCI or front product name
      setPhotoStatus(t("scanner.photoStatus.readingText"));
      const ocr = await runClientOcrOnDataUrl(cleaned.cleanDataUrl);

      if (ocr.detectedBarcode && ocr.detectedBarcode !== decodedBarcode) {
        setBarcodeInput(ocr.detectedBarcode);
        const ocrBarcodeHit = await resolveBarcodeWorkflow(
          ocr.detectedBarcode,
          true,
        );
        if (ocrBarcodeHit === "exact") {
          return;
        }
      }

      if (ocr.kind === "inci_label" && ocr.extractedInciText) {
        setPhotoStatus(t("scanner.photoStatus.readFromPhoto"));
        openConfirmationGate({
          barcode: ocr.detectedBarcode || decodedBarcode || pendingBarcode,
          productName:
            pasteProductName || "Sản phẩm trích xuất từ ảnh nhãn bao bì",
          brand: confirmBrand || undefined,
          applicationType: "leave_on",
          rawInciText: ocr.extractedInciText,
          sourceType: "ocr_user",
          attribution: "OCR bao bì cục bộ (Tesseract.js)",
        });
        return;
      }

      if (ocr.kind === "front_product" && ocr.productSearchQuery) {
        setPhotoStatus(
          t("scanner.photoStatus.matchingName", { query: ocr.productSearchQuery }),
        );
        const matchRes = await fetchWithTimeout(
          "/api/scan/extract",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ queryName: ocr.productSearchQuery }),
          },
          8500,
        );
        const matchData = await matchRes.json();

        if (matchData.extractedInciText) {
          setPhotoStatus(
            t("scanner.photoStatus.recognized", { name: matchData.productName }),
          );
          openConfirmationGate({
            productId: matchData.product?.id,
            barcode:
              matchData.barcode ||
              ocr.detectedBarcode ||
              decodedBarcode ||
              pendingBarcode,
            productName: matchData.productName,
            brand: matchData.brand || undefined,
            category: matchData.category,
            applicationType: matchData.applicationType || "leave_on",
            rawInciText: matchData.extractedInciText,
            sourceType:
              matchData.mode === "open_beauty_facts"
                ? "open_beauty_facts"
                : "ocr_user",
            attribution:
              matchData.attribution || "Nhận diện mặt trước bao bì + Open Beauty Facts",
            imageUrl: matchData.imageUrl,
          });
          return;
        }

        setSearchQuery(ocr.productSearchQuery);
        setPasteProductName(ocr.productSearchQuery);
        setPhotoStatus("");
        setPhotoError(
          t("scanner.photoErrors.frontNotMatched", {
            query: ocr.productSearchQuery,
            searchTab: t("scanner.tabs.search"),
          }),
        );
        return;
      }

      setPhotoStatus("");
      setPhotoError(
        decodedBarcode
          ? t("scanner.photoErrors.barcodeNotFound", {
              code: decodedBarcode,
              pasteTab: t("scanner.tabs.paste"),
            })
          : t("scanner.photoErrors.unreadable"),
      );
    } catch (err) {
      setPhotoStatus("");
      setPhotoError(
        err instanceof Error ? err.message : t("errors.imageInvalidMime"),
      );
    } finally {
      e.target.value = "";
    }
  };

  const handlePasteExtract = () => {
    if (!pasteInciText.trim()) return;
    openConfirmationGate({
      barcode: pendingBarcode,
      productName:
        pasteProductName.trim() || "Sản phẩm phân tích từ bảng INCI",
      brand: confirmBrand || undefined,
      applicationType: "leave_on",
      rawInciText: pasteInciText,
      sourceType: "manual_paste",
      attribution: "Người dùng dán & đối chiếu bao bì",
    });
  };

  const handleRunConfirmedAnalysis = async () => {
    if (!confirmInciText.trim()) return;
    setIsAnalyzing(true);
    try {
      const resolvedName =
        confirmProductName.trim() || "Sản phẩm chăm sóc da cá nhân";
      const resolvedBrand = confirmBrand.trim() || "Đóng góp cộng đồng";

      const analyzePayload = {
        productId: selectedProductId,
        productName: resolvedName,
        brand: confirmBrand.trim() || undefined,
        applicationType: confirmAppType,
        rawInciText: confirmInciText,
        formulaVersion: confirmFormulaVersion,
        profile,
      };

      let snapshot: ReturnType<typeof evaluateCompatibility>;
      try {
        const res = await fetchWithTimeout(
          "/api/analyze",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(analyzePayload),
          },
          9000,
        );
        if (!res.ok) throw new Error("Analyze API error");
        const data = await res.json();
        snapshot = data.snapshot ?? evaluateCompatibility(analyzePayload);
      } catch {
        snapshot = evaluateCompatibility(analyzePayload);
      }

      await SafeLyticRepository.saveAnalysis(snapshot);

      if (snapshot.missingData.length > 0) {
        await SafeLyticRepository.recordUnknownIngredients(snapshot.missingData);
      }

      if (!selectedProductId && contributeToLibrary) {
        await SafeLyticRepository.submitProductContribution({
          barcode: pendingBarcode,
          productName: resolvedName,
          brand: resolvedBrand,
          category: confirmCategory,
          applicationType: confirmAppType,
          rawInciText: confirmInciText,
          imageUrl: confirmImageUrl,
          sourceType: confirmSourceType,
          attribution: confirmAttribution,
        });
        void fetch("/api/submissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            barcode: pendingBarcode,
            productName: resolvedName,
            brand: resolvedBrand,
            category: confirmCategory,
            applicationType: confirmAppType,
            rawInciText: confirmInciText,
            sourceType: confirmSourceType,
            attribution: confirmAttribution,
          }),
        }).catch(() => {});
      }

      router.push(`/analysis/${snapshot.id}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const allCatalogForSearch: Product[] = [
    ...communityProducts.filter(
      (cp) => !PRODUCTS_CATALOG.some((p) => p.barcode === cp.barcode),
    ),
    ...PRODUCTS_CATALOG,
  ];

  const filteredProducts = allCatalogForSearch
    .filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.rawInciText.toLowerCase().includes(q)
      );
    })
    .slice(0, 8);

  const previewParsed = confirmationOpen
    ? parseAndResolveInciList(confirmInciText)
    : null;

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <ScanEntryReader onEntry={applyScanEntry} />
      </Suspense>
      <FadeInUp>
        <Card radius="hero" className="border-border/65 bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-1.5 pb-4">
            <p className="text-eyebrow font-medium uppercase tracking-[0.08em] text-primary">
              {t("scanner.eyebrow")}
            </p>
            <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {t("scanner.title")}
            </h1>
            <CardDescription>{t("scanner.subtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScanHowItWorks />
            <div
              role="tablist"
              aria-label={t("scanner.tabsLabel")}
              className="grid grid-cols-3 gap-1.5 sm:gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "photo"}
                onClick={() => setActiveTab("photo")}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border px-2 py-2 text-chip font-semibold transition-all sm:px-4 md:text-subtitle cursor-pointer ${
                  activeTab === "photo"
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <Camera className="size-4 shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{t("scanner.tabsShort.photo")}</span>
                <span className="hidden sm:inline">{t("scanner.tabs.photo")}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "search"}
                onClick={() => setActiveTab("search")}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border px-2 py-2 text-chip font-semibold transition-all sm:px-4 md:text-subtitle cursor-pointer ${
                  activeTab === "search"
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <Search className="size-4 shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{t("scanner.tabsShort.search")}</span>
                <span className="hidden sm:inline">{t("scanner.tabs.search")}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "paste"}
                onClick={() => setActiveTab("paste")}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border px-2 py-2 text-chip font-semibold transition-all sm:px-4 md:text-subtitle cursor-pointer ${
                  activeTab === "paste"
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <ClipboardPaste className="size-4 shrink-0" aria-hidden="true" />
                <span>{t("scanner.tabs.paste")}</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </FadeInUp>

      {!loading && analyses.length === 0 && (
        <SampleScanCard onTrySample={() => openPresetGate(SAMPLE_OCR_PRESETS[0])} />
      )}

      {barcodeLookupNote && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-reading font-medium ${
            barcodeLookupTone === "info"
              ? "border-verdict-compatible-border bg-verdict-compatible-bg text-verdict-compatible-fg"
              : "border-verdict-caution-border bg-verdict-caution-bg text-verdict-caution-fg"
          }`}
        >
          <Globe className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div className="space-y-0.5">
            <p>{barcodeLookupNote}</p>
            {pendingBarcode && (
              <p className="font-mono text-subtitle opacity-85">
                EAN / UPC: {pendingBarcode}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Tab 1: Photo / Upload with Optical Viewfinder & EXIF Strip */}
      {activeTab === "photo" && (
        <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t("scanner.tabs.photo")}</CardTitle>
            <CardDescription>
              {t("scanner.useWhen.photo")} {t("scanner.photoInstructions")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div data-tour="scan-viewfinder">
              <ScannerViewfinder
                inputId="photo-upload-input"
                title={t("scanner.photoCaptureCta")}
                subtitle={t("scanner.photoPrivacyNote")}
                onFileChange={handlePhotoFileChange}
              />
            </div>

            {/* Visual Capture Guides for Higher First-Try Accuracy */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/80 p-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border/60">
                  <Image
                    src="/images/atelier/scan-guide-barcode.jpg"
                    alt={t("scanner.captureGuides.barcode.alt")}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-label font-semibold text-foreground">
                    {t("scanner.captureGuides.barcode.title")}
                  </p>
                  <p className="text-subtitle leading-snug text-muted-foreground">
                    {t("scanner.captureGuides.barcode.body")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/80 p-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border/60">
                  <Image
                    src="/images/atelier/scan-guide-inci.jpg"
                    alt={t("scanner.captureGuides.label.alt")}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-label font-semibold text-foreground">
                    {t("scanner.captureGuides.label.title")}
                  </p>
                  <p className="text-subtitle leading-snug text-muted-foreground">
                    {t("scanner.captureGuides.label.body")}
                  </p>
                </div>
              </div>
            </div>

            {photoStatus && (
              <p
                role="status"
                className="font-mono text-reading font-semibold text-verdict-compatible-fg"
              >
                {photoStatus}
              </p>
            )}
            {photoError && (
              <p role="alert" className="text-reading font-semibold text-destructive">
                {photoError}
              </p>
            )}

            <div className="space-y-2 pt-2">
              <p className="text-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {t("scanner.samplePresetsTitle")}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {SAMPLE_OCR_PRESETS.map((preset) => (
                  <button
                    key={preset.labelKey}
                    type="button"
                    onClick={() => openPresetGate(preset)}
                    className="flex min-h-11 items-center justify-between gap-2 rounded-full border border-border/80 bg-card/85 px-4 py-2 text-left text-subtitle font-medium text-foreground transition-colors hover:border-primary cursor-pointer"
                  >
                    <span>{t(preset.labelKey)}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 2: Search Name / Barcode (iOS Safari compatible) */}
      {activeTab === "search" && (
        <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t("scanner.tabs.search")}</CardTitle>
            <CardDescription>
              {t("scanner.useWhen.search")} {t("scanner.iosFallbackNote")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="catalog-search-input">{t("scanner.searchLabel")}</Label>
                <Input
                  id="catalog-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("scanner.searchPlaceholder")}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="barcode-input">
                  {t("scanner.barcodeLabel")} (EAN-13 / UPC)
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="barcode-input"
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value)}
                    placeholder={t("scanner.barcodePlaceholder")}
                    className="font-mono"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleBarcodeLookup}
                    disabled={barcodeLookupLoading || !barcodeInput.trim()}
                  >
                    {barcodeLookupLoading ? (
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Barcode className="size-4" aria-hidden="true" />
                    )}
                    <span>
                      {barcodeLookupLoading
                        ? t("common.loading")
                        : t("scanner.barcodeLookupCta")}
                    </span>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {filteredProducts.map((prod) => {
                const thumbUrl = resolveProductImageUrl(prod);
                return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => handleSelectCatalogProduct(prod)}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3.5 text-left transition-all hover:border-primary hover:shadow-sm cursor-pointer"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-1">
                    {thumbUrl ? (
                      <Image
                        src={thumbUrl}
                        alt={`${prod.brand} ${prod.name}`}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <ProductSpecimenIcon category={prod.category} className="size-6" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-mono text-subtitle font-semibold text-primary">
                        {prod.brand} • {prod.barcode}
                      </span>
                      <Badge variant="outline">
                        {prod.applicationType === "rinse_off"
                          ? t("common.rinseOff")
                          : t("common.leaveOn")}
                      </Badge>
                    </div>
                    <p className="font-display text-label font-bold text-foreground">
                      {prod.name}
                    </p>
                    <p className="text-subtitle text-muted-foreground line-clamp-1">
                      INCI: {prod.rawInciText}
                    </p>
                  </div>
                </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 3: Paste Raw INCI */}
      {activeTab === "paste" && (
        <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t("scanner.tabs.paste")}</CardTitle>
            <CardDescription>
              {t("scanner.useWhen.paste")} {t("scanner.inciExplainer")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="paste-product-name">{t("scanner.pasteNameLabel")}</Label>
              <Input
                id="paste-product-name"
                value={pasteProductName}
                onChange={(e) => setPasteProductName(e.target.value)}
                placeholder={t("scanner.pasteNamePlaceholder")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="paste-inci-textarea">
                {t("scanner.pasteLabel")} *
              </Label>
              <Textarea
                id="paste-inci-textarea"
                rows={5}
                value={pasteInciText}
                onChange={(e) => setPasteInciText(e.target.value)}
                placeholder={t("scanner.pastePlaceholder")}
                className="font-mono text-reading"
              />
            </div>

            <Button
              type="button"
              onClick={handlePasteExtract}
              disabled={!pasteInciText.trim()}
            >
              <FileCheck2 className="size-4" aria-hidden="true" />
              <span>{t("scanner.extractCta")}</span>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* USER CONFIRMATION GATE */}
      {confirmationOpen && previewParsed && (
        <div ref={confirmationGateRef}>
          <FadeInUp>
            <Card
              radius="hero"
              className="border-2 border-primary bg-card shadow-lg"
            >
          <CardHeader className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  <span>{t("scanner.confirmationStepLabel")}</span>
                </Badge>
                {!selectedProductId && (
                  <Badge variant="outline">
                    <Globe className="size-3.5" aria-hidden="true" />
                    <span>{t(`scanner.sourceLabels.${confirmSourceType}`)}</span>
                  </Badge>
                )}
              </div>
              <Badge variant="secondary">
                {t("scanner.ingredientCountBadge", {
                  count: previewParsed.items.length,
                  percent: Math.round(previewParsed.coverageRatio * 100),
                })}
              </Badge>
            </div>
            <CardTitle>{t("scanner.confirmationGateTitle")}</CardTitle>
            <CardDescription>{t("scanner.confirmationGateDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="confirm-product-name">{t("scanner.productNameLabel")}</Label>
                <Input
                  id="confirm-product-name"
                  value={confirmProductName}
                  onChange={(e) => setConfirmProductName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label>{t("scanner.applicationTypeLabel")}</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmAppType("leave_on")}
                    aria-pressed={confirmAppType === "leave_on"}
                    className={`min-h-11 rounded-2xl border px-3 py-2 text-chip font-semibold transition-all cursor-pointer ${
                      confirmAppType === "leave_on"
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    {t("common.leaveOn")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAppType("rinse_off")}
                    aria-pressed={confirmAppType === "rinse_off"}
                    className={`min-h-11 rounded-2xl border px-3 py-2 text-chip font-semibold transition-all cursor-pointer ${
                      confirmAppType === "rinse_off"
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    {t("common.rinseOff")}
                  </button>
                </div>
              </div>
            </div>

            {!selectedProductId && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="confirm-brand">{t("scanner.brandLabel")}</Label>
                  <Input
                    id="confirm-brand"
                    value={confirmBrand}
                    onChange={(e) => setConfirmBrand(e.target.value)}
                    placeholder={t("scanner.brandPlaceholder")}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>{t("scanner.categoryLabel")}</Label>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        "cleanser",
                        "toner",
                        "serum",
                        "treatment",
                        "moisturizer",
                        "sunscreen",
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setConfirmCategory(cat)}
                        aria-pressed={confirmCategory === cat}
                        className={`min-h-11 rounded-full border px-3 py-1 text-chip font-semibold transition-all cursor-pointer ${
                          confirmCategory === cat
                            ? "border-primary bg-secondary text-secondary-foreground"
                            : "border-border bg-card text-foreground"
                        }`}
                      >
                        {t(`routine.categories.${cat}`)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="confirm-inci-editor">
                {t("scanner.inciEditLabel")}
              </Label>
              <Textarea
                id="confirm-inci-editor"
                rows={4}
                value={confirmInciText}
                onChange={(e) => setConfirmInciText(e.target.value)}
                className="font-mono text-reading"
              />
            </div>

            <InciSpectrumBar items={previewParsed.items} findings={[]} />

            <div className="space-y-2">
              <p className="text-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {t("scanner.matchResultsTitle")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {previewParsed.items.map((item) => (
                  <span
                    key={`${item.position}-${item.rawName}`}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-chip font-medium ${
                      item.matchedIngredientId
                        ? "border-verdict-compatible-border bg-verdict-compatible-bg/60 text-verdict-compatible-fg"
                        : "border-verdict-unknown-border bg-verdict-unknown-bg/60 text-verdict-unknown-fg"
                    }`}
                  >
                    <span className="font-mono">#{item.position}</span>
                    <span>{item.rawName}</span>
                    {item.matchTier === "fuzzy" && (
                      <span className="text-chip underline">({t("scanner.spellingFixed")})</span>
                    )}
                    {item.section !== "standard" && (
                      <span className="text-chip font-semibold">
                        · {t(`scanner.sectionLabels.${item.section}`)}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {!selectedProductId && (
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card-soft p-3.5">
                <Checkbox
                  id="contribute-library-checkbox"
                  checked={contributeToLibrary}
                  onCheckedChange={(checked) =>
                    setContributeToLibrary(checked === true)
                  }
                  className="mt-0.5"
                />
                <div className="space-y-0.5">
                  <Label
                    htmlFor="contribute-library-checkbox"
                    className="flex items-center gap-1.5 text-label font-semibold cursor-pointer"
                  >
                    <Send className="size-3.5 text-primary" aria-hidden="true" />
                    <span>{t("scanner.contributeLabel")}</span>
                  </Label>
                  <p className="text-subtitle text-muted-foreground">
                    {t("scanner.contributeHint")}
                    {pendingBarcode
                      ? ` ${t("scanner.barcodeNote", { code: pendingBarcode })}`
                      : ""}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setConfirmationOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button
                type="button"
                size="lg"
                onClick={handleRunConfirmedAnalysis}
                disabled={isAnalyzing || !confirmInciText.trim()}
              >
                {isAnalyzing ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="size-4" aria-hidden="true" />
                )}
                <span>
                  {isAnalyzing
                    ? t("scanner.analyzing")
                    : t("scanner.analyzeNowCta")}
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>
          </FadeInUp>
        </div>
      )}
    </div>
  );
}
