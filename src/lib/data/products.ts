import { RAW_OBF_PRODUCT_TUPLES } from "@/lib/data/obf-real-products";
import {
  computeFormulaHash,
  parseAndResolveInciList,
} from "@/lib/rules/inci-normalizer";
import type {
  ApplicationType,
  Product,
  ProductCategory,
} from "@/types/domain";

interface RawSeedProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  applicationType: ApplicationType;
  barcode: string;
  formulaVersion: string;
  formulaUpdatedAt: string;
  dataSource: string;
  rawInciText: string;
}

const RAW_SEED_PRODUCTS: RawSeedProduct[] = [
  // 1-4: CLEANSERS
  {
    id: "prod-simple-refreshing-wash",
    slug: "simple-kind-to-skin-refreshing-facial-wash",
    name: "Kind to Skin Refreshing Facial Wash",
    brand: "Simple",
    category: "cleanser",
    applicationType: "rinse_off",
    barcode: "8710908688898",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-06-15",
    dataSource: "Unilever EU/VN Packaging INCI Reference (Verify lot packaging)",
    rawInciText:
      "Aqua, Cocamidopropyl Betaine, Propylene Glycol, Panthenol, Tocopheryl Acetate, Sodium Hydroxide, Disodium EDTA, Sodium Benzoate, Citric Acid",
  },
  {
    id: "prod-cerave-foaming-cleanser",
    slug: "cerave-foaming-facial-cleanser",
    name: "Foaming Facial Cleanser (Da dầu & Hỗn hợp)",
    brand: "CeraVe",
    category: "cleanser",
    applicationType: "rinse_off",
    barcode: "3337875597197",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-07-01",
    dataSource: "CeraVe L'Oréal VN Official Label Reference",
    rawInciText:
      "Aqua, Cocamidopropyl Betaine, Glycerin, Sodium Lauroyl Sarcosinate, Niacinamide, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Sodium Hyaluronate, Carbomer, Xanthan Gum, Disodium EDTA, Phenoxyethanol, Ethylhexylglycerin, Citric Acid",
  },
  {
    id: "prod-lrp-effaclar-purifying-gel",
    slug: "la-roche-posay-effaclar-purifying-foaming-gel",
    name: "Effaclar Purifying Foaming Gel",
    brand: "La Roche-Posay",
    category: "cleanser",
    applicationType: "rinse_off",
    barcode: "3337872411991",
    formulaVersion: "2026.2",
    formulaUpdatedAt: "2026-08-10",
    dataSource: "La Roche-Posay Dermatological Laboratory Label Reference",
    rawInciText:
      "Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Zinc PCA, Glycerin, Citric Acid, Sodium Hydroxide, Sodium Benzoate, Parfum",
  },
  {
    id: "prod-bioderma-sensibio-h2o",
    slug: "bioderma-sensibio-h2o-micellar-water",
    name: "Sensibio H2O Micellar Water",
    brand: "Bioderma",
    category: "cleanser",
    applicationType: "rinse_off",
    barcode: "3401395376706",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-05-20",
    dataSource: "NAOS Bioderma Official Packaging INCI Reference",
    rawInciText:
      "Aqua, PEG-6 Caprylic/Capric Glycerides, Propylene Glycol, Disodium EDTA, Betaine, Allantoin",
  },

  // 5-8: TONERS
  {
    id: "prod-klairs-unscented-toner",
    slug: "dear-klairs-supple-preparation-unscented-toner",
    name: "Supple Preparation Unscented Toner",
    brand: "Dear, Klairs",
    category: "toner",
    applicationType: "leave_on",
    barcode: "8809572890352",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-06-01",
    dataSource: "Wishtrend / Dear, Klairs Official Formula Reference",
    rawInciText:
      "Aqua, Butylene Glycol, Glycerin, Betaine, Centella Asiatica Extract, Sodium Hyaluronate, Panthenol, Beta-Glucan, Dipotassium Glycyrrhizate, Carbomer, Tocopherol, Allantoin, Pentylene Glycol",
  },
  {
    id: "prod-cocoon-winter-melon-toner",
    slug: "cocoon-nuoc-bi-dao-can-bang-da",
    name: "Nước Bí Đao Cân Bằng Da (Winter Melon Toner)",
    brand: "Cocoon Vietnam",
    category: "toner",
    applicationType: "leave_on",
    barcode: "8936142890127",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-08-01",
    dataSource: "Cocoon Original Vietnam Official Label Reference",
    rawInciText:
      "Aqua, Benincasa Cerifera Fruit Extract, Centella Asiatica Extract, Niacinamide, Betaine, Glycerin, Panthenol, Melaleuca Alternifolia Leaf Oil, Allantoin, Dipotassium Glycyrrhizate, Ethylhexylglycerin, Phenoxyethanol, Lactic Acid",
  },
  {
    id: "prod-roundlab-dokdo-toner",
    slug: "round-lab-1025-dokdo-toner",
    name: "1025 Dokdo Toner",
    brand: "Round Lab",
    category: "toner",
    applicationType: "leave_on",
    barcode: "8809525930175",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-05-12",
    dataSource: "Round Lab Korea Official Packaging INCI Reference",
    rawInciText:
      "Aqua, Butylene Glycol, Glycerin, Pentylene Glycol, Propanediol, Panthenol, Allantoin, Betaine, Xanthan Gum, Disodium EDTA",
  },
  {
    id: "prod-somebymi-aha-bha-pha-toner",
    slug: "some-by-mi-aha-bha-pha-30-days-miracle-toner",
    name: "AHA-BHA-PHA 30 Days Miracle Toner",
    brand: "Some By Mi",
    category: "toner",
    applicationType: "leave_on",
    barcode: "8809647390008",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-04-28",
    dataSource: "Some By Mi Official Packaging Reference",
    rawInciText:
      "Aqua, Butylene Glycol, Dipropylene Glycol, Glycerin, Niacinamide, Melaleuca Alternifolia Leaf Oil, Sodium Hyaluronate, Salicylic Acid, Citric Acid, Gluconolactone, Adenosine, Allantoin, Dipotassium Glycyrrhizate, Sodium Benzoate, Limonene",
  },

  // 9-12: SERUMS
  {
    id: "prod-the-ordinary-niacinamide-10",
    slug: "the-ordinary-niacinamide-10-zinc-1",
    name: "Niacinamide 10% + Zinc 1% High-Strength Serum",
    brand: "The Ordinary",
    category: "serum",
    applicationType: "leave_on",
    barcode: "769915190304",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-07-18",
    dataSource: "DECIEM The Ordinary Official INCI Reference",
    rawInciText:
      "Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin",
  },
  {
    id: "prod-skin1004-centella-ampoule",
    slug: "skin1004-madagascar-centella-ampoule",
    name: "Madagascar Centella Ampoule",
    brand: "SKIN1004",
    category: "serum",
    applicationType: "leave_on",
    barcode: "8809576261127",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-08-05",
    dataSource: "SKIN1004 Official Label Reference",
    rawInciText:
      "Aqua, Glycerin, Butylene Glycol, Centella Asiatica Extract, Cellulose Gum, Ethylhexylglycerin",
  },
  {
    id: "prod-torriden-dive-in-serum",
    slug: "torriden-dive-in-low-molecular-hyaluronic-acid-serum",
    name: "DIVE-IN Low Molecular Hyaluronic Acid Serum",
    brand: "Torriden",
    category: "serum",
    applicationType: "leave_on",
    barcode: "8809784600046",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-07-22",
    dataSource: "Torriden Korea Official Packaging INCI Reference",
    rawInciText:
      "Aqua, Butylene Glycol, Glycerin, Dipropylene Glycol, Propanediol, Sodium Hyaluronate, Panthenol, Allantoin, Dipotassium Glycyrrhizate, Trehalose, Betaine, Madecassoside, Ceramide NP, Cholesterol, Pentylene Glycol, Xanthan Gum",
  },
  {
    id: "prod-melano-cc-vitamin-c-essence",
    slug: "rohto-melano-cc-intensive-anti-spot-essence",
    name: "Melano CC Intensive Anti-Spot Essence",
    brand: "Rohto Mentholatum",
    category: "serum",
    applicationType: "leave_on",
    barcode: "4987241169658",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-06-11",
    dataSource: "Rohto Mentholatum VN/JP Reference Formula",
    rawInciText:
      "Propanediol, Butylene Glycol, Ascorbic Acid, 3-O-Ethyl Ascorbic Acid, Tocopheryl Acetate, Dipotassium Glycyrrhizate, Aqua, Parfum, Limonene",
  },

  // 13-16: TREATMENTS
  {
    id: "prod-paulas-choice-2-bha",
    slug: "paulas-choice-skin-perfecting-2-bha-liquid-exfoliant",
    name: "Skin Perfecting 2% BHA Liquid Exfoliant",
    brand: "Paula's Choice",
    category: "treatment",
    applicationType: "leave_on",
    barcode: "655439020107",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-07-09",
    dataSource: "Paula's Choice Official Packaging INCI Reference",
    rawInciText:
      "Aqua, Methylpropanediol, Butylene Glycol, Salicylic Acid, Sodium Hydroxide, Tetrasodium EDTA",
  },
  {
    id: "prod-obagi-retinol-05",
    slug: "obagi-clinical-retinol-0-5-retexturizing-cream",
    name: "Retinol 0.5 Retexturizing Cream",
    brand: "Obagi Medical",
    category: "treatment",
    applicationType: "leave_on",
    barcode: "362032070056",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-05-30",
    dataSource: "Obagi Medical Reference Packaging",
    rawInciText:
      "Aqua, Caprylic/Capric Triglyceride, Glycerin, Butyrospermum Parkii Butter, Dimethicone, Cetearyl Alcohol, Retinol, Ascorbic Acid, Tocopheryl Acetate, Bisabolol, Allantoin, Sodium Hyaluronate, Carbomer, Disodium EDTA, Phenoxyethanol, Ethylhexylglycerin",
  },
  {
    id: "prod-cocoon-turmeric-serum-c22",
    slug: "cocoon-tinh-chat-nghe-hung-yen-c22",
    name: "Tinh Chất Nghệ Hưng Yên C22 (22% Vitamin C EAA)",
    brand: "Cocoon Vietnam",
    category: "treatment",
    applicationType: "leave_on",
    barcode: "8936142890455",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-08-18",
    dataSource: "Cocoon Original Vietnam Official Label Reference",
    rawInciText:
      "Aqua, 3-O-Ethyl Ascorbic Acid, Propanediol, Curcuma Longa Root Extract, Glycerin, Ferulic Acid, Niacinamide, Betaine, Allantoin, Panthenol, Tocopherol, Pentylene Glycol, Ethylhexylglycerin, Phenoxyethanol",
  },
  {
    id: "prod-galderma-benzac-ac-5",
    slug: "galderma-benzac-ac-5-benzoyl-peroxide-gel",
    name: "Benzac AC 5% Spot Treatment Gel",
    brand: "Galderma",
    category: "treatment",
    applicationType: "leave_on",
    barcode: "3499320004329",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-04-15",
    dataSource: "FDA / Galderma OTC Acne Monograph Reference",
    rawInciText:
      "Active Ingredients: Benzoyl Peroxide 5%. Inactive Ingredients: Aqua, Glycerin, Propylene Glycol, Carbomer, Disodium EDTA, Sodium Hydroxide",
  },

  // 17-19: MOISTURIZERS
  {
    id: "prod-lrp-cicaplast-baume-b5-plus",
    slug: "la-roche-posay-cicaplast-baume-b5-plus",
    name: "Cicaplast Baume B5+ Ultra-Repairing Soothing Balm",
    brand: "La Roche-Posay",
    category: "moisturizer",
    applicationType: "leave_on",
    barcode: "3337875816809",
    formulaVersion: "2026.2",
    formulaUpdatedAt: "2026-08-20",
    dataSource: "La Roche-Posay Official Packaging INCI Reference",
    rawInciText:
      "Aqua, Dimethicone, Glycerin, Butyrospermum Parkii Butter, Panthenol, Propanediol, Butylene Glycol, Centella Asiatica Extract, Madecassoside, Zinc PCA, Tocopherol, Citric Acid, Phenoxyethanol",
  },
  {
    id: "prod-neutrogena-hydro-boost-water-gel",
    slug: "neutrogena-hydro-boost-hyaluronic-acid-water-gel",
    name: "Hydro Boost Hyaluronic Acid Water Gel",
    brand: "Neutrogena",
    category: "moisturizer",
    applicationType: "leave_on",
    barcode: "4005800253119",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-06-25",
    dataSource: "Kenvue / Neutrogena VN Packaging Reference",
    rawInciText:
      "Aqua, Dimethicone, Glycerin, Trehalose, Sodium Hyaluronate, Cetearyl Alcohol, Carbomer, Sodium Hydroxide, Phenoxyethanol, Ethylhexylglycerin, Parfum",
  },
  {
    id: "prod-aestura-atobarrier-365-cream",
    slug: "aestura-atobarrier-365-cream",
    name: "Atobarrier 365 Cream",
    brand: "AESTURA",
    category: "moisturizer",
    applicationType: "leave_on",
    barcode: "8809643061032",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-07-14",
    dataSource: "Amorepacific AESTURA Official Packaging Reference",
    rawInciText:
      "Aqua, Glycerin, Butylene Glycol, Squalane, Caprylic/Capric Triglyceride, Ceramide NP, Cholesterol, Allantoin, Tocopherol, Carbomer, Xanthan Gum, Disodium EDTA, Ethylhexylglycerin",
  },

  // 20-22: SUNSCREENS
  {
    id: "prod-anessa-perfect-uv-milk",
    slug: "anessa-perfect-uv-skincare-milk-spf50",
    name: "Perfect UV Skincare Milk N SPF50+ PA++++",
    brand: "Anessa (Shiseido)",
    category: "sunscreen",
    applicationType: "leave_on",
    barcode: "4909978120757",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-08-02",
    dataSource: "Shiseido Anessa VN Official Packaging INCI Reference",
    rawInciText:
      "Aqua, Dimethicone, Zinc Oxide, Alcohol Denat., Ethylhexyl Methoxycinnamate, Octocrylene, Titanium Dioxide, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Glycerin, Sodium Hyaluronate, Dipotassium Glycyrrhizate, Tocopherol, Parfum",
  },
  {
    id: "prod-lrp-anthelios-uvmune-400-fluid",
    slug: "la-roche-posay-anthelios-uvmune-400-invisible-fluid",
    name: "Anthelios UVMune 400 Invisible Fluid SPF50+ (Fragrance-Free)",
    brand: "La Roche-Posay",
    category: "sunscreen",
    applicationType: "leave_on",
    barcode: "3337875797597",
    formulaVersion: "2026.2",
    formulaUpdatedAt: "2026-08-22",
    dataSource: "La Roche-Posay Official Packaging INCI Reference",
    rawInciText:
      "Aqua, Alcohol Denat., Ethylhexyl Triazone, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Butyl Methoxydibenzoylmethane, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Glycerin, Propanediol, Tocopherol, Caprylic/Capric Triglyceride",
  },
  {
    id: "prod-skin1004-hyalu-cica-water-fit-sun-serum",
    slug: "skin1004-madagascar-centella-hyalu-cica-water-fit-sun-serum",
    name: "Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF50+ PA++++",
    brand: "SKIN1004",
    category: "sunscreen",
    applicationType: "leave_on",
    barcode: "8809576261387",
    formulaVersion: "2026.1",
    formulaUpdatedAt: "2026-07-29",
    dataSource: "SKIN1004 Official Label Reference",
    rawInciText:
      "Aqua, Propanediol, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Niacinamide, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Centella Asiatica Extract, Sodium Hyaluronate, Glycerin, Butylene Glycol, Betaine, Adenosine, Tocopherol, Pentylene Glycol, Ethylhexylglycerin. May Contain (+/-): CI 77491",
  },
];

