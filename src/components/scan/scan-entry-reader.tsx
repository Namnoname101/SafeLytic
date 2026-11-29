"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { parseScanEntry, type ScanEntry } from "@/lib/scan/scan-entry";

export function ScanEntryReader({
  onEntry,
}: {
  onEntry: (entry: ScanEntry) => void;
}): null {
  const params = useSearchParams();
  const paramsKey = params.toString();

  useEffect(() => {
    onEntry(parseScanEntry(new URLSearchParams(paramsKey)));
    // Re-run only when the URL changes, not when the callback identity does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);

  return null;
}
