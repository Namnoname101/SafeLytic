import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { en } from "@/lib/i18n/en";
import { vi } from "@/lib/i18n/vi";

describe("M1 UI primitives & i18n remediation", () => {
  it("renders localized SelectItem label when Select is initially closed", () => {
    const html = renderToStaticMarkup(
      <Select defaultValue="alternate_days">
        <SelectTrigger>
          <SelectValue placeholder="Chọn tần suất" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="daily">Hàng ngày</SelectItem>
          <SelectItem value="alternate_days">Cách ngày</SelectItem>
        </SelectContent>
      </Select>,
    );

    expect(html).toContain("Cách ngày");
    expect(html).not.toContain("alternate_days");
  });

  it("extracts nested SelectItem text when controlled and closed", () => {
    const html = renderToStaticMarkup(
      <Select value="cleanser">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <div>
            <SelectItem value="cleanser">
              <span>Sữa rửa mặt</span>
            </SelectItem>
          </div>
        </SelectContent>
      </Select>,
    );

    expect(html).toContain("Sữa rửa mặt");
    expect(html).not.toContain(">cleanser<");
  });

  it("supports DialogTrigger asChild without leaking asChild or nesting buttons", () => {
    const html = renderToStaticMarkup(
      <Dialog open={false}>
        <DialogTrigger asChild className="custom-trigger">
          <button type="button" className="inner-btn">
            Mở hộp thoại
          </button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Tiêu đề</DialogTitle>
        </DialogContent>
      </Dialog>,
    );

    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('data-state="closed"');
    expect(html).toContain("custom-trigger");
    expect(html).toContain("inner-btn");
    expect(html).not.toMatch(/aschild/i);
    expect(html.match(/<button/g)?.length).toBe(1);
  });

  it("renders Checkbox input covering the full 44x44px wrapper", () => {
    const html = renderToStaticMarkup(<Checkbox aria-label="Đồng ý" />);

    expect(html).toContain("min-h-11 min-w-11");
    expect(html).toContain(
      "peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed",
    );
    expect(html).not.toContain("sr-only");
  });

  it("uses WCAG 1.4.11 high-contrast track and thumb tokens on Switch", () => {
    const uncheckedHtml = renderToStaticMarkup(<Switch aria-label="Chế độ tối" />);
    expect(uncheckedHtml).toContain("border-input bg-background");
    expect(uncheckedHtml).toContain("bg-foreground/80");

    const checkedHtml = renderToStaticMarkup(
      <Switch checked aria-label="Chế độ tối" />,
    );
    expect(checkedHtml).toContain("border-primary bg-primary");
    expect(checkedHtml).toContain("bg-primary-foreground");
  });

  it("includes visible focus-visible ring classes on TabsContent", () => {
    const html = renderToStaticMarkup(
      <Tabs defaultValue="tab-1">
        <TabsList>
          <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1">Nội dung</TabsContent>
      </Tabs>,
    );

    expect(html).toContain("focus-visible:ring-2");
    expect(html).toContain("focus-visible:ring-ring");
    expect(html).toContain("focus-visible:ring-offset-2");
    expect(html).toContain("focus-visible:ring-offset-background");
  });

  it("provides localized Light/Dark labels in vi and en dictionaries", () => {
    expect(vi.nav.themeLightLabel).toBe("Sáng");
    expect(vi.nav.themeDarkLabel).toBe("Tối");
    expect(en.nav.themeLightLabel).toBe("Light");
    expect(en.nav.themeDarkLabel).toBe("Dark");
  });
});
