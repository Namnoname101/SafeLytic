export type ScanMethod = "photo" | "search" | "paste";

export interface ScanEntry {
  method: ScanMethod;
  openSample: boolean;
}

const SCAN_METHODS: readonly ScanMethod[] = ["photo", "search", "paste"];

function isScanMethod(value: string | null): value is ScanMethod {
  return SCAN_METHODS.some((method) => method === value);
}

export function parseScanEntry(params: Pick<URLSearchParams, "get">): ScanEntry {
  const method = params.get("method");
  return {
    method: isScanMethod(method) ? method : "photo",
    openSample: params.get("sample") === "1",
  };
}

export function scanEntryHref(entry: {
  method?: ScanMethod;
  sample?: boolean;
}): string {
  const query = new URLSearchParams();
  if (entry.method) query.set("method", entry.method);
  if (entry.sample) query.set("sample", "1");
  const queryString = query.toString();
  return queryString ? `/scan?${queryString}` : "/scan";
}
