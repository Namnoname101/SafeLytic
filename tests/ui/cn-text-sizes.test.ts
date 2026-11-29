import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn with named text sizes", () => {
  it("keeps a named size next to a text color", () => {
    expect(cn("text-reading text-primary-foreground")).toBe(
      "text-reading text-primary-foreground",
    );
  });

  it("lets a later named size replace an earlier one", () => {
    expect(cn("text-reading", "text-chip")).toBe("text-chip");
  });

  it("keeps button base size and color when a size variant adds a chip size", () => {
    expect(cn("text-reading text-primary-foreground", "text-chip")).toBe(
      "text-primary-foreground text-chip",
    );
  });
});
