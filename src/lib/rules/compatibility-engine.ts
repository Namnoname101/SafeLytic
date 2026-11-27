import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import {
  normalizeInciKey,
  parseAndResolveInciList,
} from "@/lib/rules/inci-normalizer";
import {
  formatSensitivityLabel,
  formatSkinTypeLabel,
} from "@/lib/rules/skin-advisor";
import {
  computeProfileSnapshotHash,
  generateUuidV7,
} from "@/lib/storage/sync-engine";
import {
  CURRENT_RULE_VERSION,
  type AnalysisFinding,
  type AnalysisSnapshot,
  type ApplicationType,
  type ConfidenceLevel,
  type FormulaIngredientItem,
  type PositionBand,
  type SkinProfile,
  type Verdict,
} from "@/types/domain";

export const MEDICAL_DISCLAIMER_VI =
  "SafeLytic là công cụ tra cứu và phân tích thông tin thành phần mỹ phẩm dựa trên bằng chứng khoa học, KHÔNG phải thiết bị y tế và không thay thế chẩn đoán hay chỉ định của bác sĩ da liễu. Không có sản phẩm nào an toàn tuyệt đối 100% cho mọi cá nhân — hãy luôn thử phản ứng (patch test) trên vùng da nhỏ trước khi dùng.";

export interface EvaluateCompatibilityInput {
  productId?: string;
  productName: string;
  brand?: string;
  applicationType: ApplicationType;
  rawInciText: string;
  formulaVersion?: string;
  profile: SkinProfile | null;
  scanId?: string;
}

export function determinePositionBand(
  position: number,
  allItems: FormulaIngredientItem[],
): PositionBand {
  if (position <= 5) {
    return "top_5";
  }
  const phenoxyItem = allItems.find(
    (it) => it.matchedIngredientId === "ing-phenoxyethanol",
  );
  if ((phenoxyItem && position >= phenoxyItem.position) || position > 10) {
    return "below_1_percent";
  }
  return "mid";
}

export function buildDeterministicTemplateExplanation(
  productName: string,
  verdict: Verdict,
  applicationType: ApplicationType,
  findings: AnalysisFinding[],
  missingData: string[],
  coverageRatio: number,
  profile: SkinProfile | null,
): string {
  const appTypeLabel =
    applicationType === "rinse_off"
      ? "sản phẩm rửa trôi"
      : "sản phẩm lưu lại trên da";
  const profileLabel = profile
    ? `${formatSkinTypeLabel(profile.skinType, "vi").toLowerCase()} (${formatSensitivityLabel(profile.sensitivityLevel, "vi")})`
    : "hồ sơ mặc định (chưa thiết lập hồ sơ da cá nhân)";

  const avoidFindings = findings.filter((f) => f.severity === "avoid");
  const cautionFindings = findings.filter((f) => f.severity === "caution");
  const benefitFindings = findings.filter((f) => f.severity === "benefit");

  const lines: string[] = [];

  if (verdict === "avoid") {
    lines.push(
      `Kết quả đối chiếu SafeLytic cho "${productName}" (${appTypeLabel}) trên nền ${profileLabel}: NÊN TRÁNH DO PHÁT HIỆN THÀNH PHẦN RỦI RO (${avoidFindings.map((f) => f.rawName).join(", ")}).`,
    );
  } else if (verdict === "caution") {
    lines.push(
      `Kết quả đối chiếu cho "${productName}" (${appTypeLabel}) trên nền ${profileLabel}: CẦN THẬN TRỌNG khi dùng vì có ${cautionFindings.length} yếu tố cần theo dõi.`,
    );
  } else if (verdict === "compatible") {
    lines.push(
      `Kết quả đối chiếu cho "${productName}" (${appTypeLabel}) trên nền ${profileLabel}: CÓ THỂ PHÙ HỢP — không phát hiện chất gây dị ứng hay thành phần bạn đang tránh.`,
    );
  } else {
    lines.push(
      `Kết quả đối chiếu cho "${productName}" (${appTypeLabel}): CHƯA ĐỦ THÔNG TIN (độ phủ dữ liệu đạt ${Math.round(coverageRatio * 100)}%). Hệ thống không tự động kết luận an toàn khi còn thành phần chưa xác thực.`,
    );
  }

  if (avoidFindings.length > 0) {
    lines.push(
      `• Thành phần cần tránh: ${avoidFindings.map((f) => `${f.rawName} (${f.title})`).join("; ")}.`,
    );
  }

  if (cautionFindings.length > 0) {
    lines.push(
      `• Điểm cần lưu ý: ${cautionFindings.map((f) => `${f.rawName} — ${f.explanation}`).join(" ")}`,
    );
  }

  if (benefitFindings.length > 0) {
    lines.push(
      `• Thành phần hỗ trợ tích cực: ${benefitFindings.map((f) => f.rawName).join(", ")}.`,
    );
  }

  if (missingData.length > 0) {
    lines.push(
      `• Thành phần chưa có trong cơ sở dữ liệu (${missingData.length}): ${missingData.join(", ")}.`,
    );
  }

  lines.push(
    "Lưu ý: Bảng thành phần có thể thay đổi theo lô sản xuất; vui lòng kiểm tra nhãn bao bì thực tế và patch test trước khi thoa toàn mặt.",
  );

  return lines.join("\n");
}

