import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppProviders } from "@/components/shared/app-providers";

const beVietnam = localFont({
  src: [
    { path: "./fonts/BeVietnamPro-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/BeVietnamPro-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/BeVietnamPro-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/BeVietnamPro-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-be-vietnam",
});

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-jakarta",
});

const cormorantItalic = localFont({
  src: "./fonts/CormorantGaramond-MediumItalic.woff2",
  weight: "500",
  style: "italic",
  display: "swap",
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: {
    default: "SafeLytic — Trợ lý phân tích mỹ phẩm cá nhân hóa",
    template: "%s | SafeLytic",
  },
  description:
    "Phân tích bảng thành phần INCI theo hồ sơ da cá nhân, kiểm tra xung đột routine và lưu trữ an toàn ngay trên thiết bị.",
  manifest: "/manifest.webmanifest",
  applicationName: "SafeLytic",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    title: "SafeLytic — AI-Powered Personalized Skincare Companion",
    description:
      "Giải mã bảng thành phần INCI, đối chiếu dị ứng cá nhân hóa theo hồ sơ da và kiểm tra xung đột routine Sáng/Tối.",
    siteName: "SafeLytic",
  },
  twitter: {
    card: "summary_large_image",
    title: "SafeLytic — AI-Powered Personalized Skincare Companion",
    description:
      "Phân tích thành phần mỹ phẩm cá nhân hóa dựa trên bằng chứng khoa học CosIng / CIR / SCCS / PubMed.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SafeLytic",
  },
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F4" },
    { media: "(prefers-color-scheme: dark)", color: "#111A16" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('safelytic_theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${plusJakarta.variable} ${cormorantItalic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <AppProviders>
          {children}
          <div
            id="safelytic-live-region"
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          />
        </AppProviders>
      </body>
    </html>
  );
}
