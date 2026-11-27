import { INGREDIENT_BY_ID, INGREDIENTS_KB } from "@/lib/data/ingredients";
import type { Locale } from "@/lib/i18n/types";
import type {
  ActiveGroup,
  AnalysisSnapshot,
  ExperienceLevel,
  Ingredient,
  Product,
  SensitivityLevel,
  SkinConcern,
  SkinProfile,
  SkinType,
} from "@/types/domain";

export type OilResponseAnswer =
  | "shine_all"
  | "shine_tzone"
  | "tight_dry"
  | "balanced";
export type ReactivityAnswer = "frequent_red" | "occasional_active" | "rare_calm";
export type ActivesHabitAnswer =
  | "basic_only"
  | "gentle_serums"
  | "strong_actives";

export interface DiagnosticQuizOption<T extends string> {
  value: T;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}

export const OIL_RESPONSE_OPTIONS: DiagnosticQuizOption<OilResponseAnswer>[] = [
  {
    value: "shine_all",
    titleVi: "Đổ dầu khắp mặt, nhanh bóng nhờn",
    titleEn: "Shiny across the entire face",
    descVi: "Sau rửa mặt 1–2 tiếng, cả vùng trán, mũi và hai má đều có dầu thừa.",
    descEn: "1–2 hours after washing, forehead, nose, and cheeks look oily.",
  },
  {
    value: "shine_tzone",
    titleVi: "Chỉ bóng vùng chữ T (trán, mũi, cằm)",
    titleEn: "Oily T-zone only (forehead, nose, chin)",
    descVi: "Vùng chữ T dễ đổ dầu nhưng hai bên má bình thường hoặc hơi khô.",
    descEn: "T-zone gets shiny while cheeks feel normal or slightly dry.",
  },
  {
    value: "tight_dry",
    titleVi: "Căng rít, dễ khô hoặc bong nhẹ",
    titleEn: "Tight, dry, or mildly flaky",
    descVi: "Sau khi rửa mặt thấy thiếu ẩm, dễ mốc nền trang điểm hoặc hanh khô.",
    descEn: "Feels tight after cleansing and prone to dryness or flaking.",
  },
  {
    value: "balanced",
    titleVi: "Cân bằng, êm và ít bóng dầu",
    titleEn: "Balanced, calm, and rarely shiny",
    descVi: "Bề mặt da mềm mại tự nhiên, không quá khô cũng không đổ nhiều dầu.",
    descEn: "Soft and balanced through the day without excess shine or tightness.",
  },
];

export const REACTIVITY_OPTIONS: DiagnosticQuizOption<ReactivityAnswer>[] = [
  {
    value: "frequent_red",
    titleVi: "Dễ đỏ rát, ngứa châm chích khi đổi đồ",
    titleEn: "Easily red, stinging, or irritated",
    descVi: "Da phản ứng nhanh với mùi hương liệu, cồn khô, nắng gió hoặc mỹ phẩm lạ.",
    descEn: "Quickly reacts to fragrance, drying alcohol, sun/wind, or new formulas.",
  },
  {
    value: "occasional_active",
    titleVi: "Thỉnh thoảng châm chích nhẹ",
    titleEn: "Occasionally stings with strong actives",
    descVi: "Bình thường ổn nhưng dễ khô nhẹ nếu dùng acid hoặc thiếu dưỡng ẩm.",
    descEn: "Usually fine, though strong acids or dry weather can cause mild tingling.",
  },
  {
    value: "rare_calm",
    titleVi: "Khá khỏe, hiếm khi bị kích ứng",
    titleEn: "Resilient, rarely irritated",
    descVi: "Ít bị châm chích hay ửng đỏ kể cả khi thử sản phẩm mới.",
    descEn: "Rarely stings or flushes when introducing new skincare products.",
  },
];

