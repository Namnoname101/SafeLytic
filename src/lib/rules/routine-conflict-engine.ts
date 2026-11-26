import { INGREDIENT_BY_ID } from "@/lib/data/ingredients";
import { PRODUCT_BY_ID } from "@/lib/data/products";
import {
  normalizeInciKey,
  parseAndResolveInciList,
} from "@/lib/rules/inci-normalizer";
import type {
  ActiveGroup,
  Ingredient,
  RoutineConflictItem,
  RoutinePeriod,
  RoutineState,
  RoutineStep,
  SkinProfile,
} from "@/types/domain";

interface StepResolvedContext {
  step: RoutineStep;
  label: string;
  applicationType: "leave_on" | "rinse_off";
  ingredients: Ingredient[];
  activeGroups: Set<ActiveGroup>;
}

function resolveStepContext(step: RoutineStep): StepResolvedContext {
  const catalogProduct = step.productId
    ? PRODUCT_BY_ID.get(step.productId)
    : undefined;

  const label = catalogProduct
    ? `${catalogProduct.brand} ${catalogProduct.name}`
    : step.customProductName || "Sản phẩm tự nhập";

  const applicationType = catalogProduct
    ? catalogProduct.applicationType
    : step.applicationType;

  const formulaItems = catalogProduct
    ? catalogProduct.ingredients
    : step.customInciText
      ? parseAndResolveInciList(step.customInciText).items
      : [];

  const ingredients: Ingredient[] = [];
  const activeGroups = new Set<ActiveGroup>();

  for (const item of formulaItems) {
    if (!item.matchedIngredientId) continue;
    const ing = INGREDIENT_BY_ID.get(item.matchedIngredientId);
    if (ing) {
      ingredients.push(ing);
      activeGroups.add(ing.activeGroup);
    }
  }

  return {
    step,
    label,
    applicationType,
    ingredients,
    activeGroups,
  };
}

function haveOverlappingDays(a: RoutineStep, b: RoutineStep): boolean {
  if (a.frequency === "daily" || b.frequency === "daily") return true;
  if (a.daysOfWeek.length === 0 || b.daysOfWeek.length === 0) return true;
  return a.daysOfWeek.some((d) => b.daysOfWeek.includes(d));
}

const POTENT_DUPLICATION_GROUPS: Array<{
  group: ActiveGroup;
  labelVi: string;
}> = [
  { group: "retinoid", labelVi: "Retinoid (Retinol / Retinal)" },
  { group: "bha", labelVi: "BHA (Salicylic Acid / LHA)" },
  { group: "aha", labelVi: "AHA (Glycolic / Lactic / Mandelic Acid)" },
  { group: "benzoyl_peroxide", labelVi: "Benzoyl Peroxide (BPO)" },
];

