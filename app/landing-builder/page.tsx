import type { Metadata } from "next";
import { LandingBuilderApp } from "@/components/landing-builder-app";

export const metadata: Metadata = {
  title: "落地页工场｜拖拽式页面搭建平台",
  description: "创建、发布并分析营销落地页。",
};

export default function LandingBuilderPage() {
  return <LandingBuilderApp />;
}
