"use client";

import { motion } from "motion/react";

export function BotanicalMonogram({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C11.2 10.2 8.5 14.8 8.5 19.3C8.5 23.6 11.8 27 16 27C20.2 27 23.5 23.6 23.5 19.3C23.5 14.8 20.8 10.2 16 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 11.5V23.5M16 17.5C17.8 16.2 19.2 15.2 20.3 14.1M16 19.5C14.3 18.3 13 17.3 12 16.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BotanicalHeroEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer organic hairline rings */}
      <motion.circle
        cx="140"
        cy="140"
        r="116"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={{ rotate: 360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "140px 140px" }}
      />
      <circle
        cx="140"
        cy="140"
        r="90"
        fill="currentColor"
        fillOpacity="0.035"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {/* Warm terracotta orbit dot */}
      <motion.circle
        cx="215"
        cy="88"
        r="5"
        fill="#C87D55"
        animate={{ scale: [1, 1.22, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Central botanical vessel & leaf veins (crisp from first frame) */}
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M140 58C116 92 100 120 100 148C100 172 117.9 191 140 191C162.1 191 180 172 180 148C180 120 164 92 140 58Z"
          fill="currentColor"
          fillOpacity="0.055"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M140 94V218M140 138C152 129 163 121 169 112M140 156C128 148 119 141 113 133M140 171C150 164 158 158 164 151"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </motion.g>
      {/* Minimal apothecary base arc */}
      <path
        d="M106 218H174"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SkinTraitGlyph({
  kind,
  className = "size-7",
}: {
  kind: string;
  className?: string;
}) {
  switch (kind) {
    case "shine_all":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="14" rx="8" ry="10" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="11" cy="11" r="1.4" fill="currentColor" />
          <circle cx="17" cy="13" r="1.4" fill="currentColor" />
          <circle cx="13.5" cy="18" r="1.4" fill="currentColor" />
        </svg>
      );
    case "shine_tzone":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="14" rx="8" ry="10" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9.5 10.5H18.5M14 10.5V19.5" stroke="#C87D55" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "tight_dry":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="14" rx="8" ry="10" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 12.5C12 11.5 16 11.5 17.5 12.5M10.5 16.5C12 15.5 16 15.5 17.5 16.5" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.25" strokeLinecap="round" strokeDasharray="2 2" />
        </svg>
      );
    case "balanced":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="14" rx="8" ry="10" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "frequent_red":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8.5" stroke="#C87D55" strokeWidth="1.4" />
          <circle cx="14" cy="14" r="3.5" fill="#C87D55" fillOpacity="0.35" stroke="#C87D55" strokeWidth="1.2" />
        </svg>
      );
    case "occasional_active":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10 14C11.5 12 13 16 14.5 14C16 12 17 15 18 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 14.5L13 17L18 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
