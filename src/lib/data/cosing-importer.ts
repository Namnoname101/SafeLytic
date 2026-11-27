import { INGREDIENTS_KB } from "@/lib/data/ingredients";
import {
  computeFormulaHash,
  parseAndResolveInciList,
} from "@/lib/rules/inci-normalizer";
import { normalizeInciKey } from "@/lib/rules/inci-normalizer";
import type {
  ActiveGroup,
  ApplicationType,
  Ingredient,
  IrritationLevel,
  Product,
  ProductCategory,
} from "@/types/domain";

/**
 * RFC-4180 compliant CSV parser handling quoted commas, escaped quotes (""),
 * and Windows/Unix line breaks cleanly with zero third-party dependencies.
 */
export function parseCsvTable(csvText: string): Array<Record<string, string>> {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;

  const clean = csvText.replace(/^\uFEFF/, "").trim();
  if (!clean) return [];

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      currentRow.push(currentField.trim());
      currentField = "";
    } else if (ch === "\r" && next === "\n") {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
      currentRow = [];
      currentField = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
      currentRow = [];
      currentField = "";
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    rows.push(currentRow);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  const records: Array<Record<string, string>> = [];

  for (let r = 1; r < rows.length; r++) {
    const values = rows[r];
    if (values.length === 1 && values[0] === "") continue;
    const rowObj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      rowObj[headers[c]] = (values[c] ?? "").trim();
    }
    records.push(rowObj);
  }

  return records;
}

function mapCosIngFunctionToGroup(fnText: string): {
  activeGroup: ActiveGroup;
  irritationLevel: IrritationLevel;
  category: string;
} {
  const upper = fnText.toUpperCase();

  if (upper.includes("PERFUMING") || upper.includes("FRAGRANCE")) {
    return {
      activeGroup: "fragrance",
      irritationLevel: "moderate",
      category: "Fragrance / CosIng Perfuming",
    };
  }
  if (upper.includes("UV FILTER") || upper.includes("UV ABSORBER")) {
    return {
      activeGroup: "uv_filter",
      irritationLevel: "low",
      category: "UV Filter (CosIng)",
    };
  }
  if (upper.includes("PRESERVATIVE")) {
    return {
      activeGroup: "preservative",
      irritationLevel: "moderate",
      category: "Preservative (CosIng)",
    };
  }
  if (
    upper.includes("SURFACTANT") ||
    upper.includes("CLEANSING") ||
    upper.includes("EMULSIFYING")
  ) {
    return {
      activeGroup: "surfactant",
      irritationLevel: "low",
      category: "Surfactant / Emulsifier",
    };
  }
  if (upper.includes("HUMECTANT") || upper.includes("MOISTURISING")) {
    return {
      activeGroup: "humectant",
      irritationLevel: "low",
      category: "Humectant",
    };
  }
  if (upper.includes("EMOLLIENT")) {
    return {
      activeGroup: "emollient",
      irritationLevel: "low",
      category: "Emollient",
    };
  }
  if (upper.includes("SOOTHING")) {
    return {
      activeGroup: "soothing",
      irritationLevel: "low",
      category: "Soothing",
    };
  }
  if (upper.includes("KERATOLYTIC") || upper.includes("EXFOLIATING")) {
    return {
      activeGroup: "aha",
      irritationLevel: "moderate",
      category: "Exfoliant (CosIng)",
    };
  }
  return {
    activeGroup: "other",
    irritationLevel: "low",
    category: fnText.trim() || "Cosmetic Ingredient (CosIng)",
  };
}

export interface CosIngImportResult {
  imported: Ingredient[];
  skippedExistingCount: number;
  invalidRowCount: number;
}

/**
 * Parses an EU Commission CosIng CSV dump (supporting both standard EC header names
 * like `INCI name`, `COSING Ref No`, `Function`, `Restriction`, `CAS No` and simple
 * lowercase aliases) while deduplicating against the built-in SafeLytic KB.
 */
