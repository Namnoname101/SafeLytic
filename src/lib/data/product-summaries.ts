import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import type { Locale } from "@/lib/i18n/types";
import type {
  AnalysisFinding,
  AnalysisSnapshot,
  Product,
  SkinProfile,
} from "@/types/domain";

export interface ProductPlainSummary {
  benefit: string;
  highlights: [string, string];
}

interface BilingualSummary {
  vi: ProductPlainSummary;
  en: ProductPlainSummary;
}

const PRODUCT_SUMMARIES: Record<string, BilingualSummary> = {
  "prod-simple-refreshing-wash": {
    vi: {
      benefit: "Rửa sạch bụi bẩn dịu nhẹ hằng ngày, không gây khô căng rít da.",
      highlights: ["Vitamin B5 phục hồi", "Vitamin E dưỡng mềm"],
    },
    en: {
      benefit: "Gentle daily cleansing that refreshes skin without tightness or dryness.",
      highlights: ["Pro-Vitamin B5", "Vitamin E moisture"],
    },
  },
  "prod-cerave-foaming-cleanser": {
    vi: {
      benefit: "Làm sạch bã nhờn dư thừa mà vẫn bảo vệ hàng rào ẩm tự nhiên.",
      highlights: ["3 loại Ceramide", "Vitamin B3 làm dịu"],
    },
    en: {
      benefit: "Removes excess oil while reinforcing the natural skin moisture barrier.",
      highlights: ["3 Essential Ceramides", "Niacinamide B3"],
    },
  },
  "prod-lrp-effaclar-purifying-gel": {
    vi: {
      benefit: "Rửa sạch sâu lỗ chân lông, hỗ trợ giảm bóng dầu cho da dầu mụn.",
      highlights: ["Kẽm kiểm soát dầu", "Gel tạo bọt dịu"],
    },
    en: {
      benefit: "Deeply clears pores and controls surface shine for oily, acne-prone skin.",
      highlights: ["Zinc PCA oil control", "Foaming gel base"],
    },
  },
  "prod-bioderma-sensibio-h2o": {
    vi: {
      benefit: "Tẩy trang và làm sạch lớp chống nắng dịu nhẹ, an toàn cho da nhạy cảm.",
      highlights: ["Hạt Micellar dịu nhẹ", "Làm dịu tức thì"],
    },
    en: {
      benefit: "Gently removes makeup and sunscreen without stripping sensitive skin.",
      highlights: ["Gentle micellar water", "Skin-calming actives"],
    },
  },
  "prod-klairs-unscented-toner": {
    vi: {
      benefit: "Cấp ẩm mềm mượt và làm dịu nhanh vùng da ửng đỏ sau bước rửa mặt.",
      highlights: ["Rau má & B5 làm dịu", "Không tinh dầu thơm"],
    },
    en: {
      benefit: "Deeply hydrates and calms redness right after cleansing.",
      highlights: ["Centella & Panthenol", "Essential oil-free"],
    },
  },
  "prod-cocoon-winter-melon-toner": {
    vi: {
      benefit: "Cân bằng độ ẩm, kiềm dầu nhẹ và hỗ trợ làm dịu nốt mụn sưng đỏ.",
      highlights: ["Bí đao thanh mát", "Rau má & Tràm trà"],
    },
    en: {
      benefit: "Balances hydration, curbs excess shine, and comforts blemish-prone areas.",
      highlights: ["Winter melon extract", "Centella & Tea Tree"],
    },
  },
  "prod-roundlab-dokdo-toner": {
    vi: {
      benefit: "Cấp nước thanh nhẹ và làm mềm bề mặt da khô ráp hằng ngày.",
      highlights: ["Vitamin B5 giữ ẩm", "Làm dịu da kích ứng"],
    },
    en: {
      benefit: "Lightweight watery hydration that softens dry or sensitive skin.",
      highlights: ["Panthenol hydration", "Allantoin calming"],
    },
  },
  "prod-somebymi-aha-bha-pha-toner": {
    vi: {
      benefit: "Tẩy tế bào chết nhẹ giúp thông thoáng lỗ chân lông và sáng đều màu da.",
      highlights: ["Tẩy da chết AHA/BHA/PHA", "Tràm trà & B3"],
    },
    en: {
      benefit: "Gently exfoliates dead cells to unclog pores and brighten skin tone.",
      highlights: ["AHA · BHA · PHA acids", "Tea Tree & B3"],
    },
  },
  "prod-the-ordinary-niacinamide-10": {
    vi: {
      benefit: "Kiểm soát dầu thừa rõ rệt, hỗ trợ thu nhỏ lỗ chân lông và mờ thâm mụn.",
      highlights: ["10% Vitamin B3", "1% Kẽm kiềm dầu"],
    },
    en: {
      benefit: "Visibly reduces excess sebum, enlarged pores, and post-acne marks.",
      highlights: ["10% Niacinamide", "1% Zinc PCA"],
    },
  },
  "prod-skin1004-centella-ampoule": {
    vi: {
      benefit: "Làm dịu cấp tốc làn da mẩn đỏ, châm chích và phục hồi màng ẩm yếu.",
      highlights: ["Rau má Madagascar", "Bảng thành phần tối giản"],
    },
    en: {
      benefit: "Quickly soothes sensitized, red skin and supports moisture recovery.",
      highlights: ["Madagascar Centella", "Minimalist formula"],
    },
  },
  "prod-torriden-dive-in-serum": {
    vi: {
      benefit: "Bơm nước đa tầng thấm nhanh không bết dính, giúp da căng mọng mịn màng.",
      highlights: ["Hyaluronic Acid 5D", "B5 & Rau má dịu da"],
    },
    en: {
      benefit: "Delivers fast-absorbing multi-layer hydration for plump, bouncy skin.",
      highlights: ["5D Hyaluronic Acid", "Panthenol & Cica"],
    },
  },
  "prod-melano-cc-vitamin-c-essence": {
    vi: {
      benefit: "Cải thiện đốm thâm mụn mới và giúp tổng thể làn da rạng rỡ, đều màu hơn.",
      highlights: ["Vitamin C kép", "Vitamin E chống oxy hóa"],
    },
    en: {
      benefit: "Targets dark spots and post-acne marks for brighter, even-toned skin.",
      highlights: ["Dual Vitamin C", "Vitamin E antioxidant"],
    },
  },
  "prod-paulas-choice-2-bha": {
    vi: {
      benefit: "Làm sạch sâu bã nhờn trong lỗ chân lông, giảm mụn đầu đen và mụn ẩn.",
      highlights: ["2% BHA thấm sâu dầu", "Loại bỏ da chết"],
    },
    en: {
      benefit: "Unclogs stubborn pores, clearing blackheads and hidden congestion.",
      highlights: ["2% Salicylic Acid", "Leave-on exfoliant"],
    },
  },
  "prod-obagi-retinol-05": {
    vi: {
      benefit: "Thúc đẩy tái tạo tế bào mới, làm mờ nếp nhăn mảnh và cải thiện sần sùi.",
      highlights: ["0.5% Retinol đặc trị", "Bơ hạt mỡ giảm khô"],
    },
    en: {
      benefit: "Accelerates skin renewal to smooth fine lines and uneven texture.",
      highlights: ["0.5% Retinol", "Shea butter cushion"],
    },
  },
  "prod-cocoon-turmeric-serum-c22": {
    vi: {
      benefit: "Dưỡng sáng da và làm mờ thâm sạm hiệu quả nhờ dẫn xuất Vitamin C êm dịu.",
      highlights: ["22% Vitamin C EAA", "Chiết xuất nghệ Hưng Yên"],
    },
    en: {
      benefit: "Brightens dull skin and fades dark spots gently without stinging.",
      highlights: ["22% Gentle Vit C", "Turmeric antioxidant"],
    },
  },
  "prod-galderma-benzac-ac-5": {
    vi: {
      benefit: "Chấm trực tiếp lên nốt mụn viêm sưng để gom cồi nhanh và diệt khuẩn mụn.",
      highlights: ["5% Benzoyl Peroxide", "Dùng chấm điểm mụn"],
    },
    en: {
      benefit: "Targets inflamed pimples to kill acne bacteria and flatten breakouts.",
      highlights: ["5% Benzoyl Peroxide", "Spot treatment"],
    },
  },
  "prod-lrp-cicaplast-baume-b5-plus": {
    vi: {
      benefit: "Làm dịu và phục hồi nhanh vùng da khô tróc, kích ứng hoặc sau treatment.",
      highlights: ["5% Vitamin B5 phục hồi", "Madecassoside làm dịu"],
    },
    en: {
      benefit: "Intensely repairs dry patches, irritation, and stressed skin barriers.",
      highlights: ["5% Panthenol (B5)", "Madecassoside repair"],
    },
  },
  "prod-neutrogena-hydro-boost-water-gel": {
    vi: {
      benefit: "Cấp nước dạng gel mát thấm nhanh, giữ da ẩm mịn mà không gây bí nặng.",
      highlights: ["Hyaluronic Acid cấp ẩm", "Kết cấu gel mỏng nhẹ"],
    },
    en: {
      benefit: "Cooling water-gel texture that hydrates smoothly with a weightless feel.",
      highlights: ["Hyaluronic Acid", "Oil-free water gel"],
    },
  },
  "prod-aestura-atobarrier-365-cream": {
    vi: {
      benefit: "Khóa ẩm bền bỉ và củng cố hàng rào bảo vệ cho làn da khô yếu, nhạy cảm.",
      highlights: ["Ceramide phục hồi màng ẩm", "Squalane mềm mịn"],
    },
    en: {
      benefit: "Locks in lasting moisture and rebuilds fragile, dry skin barriers.",
      highlights: ["Barrier Ceramides", "Squalane nourishment"],
    },
  },
  "prod-anessa-perfect-uv-milk": {
    vi: {
      benefit: "Chống nắng phổ rộng kiềm dầu ráo mịn, bền màng lọc khi đổ mồ hôi và gặp nước.",
      highlights: ["SPF50+ PA++++ bền nước", "Kiềm dầu ráo mịn"],
    },
    en: {
      benefit: "Water- and sweat-resistant broad UV protection with a soft matte finish.",
      highlights: ["SPF50+ PA++++", "Sweat-resistant milk"],
    },
  },
  "prod-lrp-anthelios-uvmune-400-fluid": {
    vi: {
      benefit: "Bảo vệ toàn diện trước tia UVA bước sóng dài gây lão hóa, thấm nhanh không vệt.",
      highlights: ["Màng lọc UVA/UVB phổ rộng", "Không hương liệu"],
    },
    en: {
      benefit: "High-protection fluid shielding deep-penetrating UVA rays with zero fragrance.",
      highlights: ["Broad UV protection", "Fragrance-free fluid"],
    },
  },
  "prod-skin1004-hyalu-cica-water-fit-sun-serum": {
    vi: {
      benefit: "Chống nắng mỏng nhẹ như serum dưỡng ẩm, êm dịu tự nhiên không gây cay mắt.",
      highlights: ["Chống nắng Hyalu-Cica", "Không cồn & hương liệu"],
    },
    en: {
      benefit: "Serum-light sunscreen that hydrates while protecting sensitive skin.",
      highlights: ["Hyalu-Cica moisture", "Alcohol & fragrance-free"],
    },
  },
  "prod-import-3337875863353": {
    vi: {
      benefit: "Giảm mụn viêm, làm mờ thâm sau mụn và giúp hạn chế tái phát mụn mới.",
      highlights: ["BHA & LHA sạch lỗ chân lông", "Niacinamide mờ thâm"],
    },
    en: {
      benefit: "Targets blemishes, post-acne marks, and helps keep breakouts from recurring.",
      highlights: ["BHA & LHA exfoliation", "Niacinamide B3"],
    },
  },
  "prod-import-3401399373176": {
    vi: {
      benefit: "Kem dưỡng đậm đặc giảm ngứa, phục hồi nhanh hàng rào da rất khô & dễ kích ứng.",
      highlights: ["Khóa ẩm chuyên sâu", "Phục hồi hàng rào da"],
    },
    en: {
      benefit: "Intensive lipid-replenishing balm that calms very dry, itchy, fragile skin.",
      highlights: ["Deep moisture lock", "Barrier lipids"],
    },
  },
  "prod-import-8938530112233": {
    vi: {
      benefit: "Làm dịu nhanh vùng da ửng đỏ và cấp ẩm cân bằng sau bước làm sạch.",
      highlights: ["Rau má & B5 làm dịu", "Cấp ẩm Glycerin & B3"],
    },
    en: {
      benefit: "Calms visible redness while restoring lightweight hydration after cleansing.",
      highlights: ["Centella & Panthenol", "Glycerin & B3"],
    },
  },
  "zakka-mandelic-exfoliant": {
    vi: {
      benefit: "Tẩy tế bào chết bề mặt êm dịu bằng AHA phân tử lớn, phù hợp cả da nhạy cảm.",
      highlights: ["Mandelic Acid (AHA)", "Ectoin & B5 phục hồi"],
    },
    en: {
      benefit: "Gentle surface exfoliation using large-molecule AHA suited for sensitive skin.",
      highlights: ["Mandelic Acid (AHA)", "Ectoin & Panthenol"],
    },
  },
};

