import type { SkinProfile } from "@/types/domain";

export interface SamplePersona {
  id: string;
  labelVi: string;
  labelEn: string;
  badgeVi: string;
  badgeEn: string;
  summaryVi: string;
  summaryEn: string;
  profile: SkinProfile;
}

export const SAMPLE_PERSONAS: SamplePersona[] = [
  {
    id: "persona-beginner",
    labelVi: "Persona A — Người mới (Da dầu mụn)",
    labelEn: "Persona A — Skincare Beginner (Oily & Acne-Prone)",
    badgeVi: "Người mới bắt đầu",
    badgeEn: "Beginner",
    summaryVi:
      "Da dầu dễ bít tắc vùng chữ T, mới tập đọc bảng thành phần, muốn chu trình tối giản giảm mụn ẩn.",
    summaryEn:
      "Oily T-zone prone to clogged pores, new to reading INCI labels, wants a simple blemish-control routine.",
    profile: {
      id: "019363a0-0001-7000-8000-000000000001",
      personaId: "persona-beginner",
      displayName: "Minh Anh (Gen Z Beginner)",
      skinType: "oily",
      sensitivityLevel: "low",
      concerns: ["acne", "pores"],
      allergies: [],
      watchlistIngredientIds: ["ing-cocos-nucifera-oil", "ing-isopropyl-myristate"],
      goals: ["Kiểm soát dầu thừa", "Giảm mụn ẩn và thu nhỏ lỗ chân lông"],
      experienceLevel: "beginner",
      consentAcceptedAt: "2026-11-26T00:00:00.000Z",
      updatedAt: "2026-11-26T00:00:00.000Z",
      syncStatus: "local_only",
    },
  },
  {
    id: "persona-enthusiast",
    labelVi: "Persona B — Skincare Enthusiast (Nhiều hoạt chất)",
    labelEn: "Persona B — Skincare Enthusiast (Multi-Active User)",
    badgeVi: "Dùng nhiều Active",
    badgeEn: "Enthusiast",
    summaryVi:
      "Da hỗn hợp, đã quen dùng BHA, Vitamin C và Retinol; quan tâm kiểm tra xung đột routine sáng/tối.",
    summaryEn:
      "Combination skin experienced with BHA, Vitamin C, and Retinol; focused on checking AM/PM routine conflicts.",
    profile: {
      id: "019363a0-0002-7000-8000-000000000002",
      personaId: "persona-enthusiast",
      displayName: "Khánh Linh (Active Enthusiast)",
      skinType: "combination",
      sensitivityLevel: "medium",
      concerns: ["hyperpigmentation", "aging", "dullness"],
      allergies: [
        {
          id: "allergy-bpo-self",
          ingredientName: "Benzoyl Peroxide",
          matchedIngredientId: "ing-benzoyl-peroxide",
          certainty: "self_reported",
        },
      ],
      watchlistIngredientIds: ["ing-sodium-lauryl-sulfate"],
      goals: ["Làm sáng vết thâm mụn", "Tối ưu kết hợp Vitamin C sáng & Retinol tối"],
      experienceLevel: "enthusiast",
      consentAcceptedAt: "2026-11-26T00:00:00.000Z",
      updatedAt: "2026-11-26T00:00:00.000Z",
      syncStatus: "local_only",
    },
  },
  {
    id: "persona-sensitive",
    labelVi: "Persona C — Da nhạy cảm (Dị ứng Hương liệu & Cồn khô)",
    labelEn: "Persona C — Sensitive Skin (Fragrance & Alcohol Allergy)",
    badgeVi: "Da nhạy cảm / Dị ứng",
    badgeEn: "Sensitive Skin",
    summaryVi:
      "Da khô nhạy cảm, có tiền sử viêm da tiếp xúc với Hương liệu (Parfum) và cần tránh Cồn khô, MIT.",
    summaryEn:
      "Dry sensitive skin with confirmed contact allergy to Fragrance (Parfum) and watchlist for Alcohol Denat. & MIT.",
    profile: {
      id: "019363a0-0003-7000-8000-000000000003",
      personaId: "persona-sensitive",
      displayName: "Thảo Vy (Sensitive Skin)",
      skinType: "dry",
      sensitivityLevel: "high",
      concerns: ["redness", "barrier_damage", "dehydration"],
      allergies: [
        {
          id: "allergy-parfum-confirmed",
          ingredientName: "Parfum",
          matchedIngredientId: "ing-parfum",
          certainty: "confirmed",
        },
        {
          id: "allergy-limonene-confirmed",
          ingredientName: "Limonene",
          matchedIngredientId: "ing-limonene",
          certainty: "confirmed",
        },
      ],
      watchlistIngredientIds: [
        "ing-alcohol-denat",
        "ing-methylisothiazolinone",
        "ing-sodium-lauryl-sulfate",
      ],
      goals: ["Phục hồi màng bảo vệ da", "Tránh tuyệt đối hương liệu và chất bảo quản gây kích ứng"],
      experienceLevel: "intermediate",
      consentAcceptedAt: "2026-11-26T00:00:00.000Z",
      updatedAt: "2026-11-26T00:00:00.000Z",
      syncStatus: "local_only",
    },
  },
];