export const ACTIVES_HABIT_OPTIONS: DiagnosticQuizOption<ActivesHabitAnswer>[] = [
  {
    value: "basic_only",
    titleVi: "Mới bắt đầu (Rửa mặt · Dưỡng ẩm · Chống nắng)",
    titleEn: "Beginner (Cleanser · Moisturizer · SPF)",
    descVi: "Ưu tiên sản phẩm dịu nhẹ, ít rủi ro kích ứng, bảng thành phần dễ hiểu.",
    descEn: "Prefers gentle essentials with minimal irritation risk.",
  },
  {
    value: "gentle_serums",
    titleVi: "Đã dùng quen serum dưỡng (B5, HA, Niacinamide)",
    titleEn: "Used gentle serums (B5, HA, Niacinamide)",
    descVi: "Muốn kết hợp thêm hoạt chất cải thiện mụn/thâm nhưng vẫn giữ an toàn.",
    descEn: "Comfortable layering soothing/brightening serums safely.",
  },
  {
    value: "strong_actives",
    titleVi: "Đã quen hoạt chất mạnh (BHA, AHA, Retinol, Vit C)",
    titleEn: "Experienced with strong actives (BHA/AHA/Retinol)",
    descVi: "Cần kiểm tra kỹ nồng độ, vị trí đầu bảng và xung đột Sáng/Tối.",
    descEn: "Needs strict concentration & AM/PM layering conflict checks.",
  },
];

export function deriveSkinTraitsFromQuiz(input: {
  oilResponse: OilResponseAnswer;
  reactivity: ReactivityAnswer;
  activesHabit: ActivesHabitAnswer;
}): {
  skinType: SkinType;
  sensitivityLevel: SensitivityLevel;
  experienceLevel: ExperienceLevel;
} {
  const skinTypeMap: Record<OilResponseAnswer, SkinType> = {
    shine_all: "oily",
    shine_tzone: "combination",
    tight_dry: "dry",
    balanced: "normal",
  };
  const sensitivityMap: Record<ReactivityAnswer, SensitivityLevel> = {
    frequent_red: "high",
    occasional_active: "medium",
    rare_calm: "low",
  };
  const experienceMap: Record<ActivesHabitAnswer, ExperienceLevel> = {
    basic_only: "beginner",
    gentle_serums: "intermediate",
    strong_actives: "enthusiast",
  };

  return {
    skinType: skinTypeMap[input.oilResponse],
    sensitivityLevel: sensitivityMap[input.reactivity],
    experienceLevel: experienceMap[input.activesHabit],
  };
}

export function inferQuizAnswersFromProfile(profile: SkinProfile | null): {
  oilResponse: OilResponseAnswer;
  reactivity: ReactivityAnswer;
  activesHabit: ActivesHabitAnswer;
} {
  if (!profile) {
    return {
      oilResponse: "shine_tzone",
      reactivity: "occasional_active",
      activesHabit: "basic_only",
    };
  }
  const oilMap: Record<SkinType, OilResponseAnswer> = {
    oily: "shine_all",
    combination: "shine_tzone",
    dry: "tight_dry",
    normal: "balanced",
  };
  const reactMap: Record<SensitivityLevel, ReactivityAnswer> = {
    high: "frequent_red",
    medium: "occasional_active",
    low: "rare_calm",
  };
  const habitMap: Record<ExperienceLevel, ActivesHabitAnswer> = {
    beginner: "basic_only",
    intermediate: "gentle_serums",
    enthusiast: "strong_actives",
  };

  return {
    oilResponse: oilMap[profile.skinType],
    reactivity: reactMap[profile.sensitivityLevel],
    activesHabit: habitMap[profile.experienceLevel],
  };
}

export function formatSkinTypeLabel(skinType: SkinType, locale: Locale = "vi"): string {
  const vi: Record<SkinType, string> = {
    oily: "Da dầu",
    dry: "Da khô",
    combination: "Da hỗn hợp",
    normal: "Da thường",
  };
  const en: Record<SkinType, string> = {
    oily: "Oily",
    dry: "Dry",
    combination: "Combination",
    normal: "Normal",
  };
  return locale === "en" ? en[skinType] : vi[skinType];
}

export function formatSensitivityLabel(
  level: SensitivityLevel,
  locale: Locale = "vi",
): string {
  const vi: Record<SensitivityLevel, string> = {
    low: "ít nhạy cảm",
    medium: "nhạy cảm vừa",
    high: "rất nhạy cảm",
  };
  const en: Record<SensitivityLevel, string> = {
    low: "low sensitivity",
    medium: "moderate sensitivity",
    high: "high sensitivity",
  };
  return locale === "en" ? en[level] : vi[level];
}

