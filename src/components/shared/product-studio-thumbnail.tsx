"use client";

import { useState } from "react";
import Image from "next/image";
import { resolveProductImageUrl } from "@/lib/data/products";
import type { Product } from "@/types/domain";

interface BrandVisualTheme {
  backdropFrom: string;
  backdropTo: string;
  bodyFill: string;
  bodyStroke: string;
  capFill: string;
  accentFill: string;
  heroTag: string;
}

const PRODUCT_VISUAL_THEMES: Record<string, BrandVisualTheme> = {
  "prod-simple-refreshing-wash": {
    backdropFrom: "#E6F4EC",
    backdropTo: "#D2EBDD",
    bodyFill: "#FFFFFF",
    bodyStroke: "#2F7A54",
    capFill: "#2F7A54",
    accentFill: "#A7DFC1",
    heroTag: "Pro-Vit B5 • Vit E",
  },
  "prod-cerave-foaming-cleanser": {
    backdropFrom: "#E2F2F2",
    backdropTo: "#CBE6E6",
    bodyFill: "#FFFFFF",
    bodyStroke: "#0F6B75",
    capFill: "#0F6B75",
    accentFill: "#6AC6CE",
    heroTag: "3 Ceramides • B3",
  },
  "prod-lrp-effaclar-purifying-gel": {
    backdropFrom: "#E1F1FA",
    backdropTo: "#C9E4F6",
    bodyFill: "#4BB2E8",
    bodyStroke: "#155E8A",
    capFill: "#FFFFFF",
    accentFill: "#0D4A70",
    heroTag: "Zinc PCA • pH 5.5",
  },
  "prod-bioderma-sensibio-h2o": {
    backdropFrom: "#FCE8EE",
    backdropTo: "#F8D5DF",
    bodyFill: "#FFFFFF",
    bodyStroke: "#C94066",
    capFill: "#E05A7F",
    accentFill: "#F6B8C8",
    heroTag: "Micellar • Soothing",
  },
  "prod-klairs-unscented-toner": {
    backdropFrom: "#F2EDFB",
    backdropTo: "#E4DAF7",
    bodyFill: "#FAF8FF",
    bodyStroke: "#53427A",
    capFill: "#372A57",
    accentFill: "#C7B8EE",
    heroTag: "Cica • Beta-Glucan",
  },
  "prod-cocoon-winter-melon-toner": {
    backdropFrom: "#ECE7DD",
    backdropTo: "#DDD4C3",
    bodyFill: "#6B4F35",
    bodyStroke: "#3B2B1C",
    capFill: "#263D34",
    accentFill: "#B7C9AE",
    heroTag: "Bí Đao • Rau Má",
  },
  "prod-roundlab-dokdo-toner": {
    backdropFrom: "#E7F1FA",
    backdropTo: "#D4E5F5",
    bodyFill: "#FFFFFF",
    bodyStroke: "#396187",
    capFill: "#2D4B69",
    accentFill: "#B4D0EB",
    heroTag: "Panthenol • Betaine",
  },
  "prod-somebymi-aha-bha-pha-toner": {
    backdropFrom: "#E2F2EA",
    backdropTo: "#C6E6D7",
    bodyFill: "#246A4D",
    bodyStroke: "#143D2C",
    capFill: "#1A2420",
    accentFill: "#9BE0BE",
    heroTag: "AHA • BHA • PHA",
  },
  "prod-the-ordinary-niacinamide-10": {
    backdropFrom: "#ECECEB",
    backdropTo: "#DCDCD9",
    bodyFill: "#FFFFFF",
    bodyStroke: "#2B2D2F",
    capFill: "#2B2D2F",
    accentFill: "#D4D6D8",
    heroTag: "10% B3 + 1% Zinc",
  },
  "prod-skin1004-centella-ampoule": {
    backdropFrom: "#FAF0DF",
    backdropTo: "#F2DFC2",
    bodyFill: "#F7D9A8",
    bodyStroke: "#8C5E22",
    capFill: "#FFFFFF",
    accentFill: "#E8B972",
    heroTag: "100% Madagascar Cica",
  },
  "prod-torriden-dive-in-serum": {
    backdropFrom: "#E3F4FB",
    backdropTo: "#C9EAF8",
    bodyFill: "#DDF3FC",
    bodyStroke: "#24749C",
    capFill: "#FFFFFF",
    accentFill: "#8AD2F0",
    heroTag: "5D Hyaluronic • B5",
  },
  "prod-melano-cc-vitamin-c-essence": {
    backdropFrom: "#FFF5DB",
    backdropTo: "#FCE6B0",
    bodyFill: "#F7D14D",
    bodyStroke: "#8A650A",
    capFill: "#C78E10",
    accentFill: "#FFF2BA",
    heroTag: "Pure Vit C + EAA",
  },
  "prod-paulas-choice-2-bha": {
    backdropFrom: "#E8ECEF",
    backdropTo: "#D4DBE2",
    bodyFill: "#3B4249",
    bodyStroke: "#1D2226",
    capFill: "#1D2226",
    accentFill: "#9AA5B1",
    heroTag: "2% Salicylic Acid",
  },
  "prod-obagi-retinol-05": {
    backdropFrom: "#E7EFF8",
    backdropTo: "#D1E0F2",
    bodyFill: "#FFFFFF",
    bodyStroke: "#1F4B7A",
    capFill: "#1F4B7A",
    accentFill: "#8EB4DF",
    heroTag: "0.5% Retinol",
  },
  "prod-cocoon-turmeric-serum-c22": {
    backdropFrom: "#FBF1D9",
    backdropTo: "#F5DFB0",
    bodyFill: "#7A5226",
    bodyStroke: "#472E13",
    capFill: "#263D34",
    accentFill: "#F2C14E",
    heroTag: "22% EAA + Nghệ",
  },
  "prod-galderma-benzac-ac-5": {
    backdropFrom: "#EDF1F8",
    backdropTo: "#DAE3F2",
    bodyFill: "#FFFFFF",
    bodyStroke: "#2D4B8E",
    capFill: "#2D4B8E",
    accentFill: "#B7C8EB",
    heroTag: "5% Benzoyl Peroxide",
  },
  "prod-lrp-cicaplast-baume-b5-plus": {
    backdropFrom: "#E8F4FA",
    backdropTo: "#D3EAF7",
    bodyFill: "#FFFFFF",
    bodyStroke: "#1A6BA0",
    capFill: "#FFFFFF",
    accentFill: "#64B6E6",
    heroTag: "5% B5 • Madecassoside",
  },
  "prod-neutrogena-hydro-boost-water-gel": {
    backdropFrom: "#E4F3FA",
    backdropTo: "#CBE7F5",
    bodyFill: "#75C8EB",
    bodyStroke: "#186C94",
    capFill: "#FFFFFF",
    accentFill: "#BAE7F8",
    heroTag: "Hyaluronic Water Gel",
  },
  "prod-aestura-atobarrier-365-cream": {
    backdropFrom: "#F2F4F7",
    backdropTo: "#E2E6EC",
    bodyFill: "#FFFFFF",
    bodyStroke: "#3B4A5E",
    capFill: "#3B4A5E",
    accentFill: "#BCC6D4",
    heroTag: "Ceramide • Squalane",
  },
  "prod-anessa-perfect-uv-milk": {
    backdropFrom: "#FDF3DA",
    backdropTo: "#F7E2AE",
    bodyFill: "#E8C362",
    bodyStroke: "#7D5E13",
    capFill: "#216A8E",
    accentFill: "#FFF1C4",
    heroTag: "SPF50+ PA++++",
  },
  "prod-lrp-anthelios-uvmune-400-fluid": {
    backdropFrom: "#FFF0E0",
    backdropTo: "#FCDDBB",
    bodyFill: "#FFFFFF",
    bodyStroke: "#B55D16",
    capFill: "#FFFFFF",
    accentFill: "#F28B30",
    heroTag: "UVMune 400 • SPF50+",
  },
  "prod-skin1004-hyalu-cica-water-fit-sun-serum": {
    backdropFrom: "#E9F4FA",
    backdropTo: "#D3E9F5",
    bodyFill: "#FFFFFF",
    bodyStroke: "#2E7599",
    capFill: "#89C6E3",
    accentFill: "#BCE0F2",
    heroTag: "Hyalu-Cica • SPF50+",
  },
};

