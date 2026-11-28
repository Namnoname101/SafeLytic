"use client";

import { useGuide } from "@/components/guide/guide-provider";
import { WelcomeSlides } from "@/components/guide/welcome-slides";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n/use-t";

export function WelcomeDialog() {
  const { t } = useT();
  const { isWelcomeOpen, hasProfile, closeWelcome } = useGuide();

  const handleOpenChange = (open: boolean) => {
    if (!open) closeWelcome();
  };

  return (
    <Dialog open={isWelcomeOpen} onOpenChange={handleOpenChange}>
      <DialogContent closeLabel={t("common.close")} className="max-w-md">
        <WelcomeSlides hasProfile={hasProfile} onClose={closeWelcome} />
      </DialogContent>
    </Dialog>
  );
}