export function formatExperienceLabel(
  exp: ExperienceLevel,
  locale: Locale = "vi",
): string {
  const vi: Record<ExperienceLevel, string> = {
    beginner: "Mới bắt đầu",
    intermediate: "Đã quen skincare",
    enthusiast: "Rành hoạt chất",
  };
  const en: Record<ExperienceLevel, string> = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    enthusiast: "Actives Enthusiast",
  };
  return locale === "en" ? en[exp] : vi[exp];
}

export function formatConcernLabel(concern: SkinConcern, locale: Locale = "vi"): string {
  const vi: Record<SkinConcern, string> = {
    acne: "Mụn & bít tắc",
    hyperpigmentation: "Thâm nám / không đều màu",
    aging: "Lão hóa sớm",
    dehydration: "Thiếu ẩm / mất nước",
    redness: "Đỏ rát / kích ứng",
    pores: "Lỗ chân lông to",
    dullness: "Da xỉn màu",
    barrier_damage: "Hàng rào da yếu",
  };
  const en: Record<SkinConcern, string> = {
    acne: "Acne & congestion",
    hyperpigmentation: "Dark spots",
    aging: "Early aging",
    dehydration: "Dehydration",
    redness: "Redness & irritation",
    pores: "Visible pores",
    dullness: "Dullness",
    barrier_damage: "Weak skin barrier",
  };
  return locale === "en" ? en[concern] : vi[concern];
}

export function formatActiveGroupBadge(group: ActiveGroup, locale: Locale = "vi"): string {
  const vi: Record<ActiveGroup, string> = {
    aha: "Tẩy da chết AHA",
    bha: "Làm sạch sâu BHA",
    pha: "Tẩy da chết dịu PHA",
    retinoid: "Tái tạo Retinoid",
    vitamin_c: "Làm sáng Vitamin C",
    niacinamide: "Kiềm dầu & sáng B3",
    fragrance: "Hương liệu",
    alcohol: "Cồn khô",
    preservative: "Chất bảo quản",
    uv_filter: "Màng lọc chống nắng",
    humectant: "Cấp ẩm hút nước",
    emollient: "Làm mềm & khóa ẩm",
    soothing: "Làm dịu & phục hồi",
    benzoyl_peroxide: "Giảm mụn viêm BPO",
    azelaic_acid: "Giảm thâm & mụn Azelaic",
    tranexamic_acid: "Mờ thâm Tranexamic",
    surfactant: "Làm sạch / Nhũ hóa",
    essential_oil: "Tinh dầu tự nhiên",
    other: "Thành phần nền",
  };
  const en: Record<ActiveGroup, string> = {
    aha: "AHA Exfoliant",
    bha: "BHA Exfoliant",
    pha: "Gentle PHA",
    retinoid: "Retinoid",
    vitamin_c: "Vitamin C",
    niacinamide: "Niacinamide B3",
    fragrance: "Fragrance",
    alcohol: "Drying Alcohol",
    preservative: "Preservative",
    uv_filter: "UV Filter",
    humectant: "Humectant",
    emollient: "Emollient",
    soothing: "Soothing / Repair",
    benzoyl_peroxide: "Benzoyl Peroxide",
    azelaic_acid: "Azelaic Acid",
    tranexamic_acid: "Tranexamic Acid",
    surfactant: "Surfactant / Emulsifier",
    essential_oil: "Essential Oil",
    other: "Formulation Base",
  };
  return locale === "en" ? en[group] : vi[group];
}

export interface GuidedIngredientItem {
  id: string;
  slug?: string;
  inciName: string;
  shortLabel: string;
  reason: string;
  bucket: "seek" | "caution" | "avoid";
}

export interface SkinIngredientGuide {
  seek: GuidedIngredientItem[];
  caution: GuidedIngredientItem[];
  avoid: GuidedIngredientItem[];
  headline: string;
}

