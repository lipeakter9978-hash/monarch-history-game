"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Crown, History, RotateCcw, ScrollText } from "lucide-react";
import type { Era } from "@/types/game";
import { STAT_KEYS, STAT_LABELS } from "@/types/game";
import { useGameSession } from "@/hooks/use-game-session";
import { GameHeader } from "./game-header";

function verdict(value: number, reverse = false) {
  if (reverse) return value >= 70 ? "危如累卵" : value >= 40 ? "尚有隐忧" : "边境渐安";
  return value >= 70 ? "国势充盈" : value >= 40 ? "勉力维持" : "根基衰弱";
}

export function EndingView({ era }: { era: Era }) {
  const router = useRouter();
  const { session, restart } = useGameSession(era);

  if (!session) {
    return <main className="grid min-h-screen place-items-center bg-[#13110e] text-[#d8cdbc]">史官正在誊录结局…</main>;
  }

  const ending = era.endings.find((item) => item.id === session.endingId);
  if (!session.finished || !ending) {
    return (
      <main className="min-h-screen bg-[#17140f] text-white">
        <GameHeader />
        <div className="mx-auto grid min-h-[70vh] max-w-xl place-items-center px-5 text-center">
          <div><ScrollText className="mx-auto text-[#b18a55]" size={36} /><h1 className="mt-5 font-serif text-3xl font-black">本纪尚未写完</h1><p className="mt-4 text-sm leading-7 text-white/60">完成十次决策后，史官才会为这一世落下最后一笔。</p><Link href={`/game/${era.id}`} className="mt-7 inline-flex min-h-12 items-center gap-2 bg-[#89332e] px-6 font-bold"><ArrowLeft size={16} /> 回到朝堂</Link></div>
        </div>
      </main>
    );
  }

  const playAgain = () => {
    restart();
    router.push(`/game/${era.id}`);
  };

  return (
    <main className="min-h-screen bg-[#17140f] text-[#eee5d6]">
      <GameHeader compact />
      <section className="relative overflow-hidden border-b border-white/10">
        <Image src={era.image} alt={`${era.name}结局场景`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#17140f_0%,rgba(17,14,10,.6)_52%,rgba(12,10,8,.68)_100%)]" />
        <div className="relative mx-auto flex min-h-[520px] max-w-[1040px] items-end justify-center px-5 pb-16 pt-28 text-center sm:min-h-[620px] sm:pb-20">
          <div className="max-w-3xl">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#c5a66d]/50 bg-[#7f2f2a]/90 shadow-[0_0_0_8px_rgba(197,166,109,.08)]"><Crown size={27} /></div>
            <div className="mt-7 text-xs font-black tracking-[0.32em] text-[#d2ae72]">{ending.eyebrow}</div>
            <h1 className="mt-5 font-serif text-5xl font-black tracking-[0.12em] text-white sm:text-7xl">{ending.title}</h1>
            <div className="mx-auto mt-6 h-px w-28 bg-[#bd9a63]" />
            <p className="mx-auto mt-7 max-w-2xl font-serif text-base leading-8 text-white/78 sm:text-lg sm:leading-9">{ending.description}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1040px] px-5 py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
          <article className="border border-[#bcae98] bg-[#f3ebdd] p-6 text-[#2e271f] sm:p-9">
            <div className="flex items-center gap-3 border-b border-[#d3c5b0] pb-5"><History size={19} className="text-[#8b342e]" /><h2 className="font-serif text-2xl font-black">史官曰</h2></div>
            <p className="mt-6 font-serif text-base leading-8 text-[#51463a] sm:text-lg sm:leading-9">{ending.commentary}</p>
            <div className="mt-7 border-l-2 border-[#8b342e] bg-[#e6dccb] px-5 py-4 text-sm leading-7 text-[#625546]">“{era.motto}”</div>
          </article>

          <article className="border border-white/10 bg-white/[0.035] p-6 sm:p-8">
            <div className="text-[10px] font-bold tracking-[0.24em] text-[#ad9e89]">FINAL REALM</div>
            <h2 className="mt-2 font-serif text-2xl font-black">终局国势</h2>
            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
              {STAT_KEYS.map((key) => (
                <div key={key} className="bg-[#1d1914] p-4">
                  <div className="flex items-center justify-between gap-2"><span className="text-xs text-[#a99e90]">{STAT_LABELS[key]}</span><span className="font-mono text-lg font-black">{session.state[key]}</span></div>
                  <div className="mt-2 text-[10px] text-[#746b60]">{verdict(session.state[key], key === "threat")}</div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <section className="mt-12 border-t border-white/10 pt-10">
          <div className="flex items-end justify-between gap-4">
            <div><div className="text-[10px] font-bold tracking-[0.24em] text-[#ad9e89]">YOUR CHRONICLE</div><h2 className="mt-2 font-serif text-3xl font-black">十道诏令</h2></div>
            <span className="text-xs text-[#857b6f]">{era.ruler}</span>
          </div>
          <ol className="mt-7 grid gap-3 md:grid-cols-2">
            {session.history.map((record, index) => (
              <li key={`${record.eventId}-${record.choiceId}`} className="flex gap-4 border border-white/10 bg-white/[0.025] p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#8f6e47] font-mono text-xs font-bold text-[#d6b77d]">{String(index + 1).padStart(2, "0")}</span>
                <div><div className="text-xs text-[#8c8174]">{record.eventTitle}</div><div className="mt-1 font-serif text-sm font-bold text-[#e8dfd1]">{record.choiceText}</div></div>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-12 flex flex-col justify-center gap-3 border-t border-white/10 pt-10 sm:flex-row">
          <button type="button" onClick={playAgain} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#8a332e] px-7 text-sm font-black text-white transition hover:bg-[#9b3c35]"><RotateCcw size={17} /> 重启这一世</button>
          <Link href="/eras" className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/20 px-7 text-sm font-black transition hover:border-white/45 hover:bg-white/5">更换历史时期</Link>
          <Link href="/" className="inline-flex min-h-12 items-center justify-center gap-2 px-7 text-sm font-semibold text-[#a79b8c] hover:text-white">返回首页</Link>
        </div>
      </section>
    </main>
  );
}
