export interface TourStepDef {
  id: string;
  targetSelectors: string[];
  badgeVi: string;
  badgeEn: string;
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
  tipVi?: string;
  tipEn?: string;
  ctaLabelVi?: string;
  ctaLabelEn?: string;
  ctaHref?: string;
  isDone?: boolean;
  icon: "compass" | "scan" | "routine" | "book" | "scales" | "question";
}

interface HomeTourFlags {
  hasProfile: boolean;
  hasAnalysis: boolean;
  hasRoutine: boolean;
}

type UnnumberedStep = Omit<TourStepDef, "badgeVi" | "badgeEn"> & {
  badgeLabelVi: string;
  badgeLabelEn: string;
};

function surveyStep(): UnnumberedStep {
  return {
    id: "home-survey",
    targetSelectors: ['[data-tour="home-primary-cta"]'],
    badgeLabelVi: "Khởi đầu",
    badgeLabelEn: "Start Here",
    titleVi: "Trước tiên, lập hồ sơ da chỉ với 4 chạm",
    titleEn: "Start with the 4-tap Skin Profile",
    bodyVi:
      "Chọn nhanh 4 câu hỏi trực quan (~20 giây): độ dầu, độ nhạy cảm, mục tiêu da và chất từng dị ứng — để web biết chất nào hợp hay dễ kích ứng với riêng bạn.",
    bodyEn:
      "Tap 4 visual cards (~20s) about oiliness, sensitivity, and trigger ingredients so SafeLytic scores every bottle specifically for you.",
    tipVi: "Không cần đăng ký tài khoản — lưu ngay tại trình duyệt của bạn.",
    tipEn: "No sign-up required — saved privately in your browser.",
    ctaLabelVi: "Làm khảo sát 4 chạm",
    ctaLabelEn: "Start 4-Tap Quiz",
    ctaHref: "/onboarding",
    isDone: false,
    icon: "compass",
  };
}

function scanStep(hasAnalysis: boolean): UnnumberedStep {
  return {
    id: "home-scan",
    targetSelectors: [
      '[data-tour="home-scanner"]',
      '[data-tour="home-scan-cta"]',
      '[data-tour="nav-scan"]',
      '[data-tour="mobile-nav-scan"]',
    ],
    badgeLabelVi: "Quét sản phẩm",
    badgeLabelEn: "Scan Any Label",
    titleVi: "Quét sản phẩm bạn đang cầm trên tay",
    titleEn: "Scan the product in your hand",
    bodyVi:
      "Đang cầm sản phẩm trên tay? Chạm vào khung quét để chụp ảnh, nhập mã vạch hoặc dán bảng thành phần, rồi xem sản phẩm có hợp da bạn không.",
    bodyEn:
      "Holding a product? Tap the scanner to take a photo, enter a barcode or paste the ingredient list, then see whether it suits your skin.",
    tipVi: hasAnalysis
      ? "Bạn đã có kết quả phân tích trong lịch sử ✓"
      : "Có thể thử ngay với ảnh nhãn có sẵn trên trang Quét.",
    tipEn: hasAnalysis
      ? "Analysis history detected ✓"
      : "Sample formulas are also available on the Scan page.",
    ctaLabelVi: "Mở trình quét",
    ctaLabelEn: "Open Scanner",
    ctaHref: "/scan",
    isDone: hasAnalysis,
    icon: "scan",
  };
}

function matchesStep(): UnnumberedStep {
  return {
    id: "home-matches",
    targetSelectors: ['[data-tour="home-primary-cta"]'],
    badgeLabelVi: "Gợi ý hợp da",
    badgeLabelEn: "Your Matches",
    titleVi: "Xem sản phẩm hợp da bạn",
    titleEn: "Browse products that suit your skin",
    bodyVi:
      "SafeLytic đã nhớ độ dầu, mức nhạy cảm và mục tiêu da của bạn. Bấm nút đang sáng lên để xem ngay danh sách sản phẩm khớp nhất.",
    bodyEn:
      "SafeLytic remembers your oil response, sensitivity, and goals. Click the highlighted button to jump straight to compatible picks.",
    tipVi: "Bạn đã hoàn tất bước khảo sát ✓",
    tipEn: "Survey completed ✓",
    ctaLabelVi: "Xem gợi ý hợp da",
    ctaLabelEn: "View Matches",
    ctaHref: "/discover?fit=compatible",
    isDone: true,
    icon: "compass",
  };
}

