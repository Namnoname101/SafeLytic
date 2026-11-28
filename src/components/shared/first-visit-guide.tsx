"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Aperture,
  ArrowUpRight,
  BookOpen,
  CalendarBlank,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Compass,
  Minus,
  Question,
  Scales,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";

import { EASE_ATELIER } from "@/components/shared/motion-primitives";
import { useSafeLyticData } from "@/hooks/use-safelytic-data";
import { useT } from "@/lib/i18n/use-t";
import { useGuestModeFlag } from "@/lib/storage/onboarding-flags";
import { cn } from "@/lib/utils";

const GUIDE_STORAGE_KEY = "safelytic_beginner_guide_v1";
const GUIDE_SYNC_EVENT = "safelytic:guide-sync";

interface GuideStoreState {
  dismissed: boolean;
  minimized: boolean;
  activeStep: number;
  targetRoute: string;
}

const DEFAULT_GUIDE_STATE: GuideStoreState = {
  dismissed: false,
  minimized: false,
  activeStep: 0,
  targetRoute: "/",
};

const SSR_GUIDE_SNAPSHOT = JSON.stringify(DEFAULT_GUIDE_STATE);

function subscribeGuideStore(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onChange = () => onStoreChange();
  window.addEventListener("storage", onChange);
  window.addEventListener(GUIDE_SYNC_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(GUIDE_SYNC_EVENT, onChange);
  };
}

function getGuideSnapshot(): string {
  if (typeof window === "undefined") {
    return SSR_GUIDE_SNAPSHOT;
  }
  try {
    const raw = window.localStorage.getItem(GUIDE_STORAGE_KEY);
    return raw ?? SSR_GUIDE_SNAPSHOT;
  } catch {
    return SSR_GUIDE_SNAPSHOT;
  }
}

function getServerGuideSnapshot(): string {
  return SSR_GUIDE_SNAPSHOT;
}

function parseGuideState(raw: string): GuideStoreState {
  try {
    const parsed = JSON.parse(raw) as Partial<GuideStoreState>;
    return {
      dismissed: Boolean(parsed.dismissed),
      minimized: Boolean(parsed.minimized),
      activeStep:
        typeof parsed.activeStep === "number" && parsed.activeStep >= 0
          ? parsed.activeStep
          : 0,
      targetRoute:
        typeof parsed.targetRoute === "string" && parsed.targetRoute.startsWith("/")
          ? parsed.targetRoute
          : "/",
    };
  } catch {
    return DEFAULT_GUIDE_STATE;
  }
}

function writeGuideState(next: GuideStoreState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(GUIDE_SYNC_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Re-opens or starts the contextual Spotlight Cutout Tour from anywhere
 * (e.g. header `?` button or footer trigger). Defaults to current pathname.
 */
export function openBeginnerGuide(step = 0, route?: string) {
  const currentPath =
    route ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  writeGuideState({
    dismissed: false,
    minimized: false,
    activeStep: step,
    targetRoute: currentPath || "/",
  });
}

function minimizeBeginnerGuide(step: number, targetRoute: string) {
  writeGuideState({
    dismissed: false,
    minimized: true,
    activeStep: step,
    targetRoute,
  });
}

interface TourStepDef {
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

interface MeasuredBox {
  top: number;
  left: number;
  width: number;
  height: number;
  vw: number;
  vh: number;
}

function matchesTourRoute(pathname: string, targetRoute: string): boolean {
  if (pathname === targetRoute) return true;
  if (targetRoute.startsWith("/analysis/") && pathname.startsWith("/analysis/")) {
    return true;
  }
  return false;
}

function findVisibleTarget(selectors: string[]): HTMLElement | null {
  if (typeof document === "undefined") return null;
  for (const selector of selectors) {
    const candidates = document.querySelectorAll<HTMLElement>(selector);
    for (const el of candidates) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return el;
      }
    }
  }
  return null;
}

function renderStepIcon(icon: TourStepDef["icon"]) {
  const cls = "size-4 shrink-0 text-primary";
  switch (icon) {
    case "compass":
      return <Compass className={cls} weight="regular" aria-hidden="true" />;
    case "scan":
      return <Aperture className={cls} weight="regular" aria-hidden="true" />;
    case "routine":
      return <CalendarBlank className={cls} weight="regular" aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} weight="regular" aria-hidden="true" />;
    case "scales":
      return <Scales className={cls} weight="regular" aria-hidden="true" />;
    case "question":
      return <Question className={cls} weight="regular" aria-hidden="true" />;
  }
}

