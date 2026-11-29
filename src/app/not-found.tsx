"use client";

import Link from "next/link";
import { Question as FileQuestion, House as Home } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export default function NotFoundPage() {
  const { t } = useT();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-dvh items-center justify-center bg-background px-4 py-12 text-foreground focus:outline-none"
    >
      <Card radius="hero" className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <div className="mb-2 flex size-14 items-center justify-center rounded-2xl bg-accent-lavender text-accent-lavender-foreground">
            <FileQuestion className="size-7" aria-hidden="true" />
          </div>
          <Badge variant="lavender">404</Badge>
          <h1 className="mt-2 font-display text-xl font-semibold leading-tight text-foreground">
            {t("errors.notFoundTitle")}
          </h1>
        </CardHeader>
        <CardContent>
          <p className="text-reading leading-relaxed text-muted-foreground">
            {t("errors.notFoundDesc")}
          </p>
        </CardContent>
        <CardFooter className="justify-center">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "default" }), "min-h-11")}
          >
            <Home className="size-4" aria-hidden="true" />
            <span>{t("errors.goHome")}</span>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