function searchStep(): UnnumberedStep {
  return {
    id: "home-search",
    targetSelectors: ['[data-tour="home-search"]'],
    badgeLabelVi: "Tra cứu nhanh",
    badgeLabelEn: "Quick Search",
    titleVi: "Tìm ngay theo tên sản phẩm hoặc hoạt chất",
    titleEn: "Search any product or ingredient instantly",
    bodyVi:
      "Gõ tên quen thuộc như La Roche-Posay, Klairs, B5, Niacinamide hay Retinol vào thanh gạch chân đang được soi sáng rồi nhấn Enter.",
    bodyEn:
      "Type a brand, product name, or active ingredient right into this underlined bar and hit Enter.",
    icon: "book",
  };
}

function navStep(hasRoutine: boolean): UnnumberedStep {
  return {
    id: "home-nav",
    targetSelectors: ['[data-tour="nav-discover"]', '[data-tour="mobile-nav-discover"]'],
    badgeLabelVi: "Khám phá & So sánh",
    badgeLabelEn: "Discover & Routine",
    titleVi: "Lọc không cồn, so sánh 2–3 lọ và soi xung đột Routine",
    titleEn: "Free-From filters, side-by-side Compare & Routine",
    bodyVi:
      "Vào Khám phá để lọc Không cồn/Hương liệu, bấm biểu tượng Cái cân để đối chiếu 2–3 sản phẩm, hoặc sang Routine để kiểm tra Sáng/Tối xem hoạt chất có kỵ nhau không.",
    bodyEn:
      "Browse Free-From filters in Discover, compare up to 3 bottles side by side, and check AM/PM active clashes in Routine.",
    tipVi: hasRoutine
      ? "Bạn đã có bước trong Routine ✓"
      : "Routine tự bắt cặp kỵ nhau như BHA + Retinol.",
    tipEn: hasRoutine
      ? "Routine steps active ✓"
      : "Routine flags harsh pairs like BHA + Retinoids automatically.",
    ctaLabelVi: "Đi tới Khám phá",
    ctaLabelEn: "Open Discover",
    ctaHref: "/discover",
    isDone: hasRoutine,
    icon: "scales",
  };
}

function helpStep(total: number): UnnumberedStep {
  return {
    id: "home-help",
    targetSelectors: ['[data-tour="header-guide-trigger"]'],
    badgeLabelVi: "Luôn ở đây",
    badgeLabelEn: "Contextual Help",
    titleVi: "Bấm nút (?) ở đây bất cứ khi nào cần chỉ lại",
    titleEn: "Tap (?) anytime on any page",
    bodyVi:
      "Khi bạn sang Khám phá, Máy quét, Routine hay Hồ sơ, chỉ cần chạm vào biểu tượng (?) đang phát sáng này — đèn spotlight sẽ hướng dẫn đúng từng nút trên trang đó.",
    bodyEn:
      "Whenever you visit Discover, Scan, Routine, or Profile, tap this (?) button to spotlight the exact controls on that screen.",
    tipVi: `Hoàn tất ${total}/${total} bước — chúc bạn chọn được sản phẩm êm ái cho làn da!`,
    tipEn: `All ${total} steps covered — enjoy safer, clearer skincare!`,
    icon: "question",
  };
}

export function buildHomeTourSteps({
  hasProfile,
  hasAnalysis,
  hasRoutine,
}: HomeTourFlags): TourStepDef[] {
  const total = 5;
  const unnumbered = [
    hasProfile ? scanStep(hasAnalysis) : surveyStep(),
    hasProfile ? matchesStep() : scanStep(hasAnalysis),
    searchStep(),
    navStep(hasRoutine),
    helpStep(total),
  ];

  return unnumbered.map(({ badgeLabelVi, badgeLabelEn, ...step }, index) => ({
    ...step,
    badgeVi: `Bước ${index + 1} · ${badgeLabelVi}`,
    badgeEn: `Step ${index + 1} · ${badgeLabelEn}`,
  }));
}
