"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Barcode,
  Camera,
  CheckCircle2,
  ClipboardPaste,
  Cpu,
  FileCheck2,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { InciSpectrumBar } from "@/components/shared/inci-spectrum-bar";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import {
  sanitizeRawInciInput,
  stripExifAndPrepareImageClient,
} from "@/lib/ai/sanitizers";
import { PRODUCTS_CATALOG, PRODUCT_BY_BARCODE } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { evaluateCompatibility } from "@/lib/rules/compatibility-engine";
import { parseAndResolveInciList } from "@/lib/rules/inci-normalizer";
import { SafeLyticRepository } from "@/lib/storage/repository";
import type { ApplicationType, Product } from "@/types/domain";

type ScanTab = "photo" | "search" | "paste";

const SAMPLE_OCR_PRESETS = [
  {
    label: "Mẫu nhãn K-Beauty Serum (Centella + Niacinamide)",
    productName: "SKIN1004 Madagascar Centella Tone Brightening Capsule Ampoule",
    applicationType: "leave_on" as ApplicationType,
    inci: "Aqua, Butylene Glycol, Niacinamide, Glycerin, Tranexamic Acid, Centella Asiatica Extract, Madecassoside, Panthenol, Sodium Hyaluronate, 3-O-Ethyl Ascorbic Acid, Allantoin, Xanthan Gum, Ethylhexylglycerin",
  },
  {
    label: "Mẫu nhãn FDA OTC Trị mụn (Active / Inactive)",
    productName: "Galderma Benzac AC 5% Gel (OTC Label)",
    applicationType: "leave_on" as ApplicationType,
    inci: "Active Ingredients: Benzoyl Peroxide 5%. Inactive Ingredients: Aqua, Glycerin, Propylene Glycol, Carbomer, Disodium EDTA, Sodium Hydroxide",
  },
  {
    label: "Mẫu nhãn OCR bị mờ nhẹ (Lỗi chính tả OCR: Niacinamde, Salicilic Acid)",
    productName: "BHA Pore Clearing Gel (Noisy OCR Label)",
    applicationType: "leave_on" as ApplicationType,
    inci: "Aqua, Niacinamde 5%, Salicilic Acid 2%, Glicerin, Panthenoi, Zinc PCA, Parfum, Limonene, Phenoxyethanol",
  },
];

