#!/usr/bin/env tsx
/**
 * SafeLytic Batch Data Importer CLI
 *
 * Usage:
 *   npx tsx scripts/import-data.ts cosing <path-to-cosing.csv> [out.json]
 *   npx tsx scripts/import-data.ts catalog <path-to-products.csv|json> [out.json]
 */

import fs from "node:fs";
import path from "node:path";
import {
  parseBulkCatalogInput,
  parseCosIngCsv,
} from "@/lib/data/cosing-importer";
import { PRODUCTS_CATALOG } from "@/lib/data/products";

function main(): void {
  const [mode, inputPath, outputPath] = process.argv.slice(2);

  if (!mode || !inputPath || !["cosing", "catalog"].includes(mode)) {
    console.error(
      "Usage: npx tsx scripts/import-data.ts <cosing|catalog> <input-file> [output-json]",
    );
    process.exit(1);
  }

  const resolvedInput = path.resolve(inputPath);
  if (!fs.existsSync(resolvedInput)) {
    console.error(`Input file not found: ${resolvedInput}`);
    process.exit(1);
  }

  const rawText = fs.readFileSync(resolvedInput, "utf8");

  if (mode === "cosing") {
    const result = parseCosIngCsv(rawText);
    console.log(
      `[CosIng Importer] Parsed ${result.imported.length} new INCI ingredients ` +
        `(skipped existing: ${result.skippedExistingCount}, invalid rows: ${result.invalidRowCount}).`,
    );

    if (outputPath) {
      const resolvedOut = path.resolve(outputPath);
      fs.writeFileSync(
        resolvedOut,
        JSON.stringify(result.imported, null, 2),
        "utf8",
      );
      console.log(`Saved to ${resolvedOut}`);
    }
    return;
  }

  const existingBarcodes = new Set(PRODUCTS_CATALOG.map((p) => p.barcode));
  const report = parseBulkCatalogInput(rawText, existingBarcodes);

  console.log(
    `[Catalog Importer] Validated ${report.products.length} new products | ` +
      `Avg KB coverage: ${report.averageKbCoverage}% | ` +
      `Duplicates skipped: ${report.skippedDuplicates} | Errors: ${report.errors.length}`,
  );

  if (report.errors.length > 0) {
    console.warn("Errors:", report.errors.slice(0, 10));
  }
  if (report.lowCoverageWarnings.length > 0) {
    console.warn(
      "Low coverage warnings (<70%):",
      report.lowCoverageWarnings.slice(0, 10),
    );
  }

  if (outputPath) {
    const resolvedOut = path.resolve(outputPath);
    fs.writeFileSync(
      resolvedOut,
      JSON.stringify(report.products, null, 2),
      "utf8",
    );
    console.log(`Saved validated products to ${resolvedOut}`);
  }
}

main();
