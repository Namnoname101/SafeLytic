"use client";

import { WelcomeSlides } from "@/components/guide/welcome-slides";
import { useT } from "@/lib/i18n/use-t";

export interface SurveyWelcomeProps {
  onStartSurvey: () => void;
  onExploreAsGuest: () => void;
}

export function SurveyWelcome({ onStartSurvey, onExploreAsGuest }: SurveyWelcomeProps) {
  const { t } = useT();

  return (
    <div className="space-y-4 pt-2">
      <WelcomeSlides onStartSurvey={onStartSurvey} headingLevel="h1" />
      <button
        type="button"
        onClick={onExploreAsGuest}
        className="min-h-11 text-reading font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t("guide.welcome.exploreAsGuest")}
      </button>
    </div>
  );
}
