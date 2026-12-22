import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { EduProvider } from "@/lib/storage";
import { Navbar } from "@/components/Navbar";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export const metadata: Metadata = {
  title: "會考通 CAP Mastery｜台灣國中七～九年級全科融會貫通學習平台",
  description:
    "專為台灣國中教育會考設計的全科（國文、英語、數學、社會、自然、寫作）國七至國九分冊知識圖譜、前置觀念溯源、AI 蘇格拉底家教、會考實戰與落點導航。",
  manifest: `${basePath}/manifest.webmanifest`,
  icons: {
    icon: [
      { url: `${basePath}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${basePath}/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: `${basePath}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "會考通",
    statusBarStyle: "default",
  },
  openGraph: {
    title: "會考通 CAP Mastery｜台灣國中七～九年級全科融會貫通學習平台",
    description:
      "專為台灣國中教育會考設計的全科（國文、英語、數學、社會、自然、寫作）國七至國九分冊知識圖譜、前置觀念溯源、AI 蘇格拉底家教、會考實戰與落點導航。",
    locale: "zh_TW",
    type: "website",
    siteName: "會考通 CAP Mastery",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant-TW">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <EduProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
              {children}
            </main>
            <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
              會考通 CAP Mastery（封閉測試全開放版）｜依據 108 課綱設計・資料暫存於本機瀏覽器並支援 JSON 備份
            </footer>
          </div>
        </EduProvider>
      </body>
    </html>
  );
}