export function parseCosIngCsv(csvText: string): CosIngImportResult {
  const rawRows = parseCsvTable(csvText);
  const existingKeys = new Set<string>(
    INGREDIENTS_KB.map((ing) => normalizeInciKey(ing.inciName)),
  );
  const seenNew = new Set<string>();

  const imported: Ingredient[] = [];
  let skippedExistingCount = 0;
  let invalidRowCount = 0;

  for (const row of rawRows) {
    const inciName =
      row["INCI name"] ||
      row["INCI Name"] ||
      row["inciName"] ||
      row["inci_name"] ||
      "";
    if (!inciName) {
      invalidRowCount++;
      continue;
    }

    const normKey = normalizeInciKey(inciName);
    if (!normKey) {
      invalidRowCount++;
      continue;
    }

    if (existingKeys.has(normKey) || seenNew.has(normKey)) {
      skippedExistingCount++;
      continue;
    }
    seenNew.add(normKey);

    const cosingRef =
      row["COSING Ref No"] || row["Ref No"] || row["refNo"] || "EC-CosIng";
    const fnText = row["Function"] || row["functions"] || "";
    const restriction = row["Restriction"] || row["Restrictions"] || "";
    const casNo = row["CAS No"] || row["CAS"] || "";
    const description =
      row["Chem/IUPAC Name / Description"] || row["Description"] || "";

    const { activeGroup, irritationLevel, category } =
      mapCosIngFunctionToGroup(fnText);

    const slug = normKey.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const viName =
      row["viName"] ||
      `${inciName} (${category.split("(")[0].trim()})`;

    imported.push({
      id: `ing-cosing-${slug}`,
      slug,
      inciName,
      viName,
      aliases: row["INN name"] ? [row["INN name"]] : [],
      category,
      activeGroup,
      benefits: [
        fnText
          ? `Chức năng theo EU CosIng: ${fnText}`
          : "Thành phần mỹ phẩm chuẩn hóa theo danh mục EU CosIng.",
      ],
      potentialRisks: restriction
        ? [`Giới hạn quy định CosIng: ${restriction}`]
        : ["Theo dõi tương thích cá nhân theo nồng độ công thức."],
      irritationLevel: restriction ? "moderate" : irritationLevel,
      comedogenicRating: 0,
      evidenceSummary:
        description ||
        `Dữ liệu chuẩn hóa từ EU CosIng${casNo ? ` (CAS ${casNo})` : ""}.`,
      sources: [
        {
          source: "CosIng",
          reference: `COSING #${cosingRef}${casNo ? ` • CAS ${casNo}` : ""}`,
          summary: fnText || "EU Commission CosIng Open Inventory",
        },
      ],
    });
  }

  return {
    imported,
    skippedExistingCount,
    invalidRowCount,
  };
}

export interface BulkCatalogImportItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  applicationType: ApplicationType;
  barcode: string;
  rawInciText: string;
  dataSource: string;
  imageUrl?: string;
  formulaVersion: string;
  formulaUpdatedAt: string;
}

export interface BulkCatalogImportReport {
  products: Product[];
  averageKbCoverage: number;
  lowCoverageWarnings: Array<{ barcode: string; name: string; coverage: number }>;
  skippedDuplicates: number;
  errors: string[];
}

const VALID_CATEGORIES = new Set<ProductCategory>([
  "cleanser",
  "toner",
  "serum",
  "treatment",
  "moisturizer",
  "sunscreen",
]);

/**
 * Validates and compiles a batch of VN curated skincare products (from CSV or JSON)
 * into runtime `Product` objects with resolved INCI coverage & deterministic hashes.
 */