const SEEK_CATALOG: Array<{
  id: string;
  triggers: Array<SkinConcern | SkinType>;
  shortVi: string;
  shortEn: string;
  reasonVi: string;
  reasonEn: string;
}> = [
  {
    id: "ing-niacinamide",
    triggers: ["oily", "combination", "acne", "pores", "hyperpigmentation", "dullness"],
    shortVi: "Vitamin B3 (Niacinamide)",
    shortEn: "Niacinamide (Vit B3)",
    reasonVi: "Điều tiết dầu thừa, hỗ trợ thu gọn lỗ chân lông và mờ thâm sau mụn.",
    reasonEn: "Balances excess oil, tightens pore appearance, and fades post-acne marks.",
  },
  {
    id: "ing-panthenol",
    triggers: ["redness", "barrier_damage", "dehydration", "dry", "acne"],
    shortVi: "Vitamin B5 (Panthenol)",
    shortEn: "Panthenol (Vit B5)",
    reasonVi: "Làm dịu đỏ rát nhanh và củng cố hàng rào ẩm đang yếu.",
    reasonEn: "Calms visible redness quickly while rebuilding moisture resilience.",
  },
  {
    id: "ing-centella-asiatica",
    triggers: ["redness", "barrier_damage", "acne", "combination", "oily"],
    shortVi: "Chiết xuất Rau má (Centella)",
    shortEn: "Centella Asiatica (Cica)",
    reasonVi: "Giảm mẩn đỏ, xoa dịu da nhạy cảm và hỗ trợ phục hồi nốt mụn.",
    reasonEn: "Soothes redness-prone skin and comforts sensitized acne areas.",
  },
  {
    id: "ing-zinc-pca",
    triggers: ["oily", "acne", "pores"],
    shortVi: "Kẽm Zinc PCA",
    shortEn: "Zinc PCA",
    reasonVi: "Kiềm dầu vùng chữ T êm dịu mà không làm khô căng bề mặt.",
    reasonEn: "Controls T-zone shine gently without stripping the skin.",
  },
  {
    id: "ing-sodium-hyaluronate",
    triggers: ["dehydration", "dry", "oily", "combination", "normal", "aging"],
    shortVi: "Hyaluronic Acid (HA)",
    shortEn: "Hyaluronic Acid",
    reasonVi: "Bơm nước đa tầng thấm nhẹ không bí tắc cho cả da dầu lẫn da khô.",
    reasonEn: "Draws lightweight hydration into skin without heaviness or clogged pores.",
  },
  {
    id: "ing-ceramide-np",
    triggers: ["dry", "barrier_damage", "redness", "dehydration"],
    shortVi: "Ceramide NP phục hồi",
    shortEn: "Ceramide NP",
    reasonVi: "Bù đắp lipid tự nhiên, giảm bong tróc và ngăn mất nước qua da.",
    reasonEn: "Replenishes barrier lipids to prevent flaking and transepidermal water loss.",
  },
  {
    id: "ing-tranexamic-acid",
    triggers: ["hyperpigmentation", "dullness"],
    shortVi: "Tranexamic Acid",
    shortEn: "Tranexamic Acid",
    reasonVi: "Làm đều màu da và mờ thâm sau mụn ít gây châm chích hơn acid mạnh.",
    reasonEn: "Targets stubborn dark spots with lower irritation than strong acids.",
  },
  {
    id: "ing-ethyl-ascorbic-acid",
    triggers: ["hyperpigmentation", "dullness", "aging"],
    shortVi: "Vitamin C êm dịu (EAA)",
    shortEn: "Gentle Vitamin C (EAA)",
    reasonVi: "Chống oxy hóa, tăng độ rạng rỡ mà ổn định và dịu hơn L-AA nguyên chất.",
    reasonEn: "Boosts radiance cleanly with far less sting than low-pH ascorbic acid.",
  },
  {
    id: "ing-azelaic-acid",
    triggers: ["acne", "hyperpigmentation", "redness"],
    shortVi: "Azelaic Acid",
    shortEn: "Azelaic Acid",
    reasonVi: "Giảm mụn ẩn, dịu đỏ và mờ thâm mụn đồng thời khá êm ái.",
    reasonEn: "Dual action against blemishes, redness, and lingering post-acne marks.",
  },
  {
    id: "ing-glycerin",
    triggers: ["normal", "dry", "dehydration", "combination"],
    shortVi: "Glycerin cấp ẩm",
    shortEn: "Glycerin",
    reasonVi: "Hoạt chất hút ẩm nền kinh điển giúp da mềm mịn và ổn định.",
    reasonEn: "Gold-standard gentle humectant for steady daily skin hydration.",
  },
];

