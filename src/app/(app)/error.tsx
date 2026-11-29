"use client";

import { useEffect } from "react";
import Link from "next/link";
import { House as Home, ArrowsCounterClockwise as RotateCcw, Warning as AlertTriangle } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export default function AppErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useT();

  useEffect(() => {
    // Log only sanitized message without stack traces or sensitive environment details
    console.error("SafeLytic boundary error:", error.message);
  }, [error.message]);

  return (
    <div className="py-8">
      <Card radius="hero" className="mx-auto max-w-lg" role="alert">
        <CardHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-verdict-caution-bg text-verdict-caution-fg">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </div>
          <h1 className="font-display text-xl font-semibold leading-tight text-foreground">
            {t("errors.genericTitle")}
          </h1>
        </CardHeader>
        <CardContent>
          <p className="text-reading leading-relaxed text-muted-foreground">
            {t("errors.genericDesc")}
          </p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button type="button" onClick={reset} className="min-h-11">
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
    </div>
  );
}