const PRODUCT_IMAGE_MAP: Record<string, string> = {
  "prod-simple-refreshing-wash": "/images/products/prod-simple-refreshing-wash.jpg",
  "prod-cerave-foaming-cleanser": "/images/products/prod-cerave-foaming-cleanser.jpg",
  "prod-lrp-effaclar-purifying-gel": "/images/products/prod-lrp-effaclar-purifying-gel.png",
  "prod-bioderma-sensibio-h2o": "/images/products/prod-bioderma-sensibio-h2o.jpg",
  "prod-klairs-unscented-toner": "/images/products/prod-klairs-unscented-toner.jpg",
  "prod-cocoon-winter-melon-toner": "/images/products/prod-cocoon-winter-melon-toner.jpg",
  "prod-roundlab-dokdo-toner": "/images/products/prod-roundlab-dokdo-toner.jpg",
  "prod-somebymi-aha-bha-pha-toner": "/images/products/prod-somebymi-aha-bha-pha-toner.jpg",
  "prod-the-ordinary-niacinamide-10": "/images/products/prod-the-ordinary-niacinamide-10.webp",
  "prod-skin1004-centella-ampoule": "/images/products/prod-skin1004-centella-ampoule.jpg",
  "prod-torriden-dive-in-serum": "/images/products/prod-torriden-dive-in-serum.jpg",
  "prod-melano-cc-vitamin-c-essence": "/images/products/prod-melano-cc-vitamin-c-essence.webp",
  "prod-paulas-choice-2-bha": "/images/products/prod-paulas-choice-2-bha.png",
  "prod-obagi-retinol-05": "/images/products/prod-obagi-retinol-05.png",
  "prod-cocoon-turmeric-serum-c22": "/images/products/prod-cocoon-turmeric-serum-c22.webp",
  "prod-galderma-benzac-ac-5": "/images/products/prod-galderma-benzac-ac-5.png",
  "prod-lrp-cicaplast-baume-b5-plus": "/images/products/prod-lrp-cicaplast-baume-b5-plus.png",
  "prod-neutrogena-hydro-boost-water-gel": "/images/products/prod-neutrogena-hydro-boost-water-gel.jpg",
  "prod-aestura-atobarrier-365-cream": "/images/products/prod-aestura-atobarrier-365-cream.png",
  "prod-anessa-perfect-uv-milk": "/images/products/prod-anessa-perfect-uv-milk.png",
  "prod-lrp-anthelios-uvmune-400-fluid": "/images/products/prod-lrp-anthelios-uvmune-400-fluid.png",
  "prod-skin1004-hyalu-cica-water-fit-sun-serum": "/images/products/prod-skin1004-hyalu-cica-water-fit-sun-serum.png",
};

