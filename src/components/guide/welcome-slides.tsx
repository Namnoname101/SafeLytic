"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ScanLine, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

type SlideId = "intro" | "survey" | "scan";

const SLIDES: readonly { id: SlideId; Icon: LucideIcon }[] = [
  { id: "intro", Icon: ShieldCheck },
  { id: "survey", Icon: Sparkles },
  { id: "scan", Icon: ScanLine },
];

const LAST_SLIDE_INDEX = SLIDES.length - 1;

export interface WelcomeSlidesProps {
  hasProfile: boolean;
  onClose: () => void;
  initialSlide?: number;
}

export function WelcomeSlides({ hasProfile, onClose, initialSlide = 0 }: WelcomeSlidesProps) {
  const { t } = useT();
  const [slideIndex, setSlideIndex] = useState(initialSlide);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const hasNavigatedRef = useRef(false);
  const { id, Icon } = SLIDES[slideIndex];
  const isLastSlide = slideIndex === LAST_SLIDE_INDEX;

  // Moving focus to the new title announces the card to screen readers and
  // keeps keyboard focus inside the dialog when the Next button is replaced.
  useEffect(() => {
    if (hasNavigatedRef.current) titleRef.current?.focus();
  }, [slideIndex]);

  const goToSlide = (index: number) => {
    hasNavigatedRef.current = true;
    setSlideIndex(index);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <DialogTitle ref={titleRef} tabIndex={-1} className="pr-10 text-xl font-bold focus:outline-none">
          {t(`guide.welcome.slides.${id}.title`)}
        </DialogTitle>
        <DialogDescription>{t(`guide.welcome.slides.${id}.body`)}</DialogDescription>
      </div>

      <SlideDots activeIndex={slideIndex} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          {t("guide.welcome.skip")}
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          {slideIndex > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => goToSlide(slideIndex - 1)}
            >
              {t("common.back")}
            </Button>
          )}
          {isLastSlide ? (
            <LastSlideActions hasProfile={hasProfile} onClose={onClose} />
          ) : (
            <Button type="button" size="sm" onClick={() => goToSlide(slideIndex + 1)}>
              {t("common.next")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function SlideDots({ activeIndex }: { activeIndex: number }) {
  const { t } = useT();
  return (
    <p
      className="flex items-center gap-1.5"
      aria-label={t("guide.welcome.slideCounter", {
        current: activeIndex + 1,
        total: SLIDES.length,
      })}
    >
      {SLIDES.map((slide, index) => (
        <span
          key={slide.id}
          aria-hidden="true"
          className={cn(
            "h-2 rounded-full transition-all",
            index === activeIndex ? "w-6 bg-primary" : "w-2 bg-border",
          )}
        />
      ))}
    </p>
  );
}

function LastSlideActions({ hasProfile, onClose }: Omit<WelcomeSlidesProps, "initialSlide">) {
  const { t } = useT();
  const primaryHref = hasProfile ? "/scan" : "/onboarding";
  const primaryLabel = hasProfile ? t("guide.welcome.scanProduct") : t("guide.welcome.startSurvey");

  return (
    <>
      <Button type="button" variant="outline" size="sm" onClick={onClose}>
        {t("guide.welcome.later")}
      </Button>
      <Link href={primaryHref} onClick={onClose} className={cn(buttonVariants({ size: "sm" }))}>
        {primaryLabel}
      </Link>
    </>
  );
}
