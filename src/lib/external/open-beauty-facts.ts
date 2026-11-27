import { z } from "zod";
import { sanitizeRawInciInput } from "@/lib/ai/sanitizers";
import type { ApplicationType, ProductCategory } from "@/types/domain";

const OBF_API_BASE = "https://world.openbeautyfacts.org/api/v2/product";
const BARCODE_REGEX = /^\d{8,14}$/;

let obfIpv4Configured = false;
async function ensureObfIpv4DnsOrder(): Promise<void> {
  if (obfIpv4Configured) return;
  obfIpv4Configured = true;
  if (typeof process !== "undefined" && process.versions?.node) {
    try {
      const dns = await import("node:dns");
      dns.setDefaultResultOrder("ipv4first");
    } catch {
      // Ignore outside Node runtime
    }
  }
}

const ObfApiResponseSchema = z.object({
  status: z.number(),
  code: z.string().optional(),
  product: z
    .object({
      code: z.string().optional(),
      product_name: z.string().optional(),
      product_name_en: z.string().optional(),
      product_name_vi: z.string().optional(),
      brands: z.string().optional(),
      categories_tags: z.array(z.string()).optional(),
      ingredients_text: z.string().optional(),
      ingredients_text_en: z.string().optional(),
      ingredients_text_vi: z.string().optional(),
      image_front_url: z.string().optional(),
      url: z.string().optional(),
    })
    .optional(),
});

export type ObfLookupResult =
  | {
      found: true;
      hasIngredients: boolean;
      barcode: string;
      productName: string;
      brand: string;
      category: ProductCategory;
      applicationType: ApplicationType;
      rawInciText: string;
      imageUrl?: string;
      attribution: "Open Beauty Facts (ODbL)";
      sourceUrl?: string;
    }
  | {
      found: false;
      reason: "invalid_barcode" | "not_found" | "network_error";
    };

export function isValidEanBarcode(input: string): boolean {
  return BARCODE_REGEX.test(input.trim());
}

function inferFromCategories(tags: string[] = []): {
  category: ProductCategory;
  applicationType: ApplicationType;
} {
  const joined = tags.join(" ").toLowerCase();

  if (
    joined.includes("cleanser") ||
    joined.includes("facial-wash") ||
    joined.includes("face-wash") ||
    joined.includes("micellar") ||
    joined.includes("makeup-remover") ||
    joined.includes("shower") ||
    joined.includes("soap")
  ) {
    return { category: "cleanser", applicationType: "rinse_off" };
  }
  if (joined.includes("shampoo") || joined.includes("wash-off")) {
    return { category: "cleanser", applicationType: "rinse_off" };
  }
  if (joined.includes("sunscreen") || joined.includes("sun-protection") || joined.includes("spf")) {
    return { category: "sunscreen", applicationType: "leave_on" };
  }
  if (joined.includes("toner") || joined.includes("lotion-tonique") || joined.includes("mist")) {
    return { category: "toner", applicationType: "leave_on" };
  }
  if (joined.includes("serum") || joined.includes("ampoule") || joined.includes("essence")) {
    return { category: "serum", applicationType: "leave_on" };
  }
  if (
    joined.includes("acne") ||
    joined.includes("retinol") ||
    joined.includes("exfoli") ||
    joined.includes("treatment")
  ) {
    return { category: "treatment", applicationType: "leave_on" };
  }
  return { category: "moisturizer", applicationType: "leave_on" };
}

function cleanTextField(raw?: string): string {
  if (!raw) return "";
  return sanitizeRawInciInput(raw).sanitizedText.trim();
}

export async function lookupOpenBeautyFactsByBarcode(
  rawBarcode: string,
  options?: {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
  },
): Promise<ObfLookupResult> {
  const barcode = rawBarcode.trim();
  if (!isValidEanBarcode(barcode)) {
    return { found: false, reason: "invalid_barcode" };
  }

  await ensureObfIpv4DnsOrder();
  const fetchFn = options?.fetchImpl ?? fetch;
  const timeoutMs = options?.timeoutMs ?? 5000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const url = `${OBF_API_BASE}/${encodeURIComponent(barcode)}.json?fields=code,product_name,product_name_en,product_name_vi,brands,categories_tags,ingredients_text,ingredients_text_en,ingredients_text_vi,image_front_url,url`;

  try {
    const response = await fetchFn(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": "SafeLytic/2.1 (+https://github.com/Namnoname101/SafeLytic)",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        found: false,
        reason: response.status === 404 ? "not_found" : "network_error",
      };
    }

    const json = await response.json();
    const parsed = ObfApiResponseSchema.safeParse(json);
    if (!parsed.success || parsed.data.status !== 1 || !parsed.data.product) {
      return { found: false, reason: "not_found" };
    }

    const prod = parsed.data.product;
    const rawName =
      cleanTextField(prod.product_name_vi) ||
      cleanTextField(prod.product_name) ||
      cleanTextField(prod.product_name_en) ||
      `Sản phẩm #${barcode}`;

    const brand =
      cleanTextField(prod.brands?.split(",")[0]) || "Open Beauty Facts";

    const rawInci =
      cleanTextField(prod.ingredients_text_en) ||
      cleanTextField(prod.ingredients_text) ||
      cleanTextField(prod.ingredients_text_vi);

    const { category, applicationType } = inferFromCategories(
      prod.categories_tags,
    );

    const safeUrl =
      prod.url && prod.url.startsWith("https://world.openbeautyfacts.org/")
        ? prod.url
        : `https://world.openbeautyfacts.org/product/${barcode}`;

    const safeImageUrl =
      prod.image_front_url &&
      (prod.image_front_url.startsWith("https://images.openbeautyfacts.org/") ||
        prod.image_front_url.startsWith("https://world.openbeautyfacts.org/"))
        ? prod.image_front_url
        : undefined;

    return {
      found: true,
      hasIngredients: rawInci.length >= 3,
      barcode,
      productName:
        brand && !rawName.toLowerCase().includes(brand.toLowerCase())
          ? `${brand} — ${rawName}`
          : rawName,
      brand,
      category,
      applicationType,
      rawInciText: rawInci,
      imageUrl: safeImageUrl,
      attribution: "Open Beauty Facts (ODbL)",
      sourceUrl: safeUrl,
    };
  } catch {
    return { found: false, reason: "network_error" };
  } finally {
    clearTimeout(timer);
  }
}

