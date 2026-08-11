import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource/cabin-condensed/500.css";
import "@fontsource/cabin-condensed/600.css";
import "@fontsource/cabin-condensed/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/500.css";
import "@fontsource/noto-sans-sc/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-founders.psyverse.fun"),
  title: "Top 100 AI Founders | 全球 AI 创始人排行榜 2026",
  description:
    "The 100 most influential AI founders of 2026, ranked by market value, industry influence and technical contribution — from OpenAI, Anthropic, DeepMind and Nvidia to DeepSeek, Moonshot and the new wave of open-source builders.",
  keywords: [
    "AI founders",
    "Top 100 AI",
    "AI 创始人",
    "人工智能创业者",
    "OpenAI",
    "Sam Altman",
    "黄仁勋",
    "Jensen Huang",
    "DeepSeek",
    "梁文锋",
    "AI 排行榜",
    "AI companies",
    "artificial intelligence",
    "大模型创始人",
    "AI startups",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Top 100 AI Founders 全球AI创始人" }],
    title: "Top 100 AI Founders | 全球 AI 创始人排行榜 2026",
    description:
      "2026 年全球最具影响力的 100 位 AI 创始人——按公司估值、行业话语权与技术贡献综合排序。",
    url: "https://ai-founders.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Top 100 AI Founders | 全球 AI 创始人排行榜 2026",
    description: "2026 年全球最具影响力的 100 位 AI 创始人排行榜",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0a0c" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
