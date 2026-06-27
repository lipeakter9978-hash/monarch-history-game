import type { Metadata } from "next";
import { ABTestCalculator } from "@/components/ab-test-calculator";

export const metadata: Metadata = {
  title: "AB/n 实验样本量计算器",
  description: "支持多对照组与多实验组，并通过多重比较校正计算 AB/n 实验所需的最小样本量。",
};

export default function ABTestCalculatorPage() {
  return <ABTestCalculator />;
}