export function FirstVisitGuide() {
  const pathname = usePathname();
  const { locale } = useT();
  const isEn = locale === "en";
  const { profile, analyses, routine, loading } = useSafeLyticData();
  const isGuestMode = useGuestModeFlag();

  const rawSnapshot = useSyncExternalStore(
    subscribeGuideStore,
    getGuideSnapshot,
    getServerGuideSnapshot,
  );
  const store = useMemo(() => parseGuideState(rawSnapshot), [rawSnapshot]);

  const hasProfile = Boolean(profile);
  const hasAnalysis = analyses.length > 0;
  const hasRoutine = Boolean(
    routine && routine.morning.length + routine.evening.length > 0,
  );

  // Context-aware spotlight sequence for the active route
  const steps: TourStepDef[] = useMemo(() => {
    if (pathname === "/onboarding") {
      return [
        {
          id: "onboarding-quiz",
          targetSelectors: ['[data-tour="onboarding-quiz-grid"]'],
          badgeVi: "Khảo sát 4 chạm",
          badgeEn: "4-Tap Quiz",
          titleVi: "Chạm chọn mô tả giống làn da bạn nhất",
          titleEn: "Tap the card matching your skin",
          bodyVi:
            "Không cần gõ dài dòng — mỗi câu chỉ cần chạm 1 thẻ, hệ thống sẽ tự chuyển sang bước tiếp theo để tính chất hợp và kỵ riêng cho bạn.",
          bodyEn:
            "Just tap one visual card per question — the quiz advances automatically and builds your formula tolerance baseline.",
          tipVi: "Hoàn thành trong ~20 giây, chỉ lưu trên trình duyệt của bạn.",
          tipEn: "Takes ~20 seconds and stays local in your browser.",
          isDone: hasProfile,
          icon: "compass",
        },
        {
          id: "onboarding-help",
          targetSelectors: ['[data-tour="header-guide-trigger"]'],
          badgeVi: "Trợ giúp nhanh",
          badgeEn: "Quick Help",
          titleVi: "Cần sửa lại hoặc đổi ngôn ngữ?",
          titleEn: "Reopen guide anytime",
          bodyVi:
            "Sau khi hoàn tất, bạn luôn có thể bấm dấu hỏi (?) hoặc vào mục Hồ sơ để cập nhật loại da và danh sách chất dị ứng bất kỳ lúc nào.",
          bodyEn:
            "Once finished, click (?) or visit Profile anytime to tweak skin traits or allergy exclusions.",
          icon: "question",
        },
      ];
    }

    if (pathname === "/discover") {
      return [
        {
          id: "discover-search",
          targetSelectors: ['[data-tour="discover-search"]'],
          badgeVi: "Tìm sản phẩm",
          badgeEn: "Find Formulas",
          titleVi: "Gõ tên hãng, kem dưỡng hoặc hoạt chất",
          titleEn: "Search brands, products, or actives",
          bodyVi:
            "Nhập nhanh tên bất kỳ (ví dụ: La Roche-Posay, B5, Niacinamide) để lọc ngay danh sách hơn 50 sản phẩm đã phân tích sẵn INCI.",
          bodyEn:
            "Type any brand, product, or active ingredient to filter pre-parsed INCI entries immediately.",
          icon: "compass",
        },
        {
          id: "discover-freefrom",
          targetSelectors: ['[data-tour="discover-freefrom"]'],
          badgeVi: "Lọc dị ứng 1 chạm",
          badgeEn: "1-Tap Free-From",
          titleVi: "Loại bỏ ngay chất da bạn kỵ",
          titleEn: "Exclude irritants in one tap",
          bodyVi:
            "Chạm chọn Không cồn khô, Không hương liệu, Không Parabens hoặc Không Silicone — web chỉ giữ lại các công thức sạch hơn cho bạn.",
          bodyEn:
            "Toggle Alcohol-Free, Fragrance-Free, Paraben-Free, or Silicone-Free to surface safer options fast.",
          icon: "scales",
        },
        {
          id: "discover-card",
          targetSelectors: ['[data-tour="discover-first-card"]'],
          badgeVi: "Thao tác trên thẻ",
          badgeEn: "Card Actions",
          titleVi: "Lưu ❤️, So sánh ⚖️ hoặc chạm để soi INCI",
          titleEn: "Save ❤️, Compare ⚖️, or Inspect",
          bodyVi:
            "Nút trái tim để lưu vào Hồ sơ, nút cái cân để chọn 2–3 lọ đem ra bàn So sánh đối chiếu từng chất, hoặc bấm thẳng vào thẻ để đọc giải thích chi tiết.",
          bodyEn:
            "Bookmark favorites, pin up to 3 items into side-by-side Compare, or tap the card for full ingredient verdicts.",
          icon: "book",
        },
      ];
    }

    if (pathname === "/scan") {
      return [
        {
          id: "scan-viewfinder",
          targetSelectors: ['[data-tour="scan-viewfinder"]'],
          badgeVi: "Quét nhãn / Ảnh",
          badgeEn: "Optical Scanner",
          titleVi: "Tải ảnh lọ mỹ phẩm, mã vạch hoặc bảng INCI",
          titleEn: "Upload a bottle photo or label",
          bodyVi:
            "Đưa camera hoặc chọn ảnh mặt sau có dòng Ingredients rõ chữ. SafeLytic tự xóa tọa độ GPS khỏi ảnh (EXIF strip) ngay trên máy trước khi nhận diện.",
          bodyEn:
            "Select a clear photo of the barcode or Ingredients panel. EXIF location metadata is stripped locally on your device.",
          tipVi: "Hoặc chuyển sang tab Mã vạch / Dán INCI ngay phía trên.",
          tipEn: "You can also switch to the Barcode or Paste INCI tabs above.",
          isDone: hasAnalysis,
          icon: "scan",
        },
        {
          id: "scan-routine-next",
          targetSelectors: ['[data-tour="nav-routine"]', '[data-tour="mobile-nav-routine"]'],
          badgeVi: "Bước tiếp theo",
          badgeEn: "Next Step",
          titleVi: "Xem sản phẩm mới có kỵ đồ đang dùng không",
          titleEn: "Check routine conflicts",
          bodyVi:
            "Sau khi phân tích xong một món mới, vào Routine để ghép chung với đồ Sáng/Tối hiện tại — web tự cảnh báo nếu hai hoạt chất đối chọi nhau.",
          bodyEn:
            "Open Routine after scanning to test if new actives clash with your existing AM/PM steps.",
          icon: "routine",
        },
      ];
    }

    if (pathname.startsWith("/analysis/")) {
      return [
        {
          id: "analysis-verdict",
          targetSelectors: ['[data-tour="analysis-verdict"]'],
          badgeVi: "Đọc kết luận nhanh",
          badgeEn: "Verdict Badge",
          titleVi: "Nhãn 3 màu chấm theo chính hồ sơ da của bạn",
          titleEn: "Color-coded safety verdict",
          bodyVi:
            "Xanh (Phù hợp), Vàng (Cân nhắc — chứa chất có thể hơi khô/châm chích) và Đỏ (Nên tránh — trùng chất dị ứng hoặc nồng độ quá gắt với da bạn).",
          bodyEn:
            "Green (Compatible), Amber (Review sensitivity/drying notes), or Red (Avoid — conflicts with allergies or tolerance).",
          icon: "compass",
        },
        {
          id: "analysis-reaction",
          targetSelectors: ['[data-tour="analysis-reaction"]'],
          badgeVi: "Nhật ký phản ứng",
          badgeEn: "Skin Journal",
          titleVi: "Ghi lại cảm nhận thật sau vài ngày dùng",
          titleEn: "Track real skin feedback",
          bodyVi:
            "Bấm Hợp da / Hơi rát / Ngưng dùng — lần sau gặp lại hoạt chất nghi ngờ, SafeLytic sẽ nhắc bạn kèm lý do đã ghi chép.",
          bodyEn:
            "Log Compatible / Mild Tingling / Stopped Using so future scans remind you what actually worked on your skin.",
          icon: "book",
        },
      ];
    }

    if (pathname === "/routine") {
      return [
        {
          id: "routine-periods",
          targetSelectors: ['[data-tour="routine-periods"]'],
          badgeVi: "Sáng & Tối",
          badgeEn: "AM & PM Split",
          titleVi: "Chuyển giữa chu trình Ban ngày và Ban đêm",
          titleEn: "Switch Morning & Evening steps",
          bodyVi:
            "Tách riêng đồ bôi buổi sáng (như Vitamin C + chống nắng) và buổi tối (như Retinol, AHA/BHA) để kiểm tra chồng chéo dễ dàng.",
          bodyEn:
            "Separate daytime protection from evening treatment steps and tick off completed days.",
          isDone: hasRoutine,
          icon: "routine",
        },
        {
          id: "routine-conflicts",
          targetSelectors: ['[data-tour="routine-conflicts"]'],
          badgeVi: "Cảnh báo xung đột",
          badgeEn: "Conflict Engine",
          titleVi: "Tự bắt cặp hoạt chất kỵ nhau",
          titleEn: "Automatic active-clash detector",
          bodyVi:
            "Mỗi khi bạn thêm món mới vào cùng buổi, hệ thống tự quét ngay xem có cặp dễ gây đỏ rát như BHA + Retinol hay Benzoyl Peroxide dùng chung hay không.",
          bodyEn:
            "Flags risky pairings (like AHA/BHA + Retinoids or Vitamin C + Benzoyl Peroxide) inside the same routine period.",
          icon: "scales",
        },
      ];
    }

    if (pathname === "/profile") {
      return [
        {
          id: "profile-summary",
          targetSelectors: ['[data-tour="profile-summary"]'],
          badgeVi: "Hồ sơ làn da",
          badgeEn: "Your Skin Profile",
          titleVi: "Chỉnh loại da & thêm chất bạn từng dị ứng",
          titleEn: "Edit profile & trigger allergies",
          bodyVi:
            "Bấm Khảo sát lại nếu thời tiết hoặc tình trạng da đổi mùa, và thêm chất từng gây kích ứng ở mục Dị ứng bên dưới để cảnh báo Đỏ tự bật.",
          bodyEn:
            "Retake the quiz as your skin shifts or add confirmed trigger ingredients below for automatic Avoid alerts.",
          isDone: hasProfile,
          icon: "compass",
        },
        {
          id: "profile-privacy",
          targetSelectors: ['[data-tour="profile-privacy"]'],
          badgeVi: "Quyền riêng tư 100%",
          badgeEn: "Local-First Control",
          titleVi: "Xuất file sao lưu JSON hoặc xóa sạch dữ liệu",
          titleEn: "Export backup JSON or wipe clean",
          bodyVi:
            "Mọi thông tin đều chỉ nằm trong trình duyệt máy bạn. Bạn có thể tải bản sao lưu JSON sang máy khác hoặc xóa trắng toàn bộ bất cứ lúc nào.",
          bodyEn:
            "All data stays local in your browser. Export a portable JSON backup or permanently erase everything anytime.",
          icon: "book",
        },
      ];
    }

    // Default Home (`/`) step-by-step tour for brand-new users
    return [
      {
        id: "home-step-1-profile",
        targetSelectors: ['[data-tour="home-primary-cta"]'],
        badgeVi: "Bước 1 · Khởi đầu",
        badgeEn: "Step 1 · Start Here",
        titleVi: hasProfile
          ? "Hồ sơ da của bạn đã sẵn sàng — xem gợi ý hợp da"
          : "Trước tiên, lập hồ sơ da chỉ với 4 chạm",
        titleEn: hasProfile
          ? "Your skin profile is active — browse tailored matches"
          : "Start with the 4-tap Skin Profile",
        bodyVi: hasProfile
          ? "SafeLytic đã nhớ độ dầu, mức nhạy cảm và mục tiêu da của bạn. Bấm nút đang sáng lên để xem ngay danh sách sản phẩm khớp nhất."
          : "Chọn nhanh 4 câu hỏi trực quan (~20 giây): độ dầu, độ nhạy cảm, mục tiêu da và chất từng dị ứng — để web biết chất nào hợp hay dễ kích ứng với riêng bạn.",
        bodyEn: hasProfile
          ? "SafeLytic remembers your oil response, sensitivity, and goals. Click the highlighted button to jump straight to compatible picks."
          : "Tap 4 visual cards (~20s) about oiliness, sensitivity, and trigger ingredients so SafeLytic scores every bottle specifically for you.",
        tipVi: hasProfile
          ? "Bạn đã hoàn tất bước này ✓"
          : "Không cần đăng ký tài khoản — lưu ngay tại trình duyệt của bạn.",
        tipEn: hasProfile
          ? "Completed ✓"
          : "No sign-up required — saved privately in your browser.",
        ctaLabelVi: hasProfile ? "Xem gợi ý hợp da" : "Làm khảo sát 4 chạm",
        ctaLabelEn: hasProfile ? "View Matches" : "Start 4-Tap Quiz",
        ctaHref: hasProfile ? "/discover?fit=compatible" : "/onboarding",
        isDone: hasProfile,
        icon: "compass",
      },
      {
        id: "home-step-2-scan",
        targetSelectors: [
          '[data-tour="home-scan-cta"]',
          '[data-tour="nav-scan"]',
          '[data-tour="mobile-nav-scan"]',
        ],
        badgeVi: "Bước 2 · Quét sản phẩm",
        badgeEn: "Step 2 · Scan Any Label",
        titleVi: "Chụp nhãn chai, quét mã vạch hoặc dán INCI",
        titleEn: "Photo a bottle, scan barcode, or paste INCI",
        bodyVi:
          "Đang cầm lọ kem trên tay hoặc xem shop online? Bấm nút Quét nhãn để chụp mặt sau bảng thành phần và nhận nhãn Phù hợp / Cân nhắc / Nên tránh sau 2 giây.",
        bodyEn:
          "Holding a bottle or browsing a shop? Click Scan Label to inspect its full ingredient list with EXIF location privacy protection.",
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
      },
      {
        id: "home-step-3-search",
        targetSelectors: ['[data-tour="home-search"]'],
        badgeVi: "Bước 3 · Tra cứu nhanh",
        badgeEn: "Step 3 · Quick Search",
        titleVi: "Tìm ngay theo tên sản phẩm hoặc hoạt chất",
        titleEn: "Search any product or ingredient instantly",
        bodyVi:
          "Gõ tên quen thuộc như La Roche-Posay, Klairs, B5, Niacinamide hay Retinol vào thanh gạch chân đang được soi sáng rồi nhấn Enter.",
        bodyEn:
          "Type a brand, product name, or active ingredient right into this underlined bar and hit Enter.",
        icon: "book",
      },
      {
        id: "home-step-4-nav",
        targetSelectors: [
          '[data-tour="nav-discover"]',
          '[data-tour="mobile-nav-discover"]',
        ],
        badgeVi: "Bước 4 · Khám phá & So sánh",
        badgeEn: "Step 4 · Discover & Routine",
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
      },
      {
        id: "home-step-5-help",
        targetSelectors: ['[data-tour="header-guide-trigger"]'],
        badgeVi: "Bước 5 · Luôn ở đây",
        badgeEn: "Step 5 · Contextual Help",
        titleVi: "Bấm nút (?) ở đây bất cứ khi nào cần chỉ lại",
        titleEn: "Tap (?) anytime on any page",
        bodyVi:
          "Khi bạn sang Khám phá, Máy quét, Routine hay Hồ sơ, chỉ cần chạm vào biểu tượng (?) đang phát sáng này — đèn spotlight sẽ hướng dẫn đúng từng nút trên trang đó.",
        bodyEn:
          "Whenever you visit Discover, Scan, Routine, or Profile, tap this (?) button to spotlight the exact controls on that screen.",
        tipVi: "Hoàn tất 5/5 bước — chúc bạn chọn được sản phẩm êm ái cho làn da!",
        tipEn: "All 5 steps covered — enjoy safer, clearer skincare!",
        icon: "question",
      },
    ];
  }, [hasAnalysis, hasProfile, hasRoutine, pathname]);

  const homeTourReady = pathname !== "/" || (!loading && (hasProfile || isGuestMode));
  const shouldShowOnRoute = matchesTourRoute(pathname, store.targetRoute);
  const clampedStepIndex = Math.min(store.activeStep, Math.max(0, steps.length - 1));
  const currentStep = steps[clampedStepIndex];
  const isOpen =
    homeTourReady &&
    shouldShowOnRoute &&
    !store.dismissed &&
    !store.minimized &&
    Boolean(currentStep);

  const [measuredBox, setMeasuredBox] = useState<MeasuredBox | null>(null);
  const lastScrolledStepKeyRef = useRef<string>("");

  const measureCurrentTarget = useCallback(() => {
    if (!isOpen || !currentStep || typeof window === "undefined") {
      setMeasuredBox(null);
      return;
    }
    const target = findVisibleTarget(currentStep.targetSelectors);
    if (!target) {
      setMeasuredBox(null);
      return;
    }

    const r = target.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = vw < 640 ? 6 : 8;

    const top = Math.max(0, r.top - pad);
    const left = Math.max(0, r.left - pad);
    const right = Math.min(vw, r.right + pad);
    const bottom = Math.min(vh, r.bottom + pad);

    setMeasuredBox({
      top,
      left,
      width: Math.max(0, right - left),
      height: Math.max(0, bottom - top),
      vw,
      vh,
    });
  }, [currentStep, isOpen]);

  useEffect(() => {
    if (!isOpen || !currentStep) {
      const clearId = window.requestAnimationFrame(() => setMeasuredBox(null));
      return () => window.cancelAnimationFrame(clearId);
    }

    const stepKey = `${pathname}:${currentStep.id}`;
    const target = findVisibleTarget(currentStep.targetSelectors);
    if (target && lastScrolledStepKeyRef.current !== stepKey) {
      lastScrolledStepKeyRef.current = stepKey;
      const r = target.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top < 76 || r.bottom > vh - 92) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    const raf1 = window.requestAnimationFrame(measureCurrentTarget);
    const t1 = window.setTimeout(measureCurrentTarget, 160);
    const t2 = window.setTimeout(measureCurrentTarget, 400);

    const onViewportChange = () => {
      window.requestAnimationFrame(measureCurrentTarget);
    };

    window.addEventListener("resize", onViewportChange, { passive: true });
    window.addEventListener("scroll", onViewportChange, { passive: true, capture: true });

    let resizeObserver: ResizeObserver | null = null;
    if (target && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(onViewportChange);
      resizeObserver.observe(target);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.cancelAnimationFrame(raf1);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, { capture: true });
      resizeObserver?.disconnect();
    };
  }, [currentStep, isOpen, measureCurrentTarget, pathname]);

  const handleMinimize = useCallback(() => {
    minimizeBeginnerGuide(clampedStepIndex, pathname);
  }, [clampedStepIndex, pathname]);

  const handleDismiss = useCallback(() => {
    writeGuideState({
      dismissed: true,
      minimized: false,
      activeStep: clampedStepIndex,
      targetRoute: pathname,
    });
  }, [clampedStepIndex, pathname]);

  const goToStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(steps.length - 1, index));
      writeGuideState({
        dismissed: false,
        minimized: false,
        activeStep: clamped,
        targetRoute: pathname,
      });
    },
    [pathname, steps.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleMinimize();
      } else if (e.key === "ArrowRight") {
        goToStep(clampedStepIndex + 1);
      } else if (e.key === "ArrowLeft") {
        goToStep(clampedStepIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [clampedStepIndex, goToStep, handleMinimize, isOpen]);

  // Compute smart clamped popover placement & directional beak arrow
  const popoverLayout = useMemo(() => {
    if (!measuredBox) return null;
    const { top, left, width, height, vw, vh } = measuredBox;
    const bottom = top + height;
    const popoverW = Math.min(380, vw - 24);
    const targetCenterX = left + width / 2;
    const popoverLeft = Math.max(12, Math.min(vw - popoverW - 12, targetCenterX - popoverW / 2));

    const spaceBelow = vh - bottom;
    const spaceAbove = top;
    const fitsBelow = spaceBelow >= 245;
    const fitsAbove = spaceAbove >= 245;

    let placement: "bottom" | "top" | "dock" = "bottom";
    if (fitsBelow) {
      placement = "bottom";
    } else if (fitsAbove) {
      placement = "top";
    } else if (spaceBelow >= spaceAbove && spaceBelow >= 175) {
      placement = "bottom";
    } else if (spaceAbove >= 175) {
      placement = "top";
    } else {
      placement = "dock";
    }

    const arrowX = Math.max(24, Math.min(popoverW - 24, targetCenterX - popoverLeft));

    return {
      popoverW,
      popoverLeft,
      placement,
      topPx: bottom + 14,
      bottomPx: Math.max(12, vh - top + 14),
      arrowX,
    };
  }, [measuredBox]);

  const isLast = clampedStepIndex >= steps.length - 1;

  const handleAdvanceFromBackdrop = useCallback(() => {
    if (!isLast) {
      goToStep(clampedStepIndex + 1);
    } else {
      handleDismiss();
    }
  }, [clampedStepIndex, goToStep, handleDismiss, isLast]);

  const maskPaneClass =
    "fixed z-[70] cursor-pointer bg-[#08101C]/58 backdrop-blur-[3px] transition-all duration-300 ease-out dark:bg-[#040912]/72";

  return (
    <>
      {/* 1. Spotlight Cutout Backdrop + Blurred Mask + Coachmark Popover */}
      <AnimatePresence>
        {isOpen && currentStep && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? "SafeLytic Interactive Tour" : "Hướng dẫn tương tác từng bước"}
          >
            {measuredBox ? (
              <>
                {/* Four dimmed + blurred surrounding panes leaving target cutout 100% sharp & clickable */}
                <div
                  aria-hidden="true"
                  onClick={handleAdvanceFromBackdrop}
                  className={maskPaneClass}
                  style={{
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: measuredBox.top,
                  }}
                />
                <div
                  aria-hidden="true"
                  onClick={handleAdvanceFromBackdrop}
                  className={maskPaneClass}
                  style={{
                    top: measuredBox.top + measuredBox.height,
                    left: 0,
                    width: "100vw",
                    height: Math.max(
                      0,
                      measuredBox.vh - (measuredBox.top + measuredBox.height),
                    ),
                  }}
                />
                <div
                  aria-hidden="true"
                  onClick={handleAdvanceFromBackdrop}
                  className={maskPaneClass}
                  style={{
                    top: measuredBox.top,
                    left: 0,
                    width: measuredBox.left,
                    height: measuredBox.height,
                  }}
                />
                <div
                  aria-hidden="true"
                  onClick={handleAdvanceFromBackdrop}
                  className={maskPaneClass}
                  style={{
                    top: measuredBox.top,
                    left: measuredBox.left + measuredBox.width,
                    width: Math.max(
                      0,
                      measuredBox.vw - (measuredBox.left + measuredBox.width),
                    ),
                    height: measuredBox.height,
                  }}
                />

                {/* Illuminated Spotlight Border Ring (non-blocking so user can click inside) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed z-[71] rounded-[18px] border-2 border-primary shadow-[0_0_0_5px_rgba(79,146,206,0.26),0_18px_48px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out"
                  style={{
                    top: measuredBox.top,
                    left: measuredBox.left,
                    width: measuredBox.width,
                    height: measuredBox.height,
                  }}
                />
              </>
            ) : (
              /* Fallback dimmed + blurred full overlay if no visible anchor exists */
              <div
                aria-hidden="true"
                onClick={handleAdvanceFromBackdrop}
                className="fixed inset-0 z-[70] cursor-pointer bg-[#08101C]/58 backdrop-blur-[3px] dark:bg-[#040912]/72"
              />
            )}

            {/* Animated Floating Coachmark Popover anchored right to Spotlight Cutout */}
            <motion.section
              key={currentStep.id}
              initial={{ opacity: 0, y: popoverLayout?.placement === "top" ? -10 : 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE_ATELIER }}
              style={
                popoverLayout
                  ? popoverLayout.placement === "bottom"
                    ? {
                        top: popoverLayout.topPx,
                        left: popoverLayout.popoverLeft,
                        width: popoverLayout.popoverW,
                      }
                    : popoverLayout.placement === "top"
                      ? {
                          bottom: popoverLayout.bottomPx,
                          left: popoverLayout.popoverLeft,
                          width: popoverLayout.popoverW,
                        }
                      : {
                          bottom: 16,
                          left: popoverLayout.popoverLeft,
                          width: popoverLayout.popoverW,
                        }
                  : {
                      top: "50%",
                      left: "50%",
                      width: "min(380px, calc(100vw - 24px))",
                      transform: "translate(-50%, -50%)",
                    }
              }
              className="fixed z-[72] rounded-[24px] border border-primary/30 bg-card p-4 shadow-[0_28px_72px_-16px_rgba(13,26,46,0.45)] sm:p-5"
            >
              {/* Directional Beak Arrow pointing toward Highlighted Element */}
              {popoverLayout && popoverLayout.placement === "bottom" && (
                <span
                  aria-hidden="true"
                  style={{ left: popoverLayout.arrowX - 7 }}
                  className="absolute -top-[7px] size-3.5 rotate-45 border-l border-t border-primary/30 bg-card"
                />
              )}
              {popoverLayout && popoverLayout.placement === "top" && (
                <span
                  aria-hidden="true"
                  style={{ left: popoverLayout.arrowX - 7 }}
                  className="absolute -bottom-[7px] size-3.5 rotate-45 border-b border-r border-primary/30 bg-card"
                />
              )}

              {/* Header Bar: Step Counter + Route Badge + Minimize / Dismiss */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/14 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {renderStepIcon(currentStep.icon)}
                    <span>
                      {isEn
                        ? `Step ${clampedStepIndex + 1}/${steps.length}`
                        : `Bước ${clampedStepIndex + 1}/${steps.length}`}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {isEn ? currentStep.badgeEn : currentStep.badgeVi}
                  </span>
                  {currentStep.isDone && (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-verdict-compatible-fg">
                      <CheckCircle className="size-3.5" weight="fill" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleMinimize}
                    aria-label={isEn ? "Minimize guide" : "Thu gọn hướng dẫn"}
                    title={isEn ? "Minimize" : "Thu gọn"}
                    className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Minus className="size-3.5" weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label={isEn ? "Close guide" : "Đóng hướng dẫn"}
                    title={isEn ? "Close guide" : "Đóng hẳn"}
                    className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="size-3.5" weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Plain-Language Copy */}
              <div className="mt-2.5 space-y-1.5">
                <h3 className="font-display text-lg font-medium leading-snug text-foreground">
                  {isEn ? currentStep.titleEn : currentStep.titleVi}
                </h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {isEn ? currentStep.bodyEn : currentStep.bodyVi}
                </p>
                {(isEn ? currentStep.tipEn : currentStep.tipVi) && (
                  <p className="rounded-xl border border-border/60 bg-background/70 px-3 py-1.5 text-[11.5px] leading-relaxed text-foreground/85">
                    💡 {isEn ? currentStep.tipEn : currentStep.tipVi}
                  </p>
                )}
              </div>

              {/* Direct Shortcut CTA when applicable */}
              {currentStep.ctaHref && (
                <div className="mt-3">
                  <Link
                    href={currentStep.ctaHref}
                    onClick={handleMinimize}
                    className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{isEn ? currentStep.ctaLabelEn : currentStep.ctaLabelVi}</span>
                    <ArrowUpRight className="size-3.5" weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              )}

              {/* Step Progress Dots + Prev / Next Footer */}
              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border/55 pt-3">
                <div className="flex items-center gap-1.5" aria-label="Progress">
                  {steps.map((step, idx) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => goToStep(idx)}
                      aria-label={isEn ? `Go to step ${idx + 1}` : `Xem bước ${idx + 1}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        idx === clampedStepIndex
                          ? "w-5 bg-primary"
                          : "w-1.5 bg-border hover:bg-primary/45",
                      )}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {clampedStepIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => goToStep(clampedStepIndex - 1)}
                      className="inline-flex min-h-8 items-center gap-1 rounded-full border border-border px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <CaretLeft className="size-3.5" weight="bold" aria-hidden="true" />
                      <span>{isEn ? "Back" : "Lùi"}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleDismiss}
                      className="px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                    >
                      {isEn ? "Skip tour" : "Bỏ qua"}
                    </button>
                  )}

                  {!isLast ? (
                    <button
                      type="button"
                      onClick={() => goToStep(clampedStepIndex + 1)}
                      className="inline-flex min-h-8 items-center gap-1 rounded-full bg-secondary px-3 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{isEn ? "Next" : "Tiếp theo"}</span>
                      <CaretRight className="size-3.5" weight="bold" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleDismiss}
                      className="inline-flex min-h-8 items-center gap-1 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{isEn ? "Got it" : "Đã hiểu"}</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.section>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Discreet Minimized Pill on Home so users can resume without losing place */}
      <AnimatePresence>
        {pathname === "/" && !store.dismissed && store.minimized && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            onClick={() => openBeginnerGuide(clampedStepIndex, "/")}
            className="fixed bottom-24 left-4 z-40 inline-flex min-h-10 items-center gap-2 rounded-full border border-primary/35 bg-card/95 px-3.5 py-2 text-xs font-medium text-foreground shadow-[0_12px_32px_-8px_rgba(16,33,58,0.22)] backdrop-blur-xl transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:bottom-5"
          >
            <Question className="size-4 text-primary" weight="regular" aria-hidden="true" />
            <span>
              {isEn
                ? `Resume guide (${clampedStepIndex + 1}/${steps.length})`
                : `Xem tiếp hướng dẫn (${clampedStepIndex + 1}/${steps.length})`}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