export function evaluateCompatibility(
  input: EvaluateCompatibilityInput,
): AnalysisSnapshot {
  const parsed = parseAndResolveInciList(input.rawInciText);
  const { items, missingData, coverageRatio } = parsed;
  const profile = input.profile;
  const isRinseOff = input.applicationType === "rinse_off";

  const findings: AnalysisFinding[] = [];

  for (const item of items) {
    const ing = item.matchedIngredientId
      ? INGREDIENT_BY_ID.get(item.matchedIngredientId) ?? null
      : null;
    const positionBand = determinePositionBand(item.position, items);
    const normalizedRaw = normalizeInciKey(item.rawName);

    // 1. Check declared allergies
    if (profile && profile.allergies.length > 0) {
      const matchedAllergy = profile.allergies.find((al) => {
        if (
          al.matchedIngredientId &&
          item.matchedIngredientId &&
          al.matchedIngredientId === item.matchedIngredientId
        ) {
          return true;
        }
        const alKey = normalizeInciKey(al.ingredientName);
        if (!alKey) return false;
        if (normalizedRaw === alKey || normalizedRaw.includes(alKey)) {
          return true;
        }
        if (ing) {
          if (normalizeInciKey(ing.inciName) === alKey) return true;
          if (ing.aliases.some((a) => normalizeInciKey(a) === alKey)) return true;
        }
        return false;
      });

      if (matchedAllergy) {
        const isMayContain = item.section === "may_contain";
        if (matchedAllergy.certainty === "confirmed" && !isMayContain) {
          findings.push({
            id: `find-allergy-confirmed-${item.position}`,
            ingredientId: ing?.id ?? null,
            rawName: ing?.inciName ?? item.rawName,
            severity: "avoid",
            reasonCode: "CONFIRMED_ALLERGY_MATCH",
            title: "Khớp dị ứng đã xác nhận trong hồ sơ cá nhân",
            explanation: `Thành phần "${ing?.inciName ?? item.rawName}" (vị trí #${item.position}) trùng khớp với tiền sử dị ứng đã xác nhận của bạn. Quy tắc an toàn bắt buộc phân loại Cần tránh dù là sản phẩm lưu hay rửa trôi.`,
            position: item.position,
            positionBand,
            section: item.section,
            attenuatedByRinseOff: false,
            ruleId: "RULE_CONFIRMED_ALLERGY_HARD_BLOCK",
            citations: ing?.sources ?? [
              {
                source: "SCCS",
                reference: "Personal Allergy Contraindication Rule",
                summary: "Confirmed contact allergens require strict avoidance",
              },
            ],
          });
          continue;
        }

        findings.push({
          id: `find-allergy-self-${item.position}`,
          ingredientId: ing?.id ?? null,
          rawName: ing?.inciName ?? item.rawName,
          severity: "caution",
          reasonCode: isMayContain
            ? "MAY_CONTAIN_ALLERGY_NOTICE"
            : "SELF_REPORTED_SENSITIVITY_MATCH",
          title: isMayContain
            ? "Có thể chứa (+/-) chất bạn từng nhạy cảm/dị ứng"
            : "Khớp thành phần bạn tự báo cáo nhạy cảm",
          explanation: isMayContain
            ? `Mục May Contain (+/-) có ghi nhận "${ing?.inciName ?? item.rawName}". Hãy kiểm tra mã màu cụ thể trên bao bì.`
            : `Bạn đã ghi nhận nhạy cảm với "${ing?.inciName ?? item.rawName}" (vị trí #${item.position}). ${isRinseOff ? "Sản phẩm thuộc nhóm rửa trôi nên thời gian tiếp xúc ngắn hơn, nhưng vẫn nên thử ở vùng da nhỏ." : "Nên patch test kỹ trước khi sử dụng."}`,
          position: item.position,
          positionBand,
          section: item.section,
          attenuatedByRinseOff: isRinseOff,
          ruleId: "RULE_SELF_REPORTED_ALLERGY_CAUTION",
          citations: ing?.sources ?? [],
        });
        continue;
      }
    }

    // 2. Check personal ingredient watchlist
    if (
      profile &&
      ing &&
      profile.watchlistIngredientIds.includes(ing.id)
    ) {
      const isMayContain = item.section === "may_contain";
      findings.push({
        id: `find-watchlist-${item.position}`,
        ingredientId: ing.id,
        rawName: ing.inciName,
        severity: isMayContain ? "caution" : "avoid",
        reasonCode: "USER_WATCHLIST_MATCH",
        title: "Nằm trong Danh sách thành phần cần tránh (Watchlist) của bạn",
        explanation: `"${ing.inciName}" (${ing.viName}) nằm ở vị trí #${item.position} (${positionBand === "top_5" ? "nhóm đầu bảng nồng độ đáng kể" : positionBand === "below_1_percent" ? "nhóm cuối bảng <1%" : "nhóm giữa bảng"}) và đang được bạn đánh dấu theo dõi trong Watchlist cá nhân.`,
        position: item.position,
        positionBand,
        section: item.section,
        attenuatedByRinseOff: false,
        ruleId: "RULE_WATCHLIST_BLOCK",
        citations: ing.sources,
      });
      continue;
    }

    if (!ing) continue;

    // 3. Universal regulatory rule: MIT in leave-on products
    if (
      ing.id === "ing-methylisothiazolinone" &&
      input.applicationType === "leave_on"
    ) {
      findings.push({
        id: `find-mit-leaveon-${item.position}`,
        ingredientId: ing.id,
        rawName: ing.inciName,
        severity: "avoid",
        reasonCode: "MIT_IN_LEAVE_ON",
        title: "Chất bảo quản MIT trong sản phẩm lưu trên da (Leave-on)",
        explanation:
          "SCCS (EU) khuyến cáo không sử dụng Methylisothiazolinone trong mỹ phẩm lưu trên da do nguy cơ gây viêm da tiếp xúc dị ứng cao.",
        position: item.position,
        positionBand,
        section: item.section,
        attenuatedByRinseOff: false,
        ruleId: "RULE_SCCS_MIT_LEAVE_ON",
        citations: ing.sources,
      });
      continue;
    }

    // 4. Sensitive skin & damaged barrier checks with position + leave_on/rinse_off attenuation
    const isSensitiveUser =
      profile?.sensitivityLevel === "high" ||
      profile?.concerns.includes("redness") ||
      profile?.concerns.includes("barrier_damage");

    if (
      isSensitiveUser &&
      (ing.irritationLevel === "high" ||
        ing.activeGroup === "fragrance" ||
        ing.activeGroup === "alcohol" ||
        ing.activeGroup === "essential_oil" ||
        ing.activeGroup === "aha" ||
        ing.activeGroup === "bha" ||
        ing.activeGroup === "retinoid" ||
        ing.activeGroup === "benzoyl_peroxide")
    ) {
      if (isRinseOff) {
        findings.push({
          id: `find-sens-rinseoff-${item.position}`,
          ingredientId: ing.id,
          rawName: ing.inciName,
          severity: "info",
          reasonCode: "SENSITIVE_IRRITANT_ATTENUATED_RINSE_OFF",
          title: `${ing.viName} — Đã giảm nhẹ rủi ro nhờ dạng rửa trôi (Rinse-off)`,
          explanation: `Chứa "${ing.inciName}" ở vị trí #${item.position}. Dù đây là chất cần lưu ý cho da nhạy cảm, sản phẩm thuộc dạng rửa trôi với nước sau 30–60 giây nên nguy cơ kích ứng thấp hơn nhiều so với serum/kem dưỡng lưu trên da.`,
          position: item.position,
          positionBand,
          section: item.section,
          attenuatedByRinseOff: true,
          ruleId: "RULE_RINSE_OFF_ATTENUATION",
          citations: ing.sources,
        });
      } else {
        const isTop5 = positionBand === "top_5";
        findings.push({
          id: `find-sens-leaveon-${item.position}`,
          ingredientId: ing.id,
          rawName: ing.inciName,
          severity: "caution",
          reasonCode: isTop5
            ? "HIGH_POSITION_IRRITANT_SENSITIVE_SKIN"
            : "IRRITANT_SENSITIVE_SKIN",
          title: isTop5
            ? `${ing.viName} nằm ở Top 5 bảng thành phần lưu trên da`
            : `${ing.viName} cần cân nhắc cho nền da nhạy cảm`,
          explanation: `"${ing.inciName}" xuất hiện ở vị trí #${item.position} (${isTop5 ? "Top 5 đầu bảng — tỷ lệ cao trong công thức" : positionBand === "below_1_percent" ? "cuối bảng ước tính ≤1%" : "nhóm giữa bảng"}) trong sản phẩm leave-on. Với hồ sơ da nhạy cảm/đỏ da, bạn nên theo dõi phản ứng kích ứng hoặc khô da.`,
          position: item.position,
          positionBand,
          section: item.section,
          attenuatedByRinseOff: false,
          ruleId: "RULE_SENSITIVE_LEAVE_ON_CAUTION",
          citations: ing.sources,
        });
      }
      continue;
    }

    // 5. High comedogenic check for oily / acne-prone skin in leave-on products
    const isAcneOrOily =
      profile?.skinType === "oily" || profile?.concerns.includes("acne");
    if (
      isAcneOrOily &&
      !isRinseOff &&
      ing.comedogenicRating >= 4 &&
      positionBand !== "below_1_percent"
    ) {
      findings.push({
        id: `find-comedogenic-${item.position}`,
        ingredientId: ing.id,
        rawName: ing.inciName,
        severity: "caution",
        reasonCode: "HIGH_COMEDOGENIC_FOR_OILY_ACNE",
        title: `${ing.viName} có nguy cơ gây bít tắc trên da dầu mụn`,
        explanation: `"${ing.inciName}" (vị trí #${item.position}) có chỉ số sinh nhân mụn cao (${ing.comedogenicRating}/5) khi lưu lâu trên nền da dầu/dễ nổi mụn.`,
        position: item.position,
        positionBand,
        section: item.section,
        attenuatedByRinseOff: false,
        ruleId: "RULE_COMEDOGENIC_OILY_SKIN",
        citations: ing.sources,
      });
      continue;
    }

    // 6. Positive benefit matches for user profile
    const isBeneficialMatch =
      (profile?.concerns.includes("acne") &&
        (ing.activeGroup === "bha" ||
          ing.activeGroup === "niacinamide" ||
          ing.activeGroup === "azelaic_acid" ||
          ing.activeGroup === "soothing")) ||
      (profile?.concerns.includes("hyperpigmentation") &&
        (ing.activeGroup === "vitamin_c" ||
          ing.activeGroup === "niacinamide" ||
          ing.activeGroup === "tranexamic_acid" ||
          ing.activeGroup === "aha")) ||
      ((profile?.concerns.includes("barrier_damage") ||
        profile?.concerns.includes("dehydration") ||
        profile?.skinType === "dry") &&
        (ing.activeGroup === "humectant" ||
          ing.activeGroup === "emollient" ||
          ing.activeGroup === "soothing")) ||
      ing.activeGroup === "uv_filter";

    if (isBeneficialMatch) {
      findings.push({
        id: `find-benefit-${item.position}`,
        ingredientId: ing.id,
        rawName: ing.inciName,
        severity: "benefit",
        reasonCode: "PROFILE_GOAL_SYNERGY",
        title: `${ing.viName} — Phù hợp với mục tiêu chăm sóc da của bạn`,
        explanation: `${ing.benefits[0].replace(/\.+$/, "")}. (${ing.evidenceSummary.replace(/\.+$/, "")}.)`,
        position: item.position,
        positionBand,
        section: item.section,
        attenuatedByRinseOff: false,
        ruleId: "RULE_BENEFIT_SYNERGY",
        citations: ing.sources,
      });
    }
  }

  // Determine deterministic Verdict
  const hasAvoid = findings.some((f) => f.severity === "avoid");
  const hasCaution = findings.some((f) => f.severity === "caution");

  let verdict: Verdict;
  if (hasAvoid) {
    verdict = "avoid";
  } else if (items.length === 0 || coverageRatio < 0.5) {
    verdict = "unknown";
  } else if (hasCaution) {
    verdict = "caution";
  } else {
    verdict = "compatible";
  }

  let confidence: ConfidenceLevel;
  if (items.length >= 3 && coverageRatio >= 0.8) {
    confidence = "high";
  } else if (items.length >= 1 && coverageRatio >= 0.5) {
    confidence = "medium";
  } else {
    confidence = "low";
  }

  const now = new Date().toISOString();
  const formulaVersion = input.formulaVersion ?? "1.0.0";
  const profileSnapshotHash = computeProfileSnapshotHash(profile);
  const aiExplanation = buildDeterministicTemplateExplanation(
    input.productName,
    verdict,
    input.applicationType,
    findings,
    missingData,
    coverageRatio,
    profile,
  );

  return {
    id: generateUuidV7(),
    scanId: input.scanId ?? generateUuidV7(),
    productId: input.productId,
    productName: input.productName,
    brand: input.brand,
    applicationType: input.applicationType,
    rawInciText: input.rawInciText,
    resolvedIngredients: items,
    verdict,
    confidence,
    coverageRatio,
    findings,
    missingData,
    ruleVersion: CURRENT_RULE_VERSION,
    formulaVersion,
    profileSnapshotHash,
    aiExplanation,
    explanationMode: "fallback_template",
    disclaimer: MEDICAL_DISCLAIMER_VI,
    createdAt: now,
    updatedAt: now,
    syncStatus: "local_only",
  };
}

export function isAnalysisStale(
  snapshot: AnalysisSnapshot,
  currentProfile: SkinProfile | null,
  latestProductFormulaVersion?: string,
): { isStale: boolean; reasons: string[] } {
  const reasons: string[] = [];

  if (snapshot.ruleVersion !== CURRENT_RULE_VERSION) {
    reasons.push(
      `Phiên bản Rule Engine đã nâng cấp (${snapshot.ruleVersion} → ${CURRENT_RULE_VERSION}).`,
    );
  }

  const currentProfileHash = computeProfileSnapshotHash(currentProfile);
  if (snapshot.profileSnapshotHash !== currentProfileHash) {
    reasons.push(
      "Hồ sơ da cá nhân hoặc danh sách Dị ứng/Watchlist của bạn đã thay đổi kể từ lần phân tích này.",
    );
  }

  if (
    latestProductFormulaVersion &&
    snapshot.formulaVersion !== latestProductFormulaVersion
  ) {
    reasons.push(
      `Công thức sản phẩm đã có bản cập nhật mới (${snapshot.formulaVersion} → ${latestProductFormulaVersion}).`,
    );
  }

  return {
    isStale: reasons.length > 0,
    reasons,
  };
}