const CAUTION_CATALOG: Array<{
  id: string;
  inciName: string;
  shortVi: string;
  shortEn: string;
  whenVi: (p: SkinProfile) => string | null;
  whenEn: (p: SkinProfile) => string | null;
}> = [
  {
    id: "ing-salicylic-acid",
    inciName: "Salicylic Acid",
    shortVi: "BHA (Salicylic Acid)",
    shortEn: "BHA (Salicylic Acid)",
    whenVi: (p) =>
      p.sensitivityLevel === "high" || p.experienceLevel === "beginner"
        ? "Giúp thông thoáng lỗ chân lông, nhưng hãy bắt đầu 1–2 lần/tuần hoặc dùng sữa rửa mặt rửa trôi."
        : p.concerns.includes("acne") || p.concerns.includes("pores")
          ? "Hiệu quả cho mụn ẩn & bít tắc; ưu tiên tách buổi tối và tránh chồng cùng Retinol."
          : null,
    whenEn: (p) =>
      p.sensitivityLevel === "high" || p.experienceLevel === "beginner"
        ? "Great for pores, but start 1–2x weekly or in wash-off cleansers first."
        : p.concerns.includes("acne") || p.concerns.includes("pores")
          ? "Great for blemishes; avoid layering in the same PM routine with Retinol."
          : null,
  },
  {
    id: "ing-retinol",
    inciName: "Retinol",
    shortVi: "Retinol / Retinoid",
    shortEn: "Retinol / Retinoid",
    whenVi: (p) =>
      p.sensitivityLevel === "high" ||
      p.experienceLevel === "beginner" ||
      p.concerns.includes("aging") ||
      p.concerns.includes("acne")
        ? "Hoạt chất mạnh dễ gây khô bong thời gian đầu; chỉ dùng buổi tối 1–2 lần/tuần kèm dưỡng phục hồi."
        : null,
    whenEn: (p) =>
      p.sensitivityLevel === "high" ||
      p.experienceLevel === "beginner" ||
      p.concerns.includes("aging") ||
      p.concerns.includes("acne")
        ? "Potent active that can cause dryness early on; use PM only 1–2x weekly with barrier moisturizer."
        : null,
  },
  {
    id: "ing-glycolic-acid",
    inciName: "Glycolic Acid",
    shortVi: "AHA (Glycolic Acid)",
    shortEn: "AHA (Glycolic Acid)",
    whenVi: (p) =>
      p.sensitivityLevel !== "low" ||
      p.concerns.includes("dullness") ||
      p.concerns.includes("hyperpigmentation")
        ? "Dễ châm chích nếu hàng rào da yếu; không bôi liên tục mỗi ngày và luôn chống nắng ban ngày."
        : null,
    whenEn: (p) =>
      p.sensitivityLevel !== "low" ||
      p.concerns.includes("dullness") ||
      p.concerns.includes("hyperpigmentation")
        ? "Can tingle compromised barriers; limit frequency and always wear daytime SPF."
        : null,
  },
];

