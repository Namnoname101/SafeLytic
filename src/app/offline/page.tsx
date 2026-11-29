"use client";

import Link from "next/link";
import { House as Home, ArrowsCounterClockwise as RotateCcw, WifiSlash as WifiOff } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export default function OfflinePage() {
  const { t } = useT();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-dvh items-center justify-center bg-background px-4 py-12 text-foreground focus:outline-none"
    >
      <Card radius="hero" className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <div className="mb-2 flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
            <WifiOff className="size-7 text-primary" aria-hidden="true" />
          </div>
          <h1 className="font-display text-xl font-semibold leading-tight text-foreground">
            {t("errors.offlineTitle")}
          </h1>
        </CardHeader>
        <CardContent>
          <p className="text-reading leading-relaxed text-muted-foreground">
            {t("errors.offlineDesc")}
          </p>
        </CardContent>
        <CardFooter className="justify-center gap-2">
          <Button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-11"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            <span>{t("errors.tryAgain")}</span>
          </Button>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline" }), "min-h-11")}
          >
            <Home className="size-4" aria-hidden="true" />
            <span>{t("errors.goHome")}</span>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