const KNOWN_COMMUNITY_PACKSHOTS_BY_BARCODE: Record<string, string> = {
  "3337875863353": "/images/products/prod-lrp-effaclar-duo-m.jpg",
  "3401399373176": "/images/products/prod-bioderma-atoderm-baume.jpg",
  "8938530112233": "/images/products/prod-zakka-hydro-calm-toner.jpg",
};

const KNOWN_COMMUNITY_PACKSHOTS_BY_NAME: Array<{
  keywords: string[];
  imageUrl: string;
}> = [
  {
    keywords: ["effaclar duo+m", "effaclar duo m"],
    imageUrl: "/images/products/prod-lrp-effaclar-duo-m.jpg",
  },
  {
    keywords: ["atoderm intensive baume", "atoderm intensive balm"],
    imageUrl: "/images/products/prod-bioderma-atoderm-baume.jpg",
  },
  {
    keywords: ["hydro-calm cica toner", "hydro calm cica toner"],
    imageUrl: "/images/products/prod-zakka-hydro-calm-toner.jpg",
  },
  {
    keywords: ["mandelic exfoliant"],
    imageUrl: "/images/products/prod-zakka-mandelic-exfoliant.jpg",
  },
];

export function resolveProductImageUrl(
  product: Pick<Product, "id" | "barcode" | "brand" | "name" | "imageUrl">,
): string | undefined {
  if (product.imageUrl) {
    return product.imageUrl;
  }
  if (PRODUCT_IMAGE_MAP[product.id]) {
    return PRODUCT_IMAGE_MAP[product.id];
  }
  const barcodeHit = KNOWN_COMMUNITY_PACKSHOTS_BY_BARCODE[product.barcode.trim()];
  if (barcodeHit) {
    return barcodeHit;
  }
  const haystack = `${product.brand} ${product.name}`.toLowerCase();
  for (const entry of KNOWN_COMMUNITY_PACKSHOTS_BY_NAME) {
    if (entry.keywords.some((kw) => haystack.includes(kw))) {
      return entry.imageUrl;
    }
  }
  return undefined;
}