function getCompactActiveLabel(inciName: string, viName: string, locale: Locale): string {
  if (locale === "en") return inciName;
  const compactVi = viName.replace(/\s*\([^)]*\)/g, "").trim();
  if (compactVi && compactVi.length <= 22) {
    return compactVi;
  }
  return inciName;
}

export function getProductPlainSummary(
  product: Product,
  locale: Locale,
): ProductPlainSummary {
  const nameLower = `${product.brand} ${product.name}`.toLowerCase();
  const entry =
    PRODUCT_SUMMARIES[product.id] ??
    (nameLower.includes("mandelic exfoliant")
      ? PRODUCT_SUMMARIES["zakka-mandelic-exfoliant"]
      : nameLower.includes("effaclar duo+m")
        ? PRODUCT_SUMMARIES["prod-import-3337875863353"]
        : nameLower.includes("atoderm intensive baume")
          ? PRODUCT_SUMMARIES["prod-import-3401399373176"]
          : nameLower.includes("hydro-calm cica toner")
            ? PRODUCT_SUMMARIES["prod-import-8938530112233"]
            : undefined);
  if (entry) {
    return entry[locale];
  }
  const activeCandidates: string[] = [];
  for (const item of product.ingredients) {
    if (!item.matchedIngredientId) continue;
    const ing = INGREDIENT_BY_ID.get(item.matchedIngredientId);
    if (!ing) continue;
    if (
      ing.activeGroup === "other" ||
      ing.activeGroup === "preservative" ||
      ing.activeGroup === "fragrance" ||
      ing.activeGroup === "alcohol"
    ) {
      continue;
    }
    const label = getCompactActiveLabel(ing.inciName, ing.viName, locale);
    if (!activeCandidates.includes(label)) {
      activeCandidates.push(label);
    }
    if (activeCandidates.length >= 2) break;
  }

  const h1 =
    activeCandidates[0] ??
    (locale === "en" ? product.brand : "Công thức đối chiếu");
  const h2 =
    activeCandidates[1] ??
    (locale === "en"
      ? `${product.ingredients.length} ingredients`
      : `${product.ingredients.length} thành phần`);

  return locale === "en"
    ? {
        benefit:
          activeCandidates.length > 0
            ? `Features ${activeCandidates.join(" & ")} tailored for daily skin routines.`
            : `Skincare formula with ${product.ingredients.length} listed ingredients.`,
        highlights: [h1, h2],
      }
    : {
        benefit:
          activeCandidates.length > 0
            ? `Chăm sóc da nổi bật với ${activeCandidates.join(" & ")}.`
            : `Sản phẩm chăm sóc da gồm ${product.ingredients.length} thành phần.`,
        highlights: [h1, h2],
      };
}