export interface ObfSearchProductHit {
  barcode: string;
  productName: string;
  brand: string;
  category: ProductCategory;
  applicationType: ApplicationType;
  rawInciText: string;
  hasIngredients: boolean;
  imageUrl?: string;
  attribution: "Open Beauty Facts (ODbL)";
  sourceUrl: string;
}

const ObfSearchResponseSchema = z.object({
  products: z
    .array(
      z.object({
        code: z.string().optional(),
        product_name: z.string().optional(),
        product_name_en: z.string().optional(),
        product_name_vi: z.string().optional(),
        brands: z.string().optional(),
        categories_tags: z.array(z.string()).optional(),
        ingredients_text: z.string().optional(),
        ingredients_text_en: z.string().optional(),
        ingredients_text_vi: z.string().optional(),
        image_front_url: z.string().optional(),
        url: z.string().optional(),
      }),
    )
    .optional(),
});

export async function searchOpenBeautyFactsByName(
  rawQuery: string,
  options?: {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
    limit?: number;
  },
): Promise<ObfSearchProductHit[]> {
  const query = rawQuery.trim();
  if (query.length < 3) return [];

  await ensureObfIpv4DnsOrder();
  const fetchFn = options?.fetchImpl ?? fetch;
  const timeoutMs = options?.timeoutMs ?? 6000;
  const pageSize = Math.min(Math.max(options?.limit ?? 6, 1), 12);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const url = `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=${pageSize}&fields=code,product_name,product_name_en,product_name_vi,brands,categories_tags,ingredients_text,ingredients_text_en,ingredients_text_vi,image_front_url,url`;

  try {
    const response = await fetchFn(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": "SafeLytic/2.1 (+https://github.com/Namnoname101/SafeLytic)",
      },
      signal: controller.signal,
    });

    if (!response.ok) return [];
    const json = await response.json();
    const parsed = ObfSearchResponseSchema.safeParse(json);
    if (!parsed.success || !parsed.data.products) return [];

    const hits: ObfSearchProductHit[] = [];
    for (const prod of parsed.data.products) {
      const barcode = (prod.code ?? "").trim();
      if (!barcode) continue;

      const rawName =
        cleanTextField(prod.product_name_vi) ||
        cleanTextField(prod.product_name_en) ||
        cleanTextField(prod.product_name);
      if (!rawName) continue;

      const brand =
        cleanTextField(prod.brands?.split(",")[0]) || "Open Beauty Facts";
      const rawInci =
        cleanTextField(prod.ingredients_text_en) ||
        cleanTextField(prod.ingredients_text) ||
        cleanTextField(prod.ingredients_text_vi);
      const { category, applicationType } = inferFromCategories(
        prod.categories_tags,
      );

      const safeImageUrl =
        prod.image_front_url &&
        (prod.image_front_url.startsWith("https://images.openbeautyfacts.org/") ||
          prod.image_front_url.startsWith("https://world.openbeautyfacts.org/"))
          ? prod.image_front_url
          : undefined;

      const safeUrl =
        prod.url && prod.url.startsWith("https://world.openbeautyfacts.org/")
          ? prod.url
          : `https://world.openbeautyfacts.org/product/${barcode}`;

      hits.push({
        barcode,
        productName:
          brand && !rawName.toLowerCase().includes(brand.toLowerCase())
            ? `${brand} — ${rawName}`
            : rawName,
        brand,
        category,
        applicationType,
        rawInciText: rawInci,
        hasIngredients: rawInci.length >= 6,
        imageUrl: safeImageUrl,
        attribution: "Open Beauty Facts (ODbL)",
        sourceUrl: safeUrl,
      });
    }

    return hits.sort((a, b) => Number(b.hasIngredients) - Number(a.hasIngredients));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}