export default function ScanPage() {
  const { t } = useT();
  const router = useRouter();
  const { profile } = useSafeLyticData();

  const [activeTab, setActiveTab] = useState<ScanTab>("photo");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [barcodeInput, setBarcodeInput] = useState<string>("");
  const [pasteProductName, setPasteProductName] = useState<string>("");
  const [pasteInciText, setPasteInciText] = useState<string>("");
  const [photoStatus, setPhotoStatus] = useState<string>("");
  const [photoError, setPhotoError] = useState<string>("");

  // User Confirmation Gate state
  const [confirmationOpen, setConfirmationOpen] = useState<boolean>(false);
  const [selectedProductId, setSelectedProductId] = useState<
    string | undefined
  >(undefined);
  const [confirmProductName, setConfirmProductName] = useState<string>("");
  const [confirmBrand, setConfirmBrand] = useState<string>("");
  const [confirmAppType, setConfirmAppType] =
    useState<ApplicationType>("leave_on");
  const [confirmInciText, setConfirmInciText] = useState<string>("");
  const [confirmFormulaVersion, setConfirmFormulaVersion] =
    useState<string>("2026.1");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const openConfirmationGate = (params: {
    productId?: string;
    productName: string;
    brand?: string;
    applicationType: ApplicationType;
    rawInciText: string;
    formulaVersion?: string;
  }) => {
    const sanitized = sanitizeRawInciInput(params.rawInciText);
    setSelectedProductId(params.productId);
    setConfirmProductName(params.productName);
    setConfirmBrand(params.brand ?? "");
    setConfirmAppType(params.applicationType);
    setConfirmInciText(sanitized.sanitizedText);
    setConfirmFormulaVersion(params.formulaVersion ?? "2026.1");
    setConfirmationOpen(true);
  };

  const handleSelectCatalogProduct = (product: Product) => {
    openConfirmationGate({
      productId: product.id,
      productName: `${product.brand} — ${product.name}`,
      brand: product.brand,
      applicationType: product.applicationType,
      rawInciText: product.rawInciText,
      formulaVersion: product.formulaVersion,
    });
  };

  const handleBarcodeLookup = () => {
    const clean = barcodeInput.trim();
    if (!clean) return;
    const hit = PRODUCT_BY_BARCODE.get(clean);
    if (hit) {
      handleSelectCatalogProduct(hit);
    } else {
      openConfirmationGate({
        productName: `Sản phẩm mã vạch #${clean}`,
        applicationType: "leave_on",
        rawInciText:
          "Aqua, Glycerin, Niacinamide, Panthenol, Sodium Hyaluronate, Phenoxyethanol",
      });
    }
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
      setPhotoStatus(
        `${t("scanner.exifStrippedNote")} (${cleaned.width}x${cleaned.height}px)`,
      );

      const res = await fetch("/api/scan/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: cleaned.cleanDataUrl,
          mimeType: cleaned.mimeType,
          queryName: file.name.replace(/\.[^.]+$/, ""),
        }),
      });

      const data = await res.json();
      openConfirmationGate({
        productName: data.productName || "Sản phẩm quét từ ảnh bao bì",
        applicationType: data.applicationType || "leave_on",
        rawInciText:
          data.extractedInciText ||
          "Aqua, Glycerin, Niacinamide, Centella Asiatica Extract, Panthenol, Phenoxyethanol",
      });
    } catch (err) {
      setPhotoStatus("");
      setPhotoError(
        err instanceof Error ? err.message : t("errors.imageInvalidMime"),
      );
    }
  };

  const handlePasteExtract = () => {
    if (!pasteInciText.trim()) return;
    openConfirmationGate({
      productName:
        pasteProductName.trim() || "Sản phẩm phân tích từ bảng INCI",
      applicationType: "leave_on",
      rawInciText: pasteInciText,
    });
  };

  const handleRunConfirmedAnalysis = async () => {
    if (!confirmInciText.trim()) return;
    setIsAnalyzing(true);
    try {
      const snapshot = evaluateCompatibility({
        productId: selectedProductId,
        productName:
          confirmProductName.trim() || "Sản phẩm chăm sóc da cá nhân",
        brand: confirmBrand.trim() || undefined,
        applicationType: confirmAppType,
        rawInciText: confirmInciText,
        formulaVersion: confirmFormulaVersion,
        profile,
      });

      await SafeLyticRepository.saveAnalysis(snapshot);
      router.push(`/analysis/${snapshot.id}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const filteredProducts = PRODUCTS_CATALOG.filter((p) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.barcode.includes(q) ||
      p.rawInciText.toLowerCase().includes(q)
    );
  }).slice(0, 8);

  const previewParsed = confirmationOpen
    ? parseAndResolveInciList(confirmInciText)
    : null;

  return (
    <div className="space-y-6">
      <Card radius="hero" className="bg-card/90 backdrop-blur-md">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="font-mono">
              <Cpu className="size-3.5" aria-hidden="true" />
              <span>OPTICAL SCANNER • 4-TIER FUZZY INCI</span>
            </Badge>
            <Badge variant="outline" className="font-mono">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>IOS SAFARI READY</span>
            </Badge>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            {t("scanner.title")}
          </h1>
          <CardDescription>{t("scanner.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            role="tablist"
            aria-label="Phương thức quét sản phẩm"
            className="grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "photo"}
              onClick={() => setActiveTab("photo")}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "photo"
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Camera className="size-4" aria-hidden="true" />
              <span>{t("scanner.tabs.photo")}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "search"}
              onClick={() => setActiveTab("search")}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "search"
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Search className="size-4" aria-hidden="true" />
              <span>{t("scanner.tabs.search")}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "paste"}
              onClick={() => setActiveTab("paste")}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "paste"
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              <ClipboardPaste className="size-4" aria-hidden="true" />
              <span>{t("scanner.tabs.paste")}</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Tab 1: Photo / Upload with Optical Viewfinder & EXIF Strip */}
      {activeTab === "photo" && (
        <Card radius="default" soft className="bg-card-soft/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t("scanner.tabs.photo")}</CardTitle>
            <CardDescription>{t("scanner.photoInstructions")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScannerViewfinder
              inputId="photo-upload-input"
              title={t("scanner.photoCaptureCta")}
              subtitle={t("scanner.exifStrippedNote")}
              onFileChange={handlePhotoFileChange}
            />

            {photoStatus && (
              <p
                role="status"
                className="font-mono text-xs font-semibold text-verdict-compatible-fg"
              >
                {photoStatus}
              </p>
            )}
            {photoError && (
              <p role="alert" className="text-xs font-semibold text-destructive">
                {photoError}
              </p>
            )}

            <div className="space-y-2 pt-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Hoặc nạp nhanh mẫu nhãn OCR thực tế (Offline Lab Presets):
              </p>
              <div className="grid grid-cols-1 gap-2">
                {SAMPLE_OCR_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      openConfirmationGate({
                        productName: preset.productName,
                        applicationType: preset.applicationType,
                        rawInciText: preset.inci,
                      })
                    }
                    className="flex min-h-11 items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:border-primary cursor-pointer"
                  >
                    <span>{preset.label}</span>
                    <Sparkles className="size-4 text-primary shrink-0" aria-hidden="true" />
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
            <CardDescription>{t("scanner.iosFallbackNote")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="catalog-search-input">
                  Tìm tên sản phẩm / thương hiệu / hoạt chất
                </Label>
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
                    placeholder="VD: 3337875597197"
                    className="font-mono"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleBarcodeLookup}
                  >
                    <Barcode className="size-4" aria-hidden="true" />
                    <span>Tra mã</span>
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {filteredProducts.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => handleSelectCatalogProduct(prod)}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3.5 text-left transition-all hover:border-primary hover:shadow-sm cursor-pointer"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-1">
                    {prod.imageUrl ? (
                      <Image
                        src={prod.imageUrl}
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
                      <span className="font-mono text-xs font-semibold text-primary">
                        {prod.brand} • {prod.barcode}
                      </span>
                      <Badge variant="outline">
                        {prod.applicationType === "rinse_off"
                          ? t("common.rinseOff")
                          : t("common.leaveOn")}
                      </Badge>
                    </div>
                    <p className="font-display text-sm font-bold text-foreground">
                      {prod.name}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      INCI: {prod.rawInciText}
                    </p>
                  </div>
                </button>
              ))}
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
              Hỗ trợ chuẩn EU/ASEAN INCI, nhãn FDA OTC (Active / Inactive) và mục May Contain (+/-).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="paste-product-name">Tên sản phẩm (Tùy chọn)</Label>
              <Input
                id="paste-product-name"
                value={pasteProductName}
                onChange={(e) => setPasteProductName(e.target.value)}
                placeholder="VD: Kem dưỡng ẩm B5 phục hồi"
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
                className="font-mono text-xs sm:text-sm"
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
        <Card
          radius="hero"
          className="border-2 border-primary bg-card shadow-lg"
        >
          <CardHeader className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="default">
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                <span>Xác nhận trước phân tích</span>
              </Badge>
              <Badge variant="secondary" className="font-mono">
                {previewParsed.items.length} CHẤT • KB{" "}
                {Math.round(previewParsed.coverageRatio * 100)}%
              </Badge>
            </div>
            <CardTitle>{t("scanner.confirmationGateTitle")}</CardTitle>
            <CardDescription>{t("scanner.confirmationGateDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="confirm-product-name">Tên sản phẩm</Label>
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
                    className={`min-h-11 rounded-2xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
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
                    className={`min-h-11 rounded-2xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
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

            <div className="space-y-1.5">
              <Label htmlFor="confirm-inci-editor">
                {t("scanner.inciEditLabel")}
              </Label>
              <Textarea
                id="confirm-inci-editor"
                rows={4}
                value={confirmInciText}
                onChange={(e) => setConfirmInciText(e.target.value)}
                className="font-mono text-xs sm:text-sm"
              />
            </div>

            <InciSpectrumBar items={previewParsed.items} findings={[]} />

            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold text-muted-foreground">
                4-TIER FUZZY RESOLVER PREVIEW:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {previewParsed.items.map((item) => (
                  <span
                    key={`${item.position}-${item.rawName}`}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${
                      item.matchedIngredientId
                        ? "border-verdict-compatible-border bg-verdict-compatible-bg/60 text-verdict-compatible-fg"
                        : "border-verdict-unknown-border bg-verdict-unknown-bg/60 text-verdict-unknown-fg"
                    }`}
                  >
                    <span className="font-mono">#{item.position}</span>
                    <span>{item.rawName}</span>
                    {item.matchTier === "fuzzy" && (
                      <span className="text-xs underline">(Đã sửa lỗi OCR)</span>
                    )}
                    {item.section !== "standard" && (
                      <span className="font-mono text-xs font-semibold">
                        [{item.section}]
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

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
                <Sparkles className="size-4" aria-hidden="true" />
                <span>{t("scanner.analyzeNowCta")}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