export function parseBulkCatalogInput(
  rawText: string,
  existingBarcodes: Set<string> = new Set(),
): BulkCatalogImportReport {
  const trimmed = rawText.trim();
  const errors: string[] = [];
  const lowCoverageWarnings: Array<{
    barcode: string;
    name: string;
    coverage: number;
  }> = [];
  const products: Product[] = [];
  let skippedDuplicates = 0;

  let candidateRows: Array<Record<string, string>> = [];
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsedJson = JSON.parse(trimmed);
      const arr = Array.isArray(parsedJson) ? parsedJson : [parsedJson];
      candidateRows = arr.map((item) => {
        const rec: Record<string, string> = {};
        if (item && typeof item === "object") {
          for (const [k, v] of Object.entries(item as Record<string, unknown>)) {
            rec[k] = typeof v === "string" ? v : String(v ?? "");
          }
        }
        return rec;
      });
    } catch (err) {
      return {
        products: [],
        averageKbCoverage: 0,
        lowCoverageWarnings: [],
        skippedDuplicates: 0,
        errors: [
          `JSON không hợp lệ: ${err instanceof Error ? err.message : "Parse error"}`,
        ],
      };
    }
  } else {
    candidateRows = parseCsvTable(trimmed);
  }

  if (candidateRows.length === 0) {
    return {
      products: [],
      averageKbCoverage: 0,
      lowCoverageWarnings: [],
      skippedDuplicates: 0,
      errors: ["Không tìm thấy dòng dữ liệu hợp lệ (cần header + ít nhất 1 dòng)."],
    };
  }

  const seenBarcodes = new Set(existingBarcodes);
  let totalCoverage = 0;
  const today = new Date().toISOString().slice(0, 10);

  candidateRows.forEach((row, index) => {
    const lineNum = index + 2;
    const name = (row.name || row.productName || "").trim();
    const brand = (row.brand || "").trim();
    const rawCategory = (row.category || "serum").trim().toLowerCase() as ProductCategory;
    const rawAppType = (row.applicationType || row.application_type || "leave_on")
      .trim()
      .toLowerCase();
    const barcode = (row.barcode || "").trim();
    const rawInciText = (row.rawInciText || row.raw_inci_text || row.inci || "").trim();
    const dataSource =
      (row.dataSource || row.data_source || "Curated VN Batch Import").trim();
    const imageUrl = (row.imageUrl || row.image_url || "").trim() || undefined;

    if (!name || !brand || !rawInciText) {
      errors.push(`Dòng ${lineNum}: Thiếu name, brand hoặc rawInciText.`);
      return;
    }
    if (!VALID_CATEGORIES.has(rawCategory)) {
      errors.push(
        `Dòng ${lineNum} (${name}): category '${rawCategory}' không hợp lệ.`,
      );
      return;
    }

    if (barcode && seenBarcodes.has(barcode)) {
      skippedDuplicates++;
      return;
    }
    if (barcode) {
      seenBarcodes.add(barcode);
    }

    const applicationType: ApplicationType =
      rawAppType === "rinse_off" ? "rinse_off" : "leave_on";

    const slug = `${brand}-${name}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const parsed = parseAndResolveInciList(rawInciText);
    totalCoverage += parsed.coverageRatio;

    if (parsed.coverageRatio < 0.7) {
      lowCoverageWarnings.push({
        barcode: barcode || slug,
        name: `${brand} — ${name}`,
        coverage: Math.round(parsed.coverageRatio * 100),
      });
    }

    products.push({
      id: `prod-import-${barcode || slug}`,
      slug,
      name,
      brand,
      category: rawCategory,
      applicationType,
      barcode: barcode || `LOCAL-${slug.slice(0, 12).toUpperCase()}`,
      formulaVersion: row.formulaVersion || "2026.1",
      formulaHash: computeFormulaHash(rawInciText),
      formulaUpdatedAt: row.formulaUpdatedAt || today,
      dataSource,
      imageUrl,
      rawInciText,
      ingredients: parsed.items,
    });
  });

  const averageKbCoverage =
    products.length > 0
      ? Math.round((totalCoverage / products.length) * 100)
      : 0;

  return {
    products,
    averageKbCoverage,
    lowCoverageWarnings,
    skippedDuplicates,
    errors,
  };
}