export function evaluateRoutineConflicts(
  routine: RoutineState,
  profile: SkinProfile | null,
): RoutineConflictItem[] {
  const conflicts: RoutineConflictItem[] = [];

  const morningCtx = routine.morning.map(resolveStepContext);
  const eveningCtx = routine.evening.map(resolveStepContext);
  const allCtx = [...morningCtx, ...eveningCtx];

  // 1. Allergy & Watchlist Sweep across all routine steps
  if (profile) {
    for (const ctx of allCtx) {
      for (const ing of ctx.ingredients) {
        const allergyHit = profile.allergies.find(
          (al) =>
            al.matchedIngredientId === ing.id ||
            normalizeInciKey(al.ingredientName) ===
              normalizeInciKey(ing.inciName),
        );
        if (allergyHit) {
          conflicts.push({
            id: `conflict-allergy-${ctx.step.id}-${ing.id}`,
            type: "allergy_match",
            severity: allergyHit.certainty === "confirmed" ? "high" : "moderate",
            period: ctx.step.period,
            title: `Phát hiện chất dị ứng (${ing.inciName}) trong ${ctx.label}`,
            explanation: `Bước ${ctx.step.period === "morning" ? "buổi sáng" : "buổi tối"} "${ctx.label}" có chứa ${ing.inciName} (${ing.viName}) trùng với hồ sơ dị ứng (${allergyHit.certainty === "confirmed" ? "đã xác nhận" : "tự báo cáo"}) của bạn.`,
            stepIds: [ctx.step.id],
            ingredientNames: [ing.inciName],
            recommendation:
              allergyHit.certainty === "confirmed"
                ? "Khuyến nghị loại bỏ sản phẩm này khỏi chu trình để tránh viêm da tiếp xúc."
                : "Theo dõi kỹ phản ứng của da hoặc tạm ngưng nếu có dấu hiệu đỏ rát.",
          });
        } else if (profile.watchlistIngredientIds.includes(ing.id)) {
          conflicts.push({
            id: `conflict-watchlist-${ctx.step.id}-${ing.id}`,
            type: "watchlist_match",
            severity: "moderate",
            period: ctx.step.period,
            title: `Chứa thành phần trong Watchlist (${ing.inciName})`,
            explanation: `"${ctx.label}" chứa ${ing.inciName} nằm trong danh sách theo dõi/cần tránh cá nhân của bạn.`,
            stepIds: [ctx.step.id],
            ingredientNames: [ing.inciName],
            recommendation:
              "Cân nhắc thay thế bằng sản phẩm không chứa thành phần này nếu da bạn dễ kích ứng.",
          });
        }
      }
    }
  }

  // 2. Per-period checks: Active Group Duplication & Same-Session Layering
  const checkPeriodSession = (
    period: RoutinePeriod,
    contexts: StepResolvedContext[],
  ) => {
    const leaveOnContexts = contexts.filter(
      (c) => c.applicationType === "leave_on",
    );

    // 2a. Active group duplication in same session
    for (const { group, labelVi } of POTENT_DUPLICATION_GROUPS) {
      const matchingSteps = leaveOnContexts.filter((c) =>
        c.activeGroups.has(group),
      );
      if (matchingSteps.length >= 2) {
        conflicts.push({
          id: `conflict-dup-${period}-${group}`,
          type: "active_duplication",
          severity: "moderate",
          period,
          title: `Trùng lặp nhóm hoạt chất ${labelVi} trong cùng buổi ${period === "morning" ? "sáng" : "tối"}`,
          explanation: `Bạn đang xếp ${matchingSteps.length} sản phẩm lưu trên da cùng chứa ${labelVi} (${matchingSteps.map((m) => m.label).join(" + ")}) vào chung một buổi. Việc cộng dồn nồng độ dễ gây quá tải hàng rào bảo vệ da.`,
          stepIds: matchingSteps.map((m) => m.step.id),
          ingredientNames: [labelVi],
          recommendation:
            "Chỉ nên giữ 1 sản phẩm chủ đạo thuộc nhóm hoạt chất này trong một buổi hoặc chuyển sang dùng luân phiên cách ngày.",
        });
      }
    }

    // 2b. Pairwise same-session layering conflicts (when days overlap)
    for (let i = 0; i < leaveOnContexts.length; i++) {
      for (let j = i + 1; j < leaveOnContexts.length; j++) {
        const a = leaveOnContexts[i];
        const b = leaveOnContexts[j];

        if (!haveOverlappingDays(a.step, b.step)) {
          conflicts.push({
            id: `smart-alternate-${period}-${a.step.id}-${b.step.id}`,
            type: "smart_split",
            severity: "info",
            period,
            title: "Lịch dùng luân phiên cách ngày hợp lý (Skin Cycling)",
            explanation: `"${a.label}" và "${b.label}" được xếp khác ngày trong tuần nên không gây xung đột chồng lớp.`,
            stepIds: [a.step.id, b.step.id],
            ingredientNames: [],
            recommendation: "Tiếp tục duy trì lịch dùng cách ngày và dưỡng ẩm phục hồi đầy đủ.",
          });
          continue;
        }

        const hasPair = (g1: ActiveGroup, g2: ActiveGroup) =>
          (a.activeGroups.has(g1) && b.activeGroups.has(g2)) ||
          (a.activeGroups.has(g2) && b.activeGroups.has(g1));

        // Retinoid + Benzoyl Peroxide
        if (hasPair("retinoid", "benzoyl_peroxide")) {
          conflicts.push({
            id: `conflict-layer-ret-bpo-${period}-${a.step.id}-${b.step.id}`,
            type: "same_session_layering",
            severity: "high",
            period,
            title: "Xung đột chồng lớp: Retinoid + Benzoyl Peroxide cùng buổi",
            explanation: `Thoa chung "${a.label}" và "${b.label}" trong cùng một buổi có thể làm oxy hóa giảm hiệu lực của Retinol và gây khô rát, bong tróc mạnh.`,
            stepIds: [a.step.id, b.step.id],
            ingredientNames: ["Retinoid", "Benzoyl Peroxide"],
            recommendation:
              "Tách Benzoyl Peroxide sang buổi sáng (hoặc chấm điểm mụn cách buổi) và chỉ dùng Retinol vào buổi tối.",
          });
        }

        // Retinoid + AHA / BHA
        if (hasPair("retinoid", "aha") || hasPair("retinoid", "bha")) {
          conflicts.push({
            id: `conflict-layer-ret-acid-${period}-${a.step.id}-${b.step.id}`,
            type: "same_session_layering",
            severity: "high",
            period,
            title: "Nguy cơ kích ứng tích lũy: Retinoid + Acid tẩy tế bào chết (AHA/BHA) cùng buổi",
            explanation: `Kết hợp "${a.label}" và "${b.label}" trong cùng một buổi ${period === "morning" ? "sáng" : "tối"} làm tăng nguy cơ tổn thương hàng rào ẩm, đỏ rát và bong tróc.`,
            stepIds: [a.step.id, b.step.id],
            ingredientNames: ["Retinoid", "AHA / BHA"],
            recommendation:
              "Áp dụng Skin Cycling: dùng AHA/BHA vào tối thứ 2–5 và dùng Retinoid vào tối thứ 3–6, không bôi chồng trong cùng một đêm.",
          });
        }

        // Pure Vitamin C (L-AA) + AHA/BHA or Retinoid in same session
        const hasPureVitC = (ctx: StepResolvedContext) =>
          ctx.ingredients.some((ing) => ing.id === "ing-ascorbic-acid");

        if (
          (hasPureVitC(a) &&
            (b.activeGroups.has("aha") ||
              b.activeGroups.has("bha") ||
              b.activeGroups.has("retinoid"))) ||
          (hasPureVitC(b) &&
            (a.activeGroups.has("aha") ||
              a.activeGroups.has("bha") ||
              a.activeGroups.has("retinoid")))
        ) {
          conflicts.push({
            id: `conflict-layer-vitc-${period}-${a.step.id}-${b.step.id}`,
            type: "same_session_layering",
            severity: "moderate",
            period,
            title: "Cần cân nhắc khi layer Vitamin C nguyên chất (L-AA) cùng Acid / Retinoid",
            explanation: `"${a.label}" và "${b.label}" dùng chung một buổi có thể gây châm chích do chênh lệch pH và tải lượng hoạt chất cao.`,
            stepIds: [a.step.id, b.step.id],
            ingredientNames: ["Ascorbic Acid (Vitamin C)", "AHA / BHA / Retinoid"],
            recommendation:
              "Chuyển Vitamin C sang buổi sáng (tăng hiệu quả chống oxy hóa dưới kem chống nắng) và giữ Acid/Retinoid ở buổi tối.",
          });
        }
      }
    }
  };

  checkPeriodSession("morning", morningCtx);
  checkPeriodSession("evening", eveningCtx);

  // 3. Cross-period Smart Split Recognition (AM Vitamin C / Acid vs PM Retinoid)
  const amLeaveOn = morningCtx.filter((c) => c.applicationType === "leave_on");
  const pmLeaveOn = eveningCtx.filter((c) => c.applicationType === "leave_on");

  const amVitCSteps = amLeaveOn.filter((c) => c.activeGroups.has("vitamin_c"));
  const pmRetinoidSteps = pmLeaveOn.filter((c) =>
    c.activeGroups.has("retinoid"),
  );

  if (amVitCSteps.length > 0 && pmRetinoidSteps.length > 0) {
    conflicts.push({
      id: "smart-split-am-vitc-pm-retinoid",
      type: "smart_split",
      severity: "info",
      period: "cross_period",
      title: "Phân bổ Sáng / Tối khoa học: Vitamin C (Sáng) + Retinoid (Tối)",
      explanation: `Bạn đang tách "${amVitCSteps[0].label}" vào buổi sáng và "${pmRetinoidSteps[0].label}" vào buổi tối. Đây là cách phối hợp chuẩn da liễu giúp chống oxy hóa ban ngày và tái tạo da ban đêm mà KHÔNG gây xung đột hoạt chất.`,
      stepIds: [amVitCSteps[0].step.id, pmRetinoidSteps[0].step.id],
      ingredientNames: ["Vitamin C (AM)", "Retinoid (PM)"],
      recommendation:
        "Luôn bôi đủ kem chống nắng SPF50+ vào buổi sáng sau bước Vitamin C.",
    });
  }

  return conflicts;
}
