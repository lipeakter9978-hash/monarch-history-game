import type { Metadata } from "next";
import { EraExplorer } from "@/components/game/era-explorer";
import { GameFooter } from "@/components/game/game-footer";
import { GameHeader } from "@/components/game/game-header";
import { eras } from "@/data/eras";

export const metadata: Metadata = { title: "选择时代｜问鼎" };

export default function ErasPage() {
  return (
    <main className="min-h-screen bg-[#eee5d6] text-[#2b251e]">
      <GameHeader />
      <section className="border-b border-[#c6b8a3] bg-[#ddd0bb]">
        <div className="paper-noise mx-auto max-w-[1240px] px-5 py-16 sm:py-20">
          <div className="text-[11px] font-black tracking-[0.28em] text-[#87362f]">THE GREAT ARCHIVE</div>
          <h1 className="mt-4 font-serif text-5xl font-black tracking-wide sm:text-6xl">选择你的时代</h1>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#685b4c] sm:text-base">六卷历史，六种权力困局。所有时期均包含十轮完整决策、状态反馈与四类结局；首次建议从战国末世或日本战国开始。</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1240px] px-5 py-10 sm:py-14">
        <EraExplorer eras={eras} />
      </section>
      <GameFooter />
    </main>
  );
}