const DEFAULT_THEME: BrandVisualTheme = {
  backdropFrom: "#EEF6F0",
  backdropTo: "#DCECE1",
  bodyFill: "#FFFFFF",
  bodyStroke: "#263D34",
  capFill: "#263D34",
  accentFill: "#CDE8D5",
  heroTag: "INCI Verified",
};

function renderSilhouette(product: Product, theme: BrandVisualTheme) {
  switch (product.category) {
    case "cleanser":
      return (
        <g>
          {/* Flip-top cleanser tube or pump bottle */}
          {product.id.includes("cerave") ? (
            <>
              <path
                d="M52 24h14v4h-14zM57 18h4v6h-4zM52 16h16l3 2H52z"
                fill={theme.capFill}
              />
              <rect
                x="39"
                y="28"
                width="42"
                height="58"
                rx="9"
                fill={theme.bodyFill}
                stroke={theme.bodyStroke}
                strokeWidth="2.2"
              />
              <rect
                x="44"
                y="40"
                width="32"
                height="24"
                rx="4"
                fill={theme.accentFill}
                opacity="0.45"
              />
              <rect
                x="48"
                y="46"
                width="24"
                height="4"
                rx="2"
                fill={theme.bodyStroke}
              />
              <rect
                x="48"
                y="54"
                width="16"
                height="3"
                rx="1.5"
                fill={theme.bodyStroke}
                opacity="0.65"
              />
            </>
          ) : (
            <>
              <path
                d="M40 16h40l-4 58a5 5 0 0 1-5 4.5H49a5 5 0 0 1-5-4.5L40 16Z"
                fill={theme.bodyFill}
                stroke={theme.bodyStroke}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <rect
                x="46"
                y="26"
                width="28"
                height="28"
                rx="4"
                fill={theme.accentFill}
                opacity="0.45"
              />
              <rect
                x="50"
                y="34"
                width="20"
                height="4"
                rx="2"
                fill={theme.bodyStroke}
              />
              <rect
                x="50"
                y="42"
                width="14"
                height="3"
                rx="1.5"
                fill={theme.bodyStroke}
                opacity="0.6"
              />
              <rect
                x="48"
                y="78.5"
                width="24"
                height="9.5"
                rx="2.5"
                fill={theme.capFill}
                stroke={theme.bodyStroke}
                strokeWidth="1.8"
              />
            </>
          )}
        </g>
      );
    case "toner":
    case "treatment":
      return (
        <g>
          <rect
            x="51"
            y="13"
            width="18"
            height="12"
            rx="3"
            fill={theme.capFill}
          />
          <path
            d="M44 27h32l4 8v47a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V35l4-8Z"
            fill={theme.bodyFill}
            stroke={theme.bodyStroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="45"
            y="43"
            width="30"
            height="28"
            rx="4"
            fill={theme.accentFill}
            opacity="0.55"
          />
          <rect
            x="49"
            y="50"
            width="22"
            height="4"
            rx="2"
            fill={theme.bodyStroke}
          />
          <rect
            x="49"
            y="58"
            width="15"
            height="3"
            rx="1.5"
            fill={theme.bodyStroke}
            opacity="0.7"
          />
        </g>
      );
    case "serum":
      return (
        <g>
          {/* Dropper bulb + collar */}
          <path
            d="M55 12a5 5 0 0 1 10 0v8H55v-8Z"
            fill={theme.capFill}
          />
          <rect
            x="50"
            y="20"
            width="20"
            height="7"
            rx="2"
            fill={theme.capFill}
            stroke={theme.bodyStroke}
            strokeWidth="1.5"
          />
          <rect
            x="41"
            y="29"
            width="38"
            height="58"
            rx="10"
            fill={theme.bodyFill}
            stroke={theme.bodyStroke}
            strokeWidth="2.2"
          />
          <rect
            x="46"
            y="42"
            width="28"
            height="32"
            rx="5"
            fill={theme.accentFill}
            opacity="0.55"
          />
          <circle cx="60" cy="54" r="5" fill={theme.bodyStroke} opacity="0.85" />
          <rect
            x="50"
            y="64"
            width="20"
            height="3.5"
            rx="1.75"
            fill={theme.bodyStroke}
          />
        </g>
      );
    case "moisturizer":
      return (
        <g>
          <rect
            x="38"
            y="30"
            width="44"
            height="12"
            rx="4"
            fill={theme.capFill}
            stroke={theme.bodyStroke}
            strokeWidth="1.8"
          />
          <path
            d="M34 42h52v32a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12V42Z"
            fill={theme.bodyFill}
            stroke={theme.bodyStroke}
            strokeWidth="2.2"
          />
          <rect
            x="42"
            y="52"
            width="36"
            height="20"
            rx="5"
            fill={theme.accentFill}
            opacity="0.55"
          />
          <rect
            x="48"
            y="58"
            width="24"
            height="4"
            rx="2"
            fill={theme.bodyStroke}
          />
          <rect
            x="52"
            y="65"
            width="16"
            height="2.5"
            rx="1.25"
            fill={theme.bodyStroke}
            opacity="0.65"
          />
        </g>
      );
    case "sunscreen":
      return (
        <g>
          <rect
            x="50"
            y="14"
            width="20"
            height="11"
            rx="3"
            fill={theme.capFill}
            stroke={theme.bodyStroke}
            strokeWidth="1.6"
          />
          <rect
            x="39"
            y="25"
            width="42"
            height="62"
            rx="12"
            fill={theme.bodyFill}
            stroke={theme.bodyStroke}
            strokeWidth="2.2"
          />
          <circle
            cx="60"
            cy="50"
            r="11"
            fill={theme.accentFill}
            opacity="0.7"
          />
          <circle cx="60" cy="50" r="5" fill={theme.bodyStroke} opacity="0.85" />
          <rect
            x="47"
            y="67"
            width="26"
            height="4"
            rx="2"
            fill={theme.bodyStroke}
          />
        </g>
      );
  }
}

export function ProductStudioThumbnail({
  product,
  badgeSlot,
  topLeftSlot,
}: {
  product: Product;
  badgeSlot?: React.ReactNode;
  topLeftSlot?: React.ReactNode;
}) {
  const theme = PRODUCT_VISUAL_THEMES[product.id] ?? DEFAULT_THEME;
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedImageUrl = resolveProductImageUrl(product);
  const showRealPhoto = Boolean(resolvedImageUrl) && !imgFailed;

  return (
    <div className="relative w-full p-2.5 pb-0">
      <div
        className={`relative flex h-44 w-full items-center justify-center overflow-hidden rounded-[18px] border border-border/35 px-6 py-3 ${
          showRealPhoto
            ? "bg-white"
            : "bg-gradient-to-b from-card-soft/80 to-muted/40"
        }`}
      >
        {topLeftSlot ? (
          <div className="absolute left-2.5 top-2.5 z-10">{topLeftSlot}</div>
        ) : null}

        {badgeSlot ? (
          <div className="absolute right-2.5 top-2.5 z-10">{badgeSlot}</div>
        ) : null}

      {/* Isolated studio packshot directly on seamless white stage */}
      {showRealPhoto ? (
        <Image
          src={resolvedImageUrl!}
          alt={`${product.brand} ${product.name}`}
          width={220}
          height={220}
          loading="eager"
          onError={() => setImgFailed(true)}
          className="max-h-34 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <svg
          viewBox="0 0 120 100"
          className="relative z-0 h-28 w-32 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          role="img"
          aria-label={`${product.brand} ${product.name}`}
        >
          <ellipse
            cx="60"
            cy="89"
            rx="26"
            ry="4.5"
            fill="rgba(27,45,38,0.14)"
          />
          {renderSilhouette(product, theme)}
        </svg>
      )}
      </div>
    </div>
  );
}