const CURATED_PRODUCTS: Product[] = RAW_SEED_PRODUCTS.map((item) => {
  const parsed = parseAndResolveInciList(item.rawInciText);
  return {
    ...item,
    originTag: "curated",
    imageUrl: PRODUCT_IMAGE_MAP[item.id],
    formulaHash: computeFormulaHash(item.rawInciText),
    ingredients: parsed.items,
  };
});

const OBF_REAL_PRODUCTS: Product[] = RAW_OBF_PRODUCT_TUPLES.map(
  ([
    id,
    slug,
    name,
    brand,
    category,
    applicationType,
    barcode,
    imageUrl,
    rawInciText,
  ]) => ({
    id,
    slug,
    name,
    brand,
    category,
    applicationType,
    barcode,
    formulaVersion: "obf-v2-2026",
    formulaHash: computeFormulaHash(rawInciText),
    formulaUpdatedAt: "2026-11-27T00:00:00.000Z",
    dataSource: "Open Beauty Facts API v2 (ODbL)",
    originTag: "open_beauty_facts",
    imageUrl,
    rawInciText,
    ingredients: parseAndResolveInciList(rawInciText).items,
  }),
);

export const PRODUCTS_CATALOG: Product[] = [
  ...CURATED_PRODUCTS,
  ...OBF_REAL_PRODUCTS,
];

export const PRODUCT_BY_ID = new Map<string, Product>(
  PRODUCTS_CATALOG.map((p) => [p.id, p]),
);

export const PRODUCT_BY_BARCODE = new Map<string, Product>(
  PRODUCTS_CATALOG.map((p) => [p.barcode, p]),
);
