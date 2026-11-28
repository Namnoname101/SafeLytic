"use client";

import { useState } from "react";
import {
  CheckCircle as CheckCircle2,
  ClipboardText as ClipboardCheck,
  Database,
  FileText as FileSpreadsheet,
  Flask as FlaskConical,
  Leaf as Sparkles,
  UploadSimple as Upload,
  XCircle,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import {
  parseBulkCatalogInput,
  parseCosIngCsv,
} from "@/lib/data/cosing-importer";
import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import { PRODUCTS_CATALOG } from "@/lib/data/products";
import { useT } from "@/lib/i18n/use-t";
import { parseAndResolveInciList } from "@/lib/rules/inci-normalizer";
import { SafeLyticRepository } from "@/lib/storage/repository";
import type { FeedbackReport, ProductSubmission } from "@/types/domain";

const SAMPLE_CATALOG_CSV = [
  "name,brand,category,applicationType,barcode,rawInciText,dataSource,imageUrl",
  'Hydro-Calm Cica Toner,Zakka Naturals,toner,leave_on,8938530112233,"Aqua, Centella Asiatica Extract, Panthenol, Glycerin, Niacinamide, Allantoin, Phenoxyethanol, Ethylhexylglycerin",Zakka Naturals Official Label,/images/products/prod-zakka-hydro-calm-toner.jpg',
  'Atoderm Intensive Baume,Bioderma,moisturizer,leave_on,3401399373176,"Aqua, Glycerin, Paraffinum Liquidum, Niacinamide, Phytosphingosine, Cholesterol, Carbomer, Disodium EDTA",Bioderma Official EU Packaging,/images/products/prod-bioderma-atoderm-baume.jpg',
  'Effaclar Duo+M,La Roche-Posay,treatment,leave_on,3337875863353,"Aqua, Glycerin, Dimethicone, Niacinamide, Salicylic Acid, Capryloyl Salicylic Acid, Piroctone Olamine, Parfum",La Roche-Posay Official Formula,/images/products/prod-lrp-effaclar-duo-m.jpg',
].join("\n");

const SAMPLE_COSING_CSV = [
  "COSING Ref No,INCI name,INN name,CAS No,Function,Restriction,Chem/IUPAC Name / Description",
  '991001,Palmitoyl Tripeptide-5,,623172-56-5,"SKIN CONDITIONING",,Tripeptide signaling peptide for barrier elasticity',
  '991002,Squalene,,111-02-4,"EMOLLIENT, SKIN CONDITIONING",,Unsaturated hydrocarbon precursor to squalane',
  '991003,Azelaic Acid,,123-99-9,"BUFFERING, KERATOLYTIC",,Already exists in SafeLytic KB (should auto-skip)',
].join("\n");

type AdminTab = "submissions" | "import" | "feedback" | "unknown";

export default function AdminCurationPage() {
  const { t } = useT();
  const {
    feedbackReports,
    unknownStats,
    productSubmissions,
    communityProducts,
  } = useSafeLyticData();

  const [activeTab, setActiveTab] = useState<AdminTab>("submissions");
  const [statusFilter, setStatusFilter] = useState<
    "all" | FeedbackReport["status"]
  >("all");
  const [subFilter, setSubFilter] = useState<
    "all" | ProductSubmission["status"]
  >("all");

  // Bulk Importer State
  const [importMode, setImportMode] = useState<"catalog" | "cosing">("catalog");
  const [importText, setImportText] = useState<string>("");
  const [importNotice, setImportNotice] = useState<string>("");

  const filteredFeedback = feedbackReports.filter((r) =>
    statusFilter === "all" ? true : r.status === statusFilter,
  );
  const filteredSubmissions = productSubmissions.filter((s) =>
    subFilter === "all" ? true : s.status === subFilter,
  );

  const existingBarcodes = new Set([
    ...PRODUCTS_CATALOG.map((p) => p.barcode),
    ...communityProducts.map((p) => p.barcode),
  ]);

  const catalogPreview =
    importMode === "catalog" && importText.trim()
      ? parseBulkCatalogInput(importText, existingBarcodes)
      : null;

  const cosingPreview =
    importMode === "cosing" && importText.trim()
      ? parseCosIngCsv(importText)
      : null;

  const handleUpdateFeedbackStatus = async (
    id: string,
    status: FeedbackReport["status"],
  ) => {
    await SafeLyticRepository.updateFeedbackStatus(id, status);
  };

  const handleReviewSubmission = async (
    id: string,
    status: "approved" | "rejected",
  ) => {
    await SafeLyticRepository.reviewProductSubmission(id, status);
  };

  const handlePublishBulkCatalog = async () => {
    if (!catalogPreview || catalogPreview.products.length === 0) return;
    const count = await SafeLyticRepository.importCommunityProducts(
      catalogPreview.products,
    );
    setImportNotice(
      `Đã nhập thành công ${count} sản phẩm vào kho Khám phá & Quét mã vạch cục bộ.`,
    );
  };

  return (
    <div className="space-y-6">
      <Card radius="hero">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              <ClipboardCheck className="size-3.5" aria-hidden="true" />
              <span>Data Curation &amp; Catalog Scaling Pipeline</span>
            </Badge>
            <Badge variant="outline" className="font-mono">
              {INGREDIENTS_KB.length} INCI KB •{" "}
              {PRODUCTS_CATALOG.length + communityProducts.length} SKU
            </Badge>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("admin.title")}
          </h1>
          <CardDescription>{t("admin.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("submissions")}
            aria-pressed={activeTab === "submissions"}
            className={`min-h-11 rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
              activeTab === "submissions"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {t("admin.submissionsTab")} ({productSubmissions.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("import")}
            aria-pressed={activeTab === "import"}
            className={`min-h-11 rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
              activeTab === "import"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {t("admin.bulkImportTab")}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("feedback")}
            aria-pressed={activeTab === "feedback"}
            className={`min-h-11 rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
              activeTab === "feedback"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {t("admin.feedbackTab")} ({feedbackReports.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("unknown")}
            aria-pressed={activeTab === "unknown"}
            className={`min-h-11 rounded-2xl border px-4 py-2 text-xs font-semibold cursor-pointer ${
              activeTab === "unknown"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground"
            }`}
          >
            {t("admin.unknownTab")} ({unknownStats.length})
          </button>
        </CardContent>
      </Card>

      {/* Tab 1: Community Submissions Flywheel */}
      {activeTab === "submissions" && (
        <Card radius="default" soft>
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg">
                {t("admin.submissionsTab")}
              </CardTitle>
              <Badge variant="outline" className="font-mono">
                Đã xuất bản cộng đồng: {communityProducts.length} SP
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "pending", "approved", "rejected"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSubFilter(st)}
                    aria-pressed={subFilter === st}
                    className={`min-h-9 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                      subFilter === st
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    {st.toUpperCase()}
                  </button>
                ),
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredSubmissions.length > 0 ? (
              filteredSubmissions.map((sub) => {
                const parsed = parseAndResolveInciList(sub.rawInciText);
                const kbCoverage = Math.round(parsed.coverageRatio * 100);

                return (
                  <div
                    key={sub.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-start"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline">{sub.sourceType}</Badge>
                        <Badge variant="secondary" className="font-mono">
                          KB {kbCoverage}% • {parsed.items.length} chất
                        </Badge>
                        {sub.barcode && (
                          <Badge variant="outline" className="font-mono">
                            EAN {sub.barcode}
                          </Badge>
                        )}
                        <Badge
                          variant={
                            sub.status === "approved"
                              ? "secondary"
                              : sub.status === "rejected"
                                ? "destructive"
                                : "outline"
                          }
                        >
                          {sub.status}
                        </Badge>
                      </div>
                      <p className="font-display text-sm font-bold text-foreground">
                        {sub.brand} — {sub.productName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Nguồn: {sub.attribution} • {sub.category} ({sub.applicationType})
                      </p>
                      <p className="font-mono text-xs text-muted-foreground line-clamp-2">
                        {sub.rawInciText}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        disabled={sub.status === "approved"}
                        onClick={() =>
                          handleReviewSubmission(sub.id, "approved")
                        }
                      >
                        <CheckCircle2 className="size-4" aria-hidden="true" />
                        <span>{t("admin.publishCta")}</span>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={sub.status === "rejected"}
                        onClick={() =>
                          handleReviewSubmission(sub.id, "rejected")
                        }
                      >
                        <XCircle className="size-4" aria-hidden="true" />
                        <span>{t("admin.rejectCta")}</span>
                      </Button>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-muted-foreground">
                {t("admin.emptyQueue")} Hãy thử quét một sản phẩm mới ở trang Quét và giữ chọn ô đóng góp cộng đồng.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tab 2: Bulk CSV / JSON Catalog & EU CosIng Importer */}
      {activeTab === "import" && (
        <Card radius="default" soft>
          <CardHeader className="space-y-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileSpreadsheet
                className="size-5 text-primary"
                aria-hidden="true"
              />
              <span>{t("admin.bulkImportTab")}</span>
            </CardTitle>
            <CardDescription>
              Dán trực tiếp CSV/JSON danh mục sản phẩm (từ nhãn gốc/đối tác) hoặc file export EU CosIng để kiểm tra độ phủ INCI và nạp vào kho dữ liệu.
            </CardDescription>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setImportMode("catalog");
                  setImportNotice("");
                }}
                aria-pressed={importMode === "catalog"}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  importMode === "catalog"
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <Database className="mr-1.5 inline size-3.5" aria-hidden="true" />
                <span>Danh mục Sản phẩm (CSV / JSON)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setImportMode("cosing");
                  setImportNotice("");
                }}
                aria-pressed={importMode === "cosing"}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  importMode === "cosing"
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <FlaskConical
                  className="mr-1.5 inline size-3.5"
                  aria-hidden="true"
                />
                <span>Từ điển EU CosIng (CSV)</span>
              </button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setImportText(
                    importMode === "catalog"
                      ? SAMPLE_CATALOG_CSV
                      : SAMPLE_COSING_CSV,
                  );
                  setImportNotice("");
                }}
              >
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>Nạp mẫu thử CSV</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              rows={7}
              value={importText}
              onChange={(e) => {
                setImportText(e.target.value);
                setImportNotice("");
              }}
              placeholder={
                importMode === "catalog"
                  ? "name,brand,category,applicationType,barcode,rawInciText,dataSource"
                  : "COSING Ref No,INCI name,INN name,CAS No,Function,Restriction,Chem/IUPAC Name / Description"
              }
              className="font-mono text-xs"
            />

            {catalogPreview && (
              <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      Hợp lệ: {catalogPreview.products.length} sản phẩm
                    </Badge>
                    <Badge variant="outline" className="font-mono">
                      Độ phủ KB TB: {catalogPreview.averageKbCoverage}%
                    </Badge>
                    {catalogPreview.skippedDuplicates > 0 && (
                      <Badge variant="outline">
                        Trùng barcode: {catalogPreview.skippedDuplicates}
                      </Badge>
                    )}
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    disabled={catalogPreview.products.length === 0}
                    onClick={handlePublishBulkCatalog}
                  >
                    <Upload className="size-4" aria-hidden="true" />
                    <span>Xuất bản lên Khám phá</span>
                  </Button>
                </div>

                {catalogPreview.errors.length > 0 && (
                  <p className="text-xs font-medium text-destructive">
                    Lỗi dòng: {catalogPreview.errors.join(" | ")}
                  </p>
                )}

                {catalogPreview.products.length > 0 && (
                  <div className="space-y-1.5">
                    {catalogPreview.products.slice(0, 5).map((p) => (
                      <div
                        key={p.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/60 px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-foreground">
                          {p.brand} — {p.name}
                        </span>
                        <span className="font-mono text-muted-foreground">
                          EAN {p.barcode} • {p.ingredients.length} INCI
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {cosingPreview && (
              <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Chất mới hợp lệ: {cosingPreview.imported.length}
                  </Badge>
                  <Badge variant="outline">
                    Đã có trong KB (auto-skip): {cosingPreview.skippedExistingCount}
                  </Badge>
                  {cosingPreview.invalidRowCount > 0 && (
                    <Badge variant="destructive">
                      Dòng lỗi: {cosingPreview.invalidRowCount}
                    </Badge>
                  )}
                </div>

                {cosingPreview.imported.slice(0, 6).map((ing) => (
                  <div
                    key={ing.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/60 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-foreground">
                      {ing.inciName} — {ing.viName}
                    </span>
                    <span className="font-mono text-muted-foreground">
                      {ing.activeGroup} • {ing.sources[0]?.reference}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {importNotice && (
              <p
                role="status"
                className="text-xs font-semibold text-verdict-compatible-fg"
              >
                {importNotice}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tab 3: Feedback Queue */}
      {activeTab === "feedback" && (
        <Card radius="default" soft>
          <CardHeader className="space-y-3">
            <CardTitle className="text-lg">{t("admin.feedbackTab")}</CardTitle>
            <div className="flex flex-wrap gap-2">
              {(["all", "pending", "approved", "rejected"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    aria-pressed={statusFilter === st}
                    className={`min-h-9 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                      statusFilter === st
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    {st.toUpperCase()}
                  </button>
                ),
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredFeedback.length > 0 ? (
              filteredFeedback.map((report) => (
                <div
                  key={report.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{report.issueType}</Badge>
                      <Badge
                        variant={
                          report.status === "approved"
                            ? "secondary"
                            : report.status === "rejected"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {report.status}
                      </Badge>
                    </div>
                    <p className="font-display text-sm font-bold text-foreground">
                      {report.targetLabel}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {report.note}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        handleUpdateFeedbackStatus(report.id, "approved")
                      }
                    >
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      <span>{t("admin.approveCta")}</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        handleUpdateFeedbackStatus(report.id, "rejected")
                      }
                    >
                      <XCircle className="size-4" aria-hidden="true" />
                      <span>{t("admin.rejectCta")}</span>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                {t("admin.emptyQueue")}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tab 4: Unknown INCI Queue */}
      {activeTab === "unknown" && (
        <Card radius="default" soft>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FlaskConical
                className="size-5 text-primary"
                aria-hidden="true"
              />
              <span>{t("admin.unknownTab")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {unknownStats.length > 0 ? (
              <div className="space-y-2">
                {unknownStats.map((stat) => (
                  <div
                    key={stat.normalizedKey}
                    className="flex items-center justify-between rounded-2xl border border-border bg-card p-3 text-sm"
                  >
                    <div>
                      <p className="font-display font-semibold text-foreground">
                        {stat.rawName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Key: {stat.normalizedKey} • Gần nhất:{" "}
                        {stat.lastSeenAt.slice(0, 10)}
                      </p>
                    </div>
                    <Badge variant="secondary">{stat.count} lượt gặp</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Chưa có thành phần unknown nào được ghi nhận.
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
