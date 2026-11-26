"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { I18nProvider } from "@/lib/i18n/use-t";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { PwaRegister } from "@/components/shared/pwa-register";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <I18nProvider initialLocale="vi">
        <MotionConfig reducedMotion="user">
          <PwaRegister />
          {children}
        </MotionConfig>
      </I18nProvider>
    </ThemeProvider>
  );
}
