import { describe, expect, it } from "vitest";
import { parseScanEntry, scanEntryHref } from "@/lib/scan/scan-entry";

describe("parseScanEntry", () => {
  it.each([
    ["method=search", { method: "search", openSample: false }],
    ["method=paste&sample=1", { method: "paste", openSample: true }],
    ["", { method: "photo", openSample: false }],
    ["method=camera&sample=yes", { method: "photo", openSample: false }],
  ])("reads %j", (query, expected) => {
    expect(parseScanEntry(new URLSearchParams(query))).toEqual(expected);
  });
});

describe("scanEntryHref", () => {
  it.each([
    [{ method: "photo" as const }, "/scan?method=photo"],
    [{ sample: true }, "/scan?sample=1"],
    [{}, "/scan"],
  ])("builds %j", (entry, expected) => {
    expect(scanEntryHref(entry)).toBe(expected);
  });
});