export function buildSkinIngredientGuide(
  profile: SkinProfile | null,
  locale: Locale = "vi",
): SkinIngredientGuide {
  const isEn = locale === "en";
  if (!profile) {
    return {
      seek: [],
      caution: [],
      avoid: [],
      headline: isEn
        ? "Complete the 60s skin survey to see ingredients tailored for your skin."
        : "Làm khảo sát 60 giây để xem danh sách chất nên dùng và cần tránh cho riêng làn da bạn.",
    };
  }

  const allergyIds = new Set(
    profile.allergies.map((a) => a.matchedIngredientId).filter(Boolean) as string[],
  );
  const watchlistIds = new Set(profile.watchlistIngredientIds);

  const seek: GuidedIngredientItem[] = [];
  for (const item of SEEK_CATALOG) {
    if (allergyIds.has(item.id) || watchlistIds.has(item.id)) continue;
    const ing = INGREDIENT_BY_ID.get(item.id);
    if (!ing) continue;
    const matchCount = item.triggers.filter(
      (trig) => trig === profile.skinType || profile.concerns.includes(trig as SkinConcern),
    ).length;
    if (matchCount > 0 || seek.length < 3) {
      seek.push({
        id: ing.id,
        slug: ing.slug,
        inciName: ing.inciName,
        shortLabel: isEn ? item.shortEn : item.shortVi,
        reason: isEn ? item.reasonEn : item.reasonVi,
        bucket: "seek",
      });
    }
    if (seek.length >= 6) break;
  }

  const caution: GuidedIngredientItem[] = [];
  for (const item of CAUTION_CATALOG) {
    if (allergyIds.has(item.id) || watchlistIds.has(item.id)) continue;
    const ing = INGREDIENT_BY_ID.get(item.id);
    if (!ing) continue;
    const msg = isEn ? item.whenEn(profile) : item.whenVi(profile);
    if (msg) {
      caution.push({
        id: ing.id,
        slug: ing.slug,
        inciName: ing.inciName,
        shortLabel: isEn ? item.shortEn : item.shortVi,
        reason: msg,
        bucket: "caution",
      });
    }
  }

  const avoid: GuidedIngredientItem[] = [];
  const seenAvoid = new Set<string>();

  for (const al of profile.allergies) {
    const ing = al.matchedIngredientId
      ? INGREDIENT_BY_ID.get(al.matchedIngredientId)
      : undefined;
    const key = ing?.id ?? al.ingredientName.toLowerCase();
    if (seenAvoid.has(key)) continue;
    seenAvoid.add(key);
    avoid.push({
      id: ing?.id ?? `allergy-${al.id}`,
      slug: ing?.slug,
      inciName: ing?.inciName ?? al.ingredientName,
      shortLabel: ing?.inciName ?? al.ingredientName,
      reason: isEn
        ? al.certainty === "confirmed"
          ? "Confirmed allergy — strictly avoid"
          : "Self-reported irritation — avoid or patch test"
        : al.certainty === "confirmed"
          ? "Dị ứng đã xác nhận — cần tránh hoàn toàn"
          : "Từng gây kích ứng — nên loại trừ khi chọn sản phẩm",
      bucket: "avoid",
    });
  }

  for (const wid of profile.watchlistIngredientIds) {
    if (seenAvoid.has(wid)) continue;
    const ing = INGREDIENT_BY_ID.get(wid);
    if (!ing) continue;
    seenAvoid.add(wid);
    avoid.push({
      id: ing.id,
      slug: ing.slug,
      inciName: ing.inciName,
      shortLabel: `${ing.inciName}`,
      reason: isEn
        ? "Marked on your personal avoid list."
        : "Đang nằm trong danh sách thành phần bạn muốn tránh.",
      bucket: "avoid",
    });
  }

  if (
    (profile.sensitivityLevel === "high" ||
      profile.concerns.includes("redness") ||
      profile.concerns.includes("barrier_damage")) &&
    avoid.length < 5
  ) {
    const sensitiveRiskIds: Array<{ id: string; noteVi: string; noteEn: string }> = [
      {
        id: "ing-parfum",
        noteVi: "Hương liệu tổng hợp dễ gây đỏ rát, châm chích với nền da nhạy cảm.",
        noteEn: "Synthetic fragrance is a top trigger for sensitive, red skin.",
      },
      {
        id: "ing-alcohol-denat",
        noteVi: "Cồn khô ở đầu bảng có thể làm khô căng và yếu màng ẩm.",
        noteEn: "High drying alcohol can dehydrate and weaken your skin barrier.",
      },
      {
        id: "ing-methylisothiazolinone",
        noteVi: "Chất bảo quản nguy cơ gây viêm da tiếp xúc cao trong đồ bôi lưu.",
        noteEn: "High contact allergy preservative to avoid in leave-on skincare.",
      },
    ];
    for (const r of sensitiveRiskIds) {
      if (seenAvoid.has(r.id)) continue;
      const ing = INGREDIENT_BY_ID.get(r.id);
      if (!ing) continue;
      seenAvoid.add(r.id);
      avoid.push({
        id: ing.id,
        slug: ing.slug,
        inciName: ing.inciName,
        shortLabel: ing.inciName,
        reason: isEn ? r.noteEn : r.noteVi,
        bucket: "avoid",
      });
    }
  }

  if (
    (profile.skinType === "oily" || profile.concerns.includes("acne")) &&
    avoid.length < 6
  ) {
    const poreRiskIds: Array<{ id: string; noteVi: string; noteEn: string }> = [
      {
        id: "ing-cocos-nucifera-oil",
        noteVi: "Chỉ số bít tắc cao (4/5), dễ phát sinh mụn ẩn trên da dầu.",
        noteEn: "Highly comedogenic (4/5) — risky for oily, acne-prone skin.",
      },
      {
        id: "ing-isopropyl-myristate",
        noteVi: "Este dễ sinh nhân mụn (5/5) nếu dùng trong kem dưỡng lưu trên da.",
        noteEn: "Strong pore-clogging ester (5/5) in leave-on moisturizers.",
      },
    ];
    for (const r of poreRiskIds) {
      if (seenAvoid.has(r.id)) continue;
      const ing = INGREDIENT_BY_ID.get(r.id);
      if (!ing) continue;
      seenAvoid.add(r.id);
      avoid.push({
        id: ing.id,
        slug: ing.slug,
        inciName: ing.inciName,
        shortLabel: ing.inciName,
        reason: isEn ? r.noteEn : r.noteVi,
        bucket: "avoid",
      });
    }
  }

  const headline = isEn
    ? `${formatSkinTypeLabel(profile.skinType, "en")} (${formatSensitivityLabel(profile.sensitivityLevel, "en")})`
    : `${formatSkinTypeLabel(profile.skinType, "vi")} • ${formatSensitivityLabel(profile.sensitivityLevel, "vi")}`;

  return { seek, caution, avoid, headline };
}