function getFriendlyIngredientLabel(
  finding: AnalysisFinding,
  locale: Locale,
): string {
  const ing = finding.ingredientId
    ? INGREDIENT_BY_ID.get(finding.ingredientId)
    : undefined;

  if (!ing) {
    return finding.rawName;
  }

  if (locale === "en") {
    return ing.inciName;
  }

  // Strip overly technical parentheticals for non-expert readability when a clear Vietnamese name precedes it
  const compactVi = ing.viName.replace(/\s*\([^)]*\)/g, "").trim();
  return compactVi || ing.viName;
}

export function getDiscoverFitNote(
  assessment: AnalysisSnapshot,
  product: Product,
  profile: SkinProfile | null,
  locale: Locale,
): string {
  const isEn = locale === "en";

  if (assessment.verdict === "avoid") {
    const avoidFinding = assessment.findings.find((f) => f.severity === "avoid");
    if (avoidFinding) {
      const ingName = getFriendlyIngredientLabel(avoidFinding, locale);
      if (avoidFinding.reasonCode === "CONFIRMED_ALLERGY_MATCH") {
        return isEn
          ? `Avoid: Contains ${ingName} from your allergy list`
          : `Nên tránh: Có ${ingName} nằm trong danh sách dị ứng của bạn`;
      }
      if (avoidFinding.reasonCode === "USER_WATCHLIST_MATCH") {
        return isEn
          ? `Avoid: Contains ${ingName} on your watchlist`
          : `Nên tránh: Có ${ingName} mà bạn đang kiêng dùng`;
      }
      return isEn
        ? `Avoid: ${ingName} is not safe for your profile`
        : `Nên tránh: Có ${ingName} không phù hợp với nền da hiện tại`;
    }
    return isEn
      ? "Avoid based on your skin profile settings"
      : "Nên tránh theo cài đặt hồ sơ da của bạn";
  }

  if (assessment.verdict === "caution") {
    const cautionFinding = assessment.findings.find(
      (f) => f.severity === "caution",
    );
    if (cautionFinding) {
      const ingName = getFriendlyIngredientLabel(cautionFinding, locale);
      if (cautionFinding.reasonCode === "HIGH_COMEDOGENIC_FOR_OILY_ACNE") {
        return isEn
          ? `Caution: ${ingName} may clog pores on oily/acne skin`
          : `Lưu ý: Có ${ingName}, dễ gây bí lỗ chân lông với da dầu mụn`;
      }
      if (
        cautionFinding.reasonCode === "SELF_REPORTED_SENSITIVITY_MATCH" ||
        cautionFinding.reasonCode === "MAY_CONTAIN_ALLERGY_NOTICE"
      ) {
        return isEn
          ? `Caution: ${ingName} flagged in your sensitivity history`
          : `Thận trọng: Có ${ingName} bạn từng ghi nhận dễ kích ứng`;
      }
      return isEn
        ? `Use slowly: ${ingName} can tingle sensitive skin`
        : `Dùng giãn cách: Có ${ingName}, dễ gây châm chích trên da nhạy cảm`;
    }
    return isEn
      ? "Patch test first before regular use"
      : "Nên thử trước trên vùng da nhỏ trước khi dùng hằng ngày";
  }

  if (assessment.verdict === "unknown") {
    return isEn
      ? "Some ingredients lack full data — open details to inspect"
      : "Một số chất chưa đủ dữ liệu — mở xem chi tiết để kiểm tra";
  }

  // verdict === "compatible"
  if (!profile) {
    return isEn
      ? "Set up your skin profile for personalized safety notes"
      : "Tạo hồ sơ da để xem mức độ hợp riêng với bạn";
  }

  const attenuatedRinseOff = assessment.findings.find(
    (f) => f.attenuatedByRinseOff,
  );
  if (product.applicationType === "rinse_off" && attenuatedRinseOff) {
    return isEn
      ? "Quick rinse-off formula — safe for daily washing without lingering"
      : "An toàn cho da bạn vì chỉ rửa trôi nhanh, không lưu lại lâu";
  }

  const hasFragranceOrOil = product.ingredients.some((item) => {
    const ing = item.matchedIngredientId
      ? INGREDIENT_BY_ID.get(item.matchedIngredientId)
      : undefined;
    return (
      ing?.activeGroup === "fragrance" || ing?.activeGroup === "essential_oil"
    );
  });

  const hasDryingAlcohol = product.ingredients.some((item) => {
    const ing = item.matchedIngredientId
      ? INGREDIENT_BY_ID.get(item.matchedIngredientId)
      : undefined;
    return ing?.activeGroup === "alcohol";
  });

  if (!hasFragranceOrOil && !hasDryingAlcohol) {
    return isEn
      ? "Fragrance & drying-alcohol free — gentle for your skin profile"
      : "Không hương liệu, không cồn khô — êm dịu với hồ sơ da bạn";
  }

  if (!hasFragranceOrOil) {
    return isEn
      ? "Fragrance-free & no flagged allergens in your profile"
      : "Không hương liệu & không chứa chất kỵ trong hồ sơ của bạn";
  }

  return isEn
    ? "Compatible — no flagged allergens or watchlist conflicts"
    : "Phù hợp với hồ sơ da — không chứa thành phần bạn cần tránh";
}
