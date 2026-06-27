import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "问鼎｜君主决策录",
    template: "%s｜问鼎",
  },
  description: "沉浸式历史君主决策游戏。在六个文明的关键时刻，通过十次选择影响国势，写下不同结局。",
  keywords: ["历史游戏", "文字游戏", "君主模拟", "策略游戏", "多结局"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