export function evaluateIngredientFitForProfile(
  ing: Ingredient,
  profile: SkinProfile | null,
  locale: Locale = "vi",
): {
  tier: "avoid" | "caution" | "seek" | "neutral";
  label: string;
} {
  const isEn = locale === "en";
  if (!profile) {
    return { tier: "neutral", label: "" };
  }

  const inAllergy = profile.allergies.some(
    (a) => a.matchedIngredientId === ing.id,
  );
  const inWatchlist = profile.watchlistIngredientIds.includes(ing.id);
  if (inAllergy || inWatchlist || ing.id === "ing-methylisothiazolinone") {
    return {
      tier: "avoid",
      label: isEn ? "Avoid for you" : "Cần tránh cho da bạn",
    };
  }

  const guide = buildSkinIngredientGuide(profile, locale);
  if (guide.avoid.some((g) => g.id === ing.id)) {
    return {
      tier: "avoid",
      label: isEn ? "Risk for your skin" : "Dễ kích ứng / bít tắc",
    };
  }

  const isSensRisk =
    (profile.sensitivityLevel === "high" ||
      profile.concerns.includes("redness") ||
      profile.concerns.includes("barrier_damage")) &&
    (ing.irritationLevel === "high" ||
      ing.activeGroup === "fragrance" ||
      ing.activeGroup === "alcohol" ||
      ing.activeGroup === "essential_oil" ||
      ing.activeGroup === "aha" ||
      ing.activeGroup === "bha" ||
      ing.activeGroup === "retinoid" ||
      ing.activeGroup === "benzoyl_peroxide");
  const isPoreRisk =
    (profile.skinType === "oily" || profile.concerns.includes("acne")) &&
    ing.comedogenicRating >= 4;

  if (isSensRisk || isPoreRisk) {
    return {
      tier: "caution",
      label: isEn ? "Use carefully" : "Dùng thận trọng",
    };
  }

  const isGoalBenefit =
    (profile.concerns.includes("acne") &&
      (ing.activeGroup === "bha" ||
        ing.activeGroup === "niacinamide" ||
        ing.activeGroup === "azelaic_acid" ||
        ing.activeGroup === "soothing")) ||
    ((profile.concerns.includes("hyperpigmentation") ||
      profile.concerns.includes("dullness")) &&
      (ing.activeGroup === "vitamin_c" ||
        ing.activeGroup === "niacinamide" ||
        ing.activeGroup === "tranexamic_acid" ||
        ing.activeGroup === "aha")) ||
    ((profile.concerns.includes("barrier_damage") ||
      profile.concerns.includes("dehydration") ||
      profile.concerns.includes("redness") ||
      profile.skinType === "dry") &&
      (ing.activeGroup === "humectant" ||
        ing.activeGroup === "emollient" ||
        ing.activeGroup === "soothing")) ||
    (profile.skinType === "oily" &&
      (ing.activeGroup === "niacinamide" || ing.activeGroup === "humectant"));

  if (isGoalBenefit) {
    return {
      tier: "seek",
      label: isEn ? "Great for your goals" : "Hợp mục tiêu da bạn",
    };
  }

  return { tier: "neutral", label: "" };
}

