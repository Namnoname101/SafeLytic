import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { InciSpectrumBar } from "@/components/shared/inci-spectrum-bar";
import { I18nProvider } from "@/lib/i18n/use-t";
import { parseAndResolveInciList } from "@/lib/rules/inci-normalizer";
import { hardCodedVietnameseLines, VIETNAMESE_CHARACTERS } from "./helpers/copy-assertions";

const SCAN_FLOW_FILES = [
  "src/app/(app)/scan/page.tsx",
  "src/components/shared/scanner-viewfinder.tsx",
  "src/components/shared/inci-spectrum-bar.tsx",
];

// Saved record values (admin provenance and fallback names), not interface text.
const STORED_DATA_VALUES = [
  "Người dùng SafeLytic đóng góp",
  "Sản phẩm mã vạch #",
  "Sản phẩm quét từ ảnh bao bì",
  "Vision AI Camera bao bì",
  "Sản phẩm trích xuất từ ảnh nhãn bao bì",
  "OCR bao bì cục bộ",
  "Nhận diện mặt trước bao bì",
  "Sản phẩm phân tích từ bảng INCI",
  "Người dùng dán & đối chiếu bao bì",
  "Sản phẩm chăm sóc da cá nhân",
  "Đóng góp cộng đồng",
];

describe("Scan flow in English", () => {
  it.each(SCAN_FLOW_FILES)("%s has no hard-coded Vietnamese interface text", (path) => {
    expect(hardCodedVietnameseLines(path, STORED_DATA_VALUES)).toEqual([]);
  });

  it("renders the ingredient bar without Vietnamese in English", () => {
    const { items } = parseAndResolveInciList("Aqua, Glycerin, Niacinamide");
    const html = renderToStaticMarkup(
      <I18nProvider initialLocale="en">
        <InciSpectrumBar items={items} findings={[]} />
      </I18nProvider>,
    );

    expect(html).not.toMatch(VIETNAMESE_CHARACTERS);
  });
});