export interface ProductGoalMatchResult {
  score: number | null;
  tone: "high" | "medium" | "low" | "unknown";
  label: string;
}

export function computeProductGoalMatch(
  snapshot: AnalysisSnapshot,
  product: Product,
  profile: SkinProfile | null,
  locale: Locale = "vi",
): ProductGoalMatchResult {
  const isEn = locale === "en";
  if (!profile || snapshot.verdict === "unknown") {
    return {
      score: null,
      tone: "unknown",
      label: isEn ? "Needs profile" : "Chưa đủ dữ liệu",
    };
  }

  if (snapshot.verdict === "avoid") {
    return {
      score: 18,
      tone: "low",
      label: isEn ? "Not a match" : "Nên tránh cho da bạn",
    };
  }

  const benefitCount = snapshot.findings.filter(
    (f) => f.severity === "benefit",
  ).length;
  const top5CautionCount = snapshot.findings.filter(
    (f) => f.severity === "caution" && f.positionBand === "top_5",
  ).length;
  const cautionCount = snapshot.findings.filter(
    (f) => f.severity === "caution",
  ).length;

  const hasFragranceOrAlcohol = product.ingredients.some((it) => {
    if (!it.matchedIngredientId) return false;
    const ing = INGREDIENT_BY_ID.get(it.matchedIngredientId);
    return (
      ing?.activeGroup === "fragrance" ||
      ing?.activeGroup === "alcohol" ||
      ing?.activeGroup === "essential_oil"
    );
  });

  if (snapshot.verdict === "caution") {
    const raw =
      58 + Math.min(16, benefitCount * 5) - top5CautionCount * 10 - (cautionCount - 1) * 4;
    const score = Math.max(42, Math.min(76, raw));
    return {
      score,
      tone: "medium",
      label: isEn ? `${score}% goal fit (caution)` : `Khớp ${score}% • Cần giãn cách`,
    };
  }

  // compatible
  let score = 78 + Math.min(16, benefitCount * 4);
  if (!hasFragranceOrAlcohol) score += 4;
  if (product.category === "sunscreen" && !hasFragranceOrAlcohol) score += 2;
  score = Math.max(76, Math.min(98, score));

  return {
    score,
    tone: "high",
    label: isEn ? `${score}% match for your skin` : `Hợp ${score}% với da bạn`,
  };
}

export function searchQuickIngredientsVi(rawQuery: string, limit = 8): Ingredient[] {
  const q = rawQuery.toLowerCase().trim();
  if (!q) return [];
  const exactPrefix: Ingredient[] = [];
  const contains: Ingredient[] = [];

  for (const ing of INGREDIENTS_KB) {
    const inci = ing.inciName.toLowerCase();
    const vi = ing.viName.toLowerCase();
    const aliases = ing.aliases.map((a) => a.toLowerCase());
    if (inci.startsWith(q) || vi.startsWith(q)) {
      exactPrefix.push(ing);
    } else if (
      inci.includes(q) ||
      vi.includes(q) ||
      aliases.some((a) => a.includes(q))
    ) {
      contains.push(ing);
    }
    if (exactPrefix.length >= limit) break;
  }

  return [...exactPrefix, ...contains].slice(0, limit);
}
