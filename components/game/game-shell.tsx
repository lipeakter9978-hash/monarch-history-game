"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, BookmarkCheck, Check, RotateCcw, ScrollText } from "lucide-react";
import type { Era } from "@/types/game";
import { STAT_LABELS, type StatKey } from "@/types/game";
import { getEvent, resolveEventNarrative } from "@/lib/game-engine";
import { useGameSession } from "@/hooks/use-game-session";
import { GameHeader } from "./game-header";
import { StatePanel } from "./state-panel";

const effectEntries = (effects: Partial<Record<StatKey, number>>) =>
  Object.entries(effects) as [StatKey, number][];

export function GameShell({ era }: { era: Era }) {
  const router = useRouter();
  const { session, choose, advance, restart } = useGameSession(era);
  const event = session ? getEvent(era, session.currentEventId) : era.events[0];
  const copy = session ? resolveEventNarrative(event, session.flags) : { narrative: event.narrative, report: event.report };
  const turn = Math.min((session?.history.length ?? 0) + (session?.pendingChoice ? 0 : 1), 10);
  const progress = Math.min(((session?.history.length ?? 0) / 10) * 100, 100);

  useEffect(() => {
    if (!session || session.pendingChoice || session.finished) return;
    const onKeyDown = (keyboardEvent: KeyboardEvent) => {
      const index = Number(keyboardEvent.key) - 1;
      const option = event.choices[index];
      if (option) choose(event, option);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [choose, event, session]);

  useEffect(() => {
    if (session?.finished) router.replace(`/ending/${era.id}`);
  }, [era.id, router, session?.finished]);

  const mainChanges = session?.pendingChoice ? effectEntries(session.pendingChoice.effects) : [];

  if (!session) {
    return <main className="grid min-h-screen place-items-center bg-[#14120f] text-[#d7cbb9]"><span className="animate-pulse tracking-[0.25em]">翻开史册…</span></main>;
  }

  const handleAdvance = () => {
    const next = advance();
    if (next?.finished) router.push(`/ending/${era.id}`);
  };

  const handleRestart = () => {
    restart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#15130f] text-[#eee7da]">
      <GameHeader compact />
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#181511]/95 px-4 py-3 backdrop-blur lg:hidden">
        <StatePanel state={session.state} compact />
      </div>

      <section className="relative min-h-[255px] overflow-hidden border-b border-white/10 sm:min-h-[310px]">
        <Image src={era.image} alt={`${era.name}场景`} fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,11,8,.94)_0%,rgba(13,11,8,.68)_42%,rgba(13,11,8,.2)_75%),linear-gradient(0deg,#15130f_0%,transparent_60%)]" />
        <div className="relative mx-auto flex min-h-[255px] max-w-[1240px] items-end px-5 py-8 sm:min-h-[310px] sm:py-10">
          <div className="max-w-2xl">
            <Link href="/eras" className="mb-5 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-white/65 hover:text-white"><ArrowLeft size={14} /> 返回时代选择</Link>
            <div className="text-xs font-bold tracking-[0.26em] text-[#c9a46f]">{era.civilization} · {era.years}</div>
            <h1 className="mt-3 font-serif text-4xl font-black tracking-[0.08em] text-white sm:text-6xl">{era.name}</h1>
            <p className="mt-3 max-w-xl font-serif text-sm leading-7 text-white/70 sm:text-base">{era.background}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-7 px-5 py-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-10 xl:grid-cols-[285px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-6 border border-white/10 bg-[#1c1914] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] text-[#a89c8d]">NATIONAL PULSE</div>
                <h2 className="mt-1 font-serif text-lg font-bold">国势十维</h2>
              </div>
              <BookmarkCheck size={19} className="text-[#b98c55]" />
            </div>
            <div className="mt-5"><StatePanel state={session.state} /></div>
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="text-[10px] font-bold tracking-[0.2em] text-[#a89c8d]">INNER COURT</div>
              <div className="mt-3 space-y-3">
                {era.characters.map((character) => (
                  <div key={character.name}>
                    <div className="text-xs font-bold text-[#e8ddcc]">{character.name} · {character.role}</div>
                    <div className="mt-1 text-[11px] leading-5 text-[#928778]">{character.stance}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <div className="text-[10px] font-bold tracking-[0.24em] text-[#a99c8a]">TURN {turn.toString().padStart(2, "0")} / 10</div>
              <div className="mt-2 h-1 w-44 overflow-hidden bg-white/10 sm:w-64"><div className="h-full bg-[#9e3b34] transition-[width] duration-700" style={{ width: `${progress}%` }} /></div>
            </div>
            <button type="button" onClick={handleRestart} className="inline-flex min-h-11 items-center gap-2 px-3 text-xs font-semibold text-[#aca092] transition hover:text-white"><RotateCcw size={14} /> 重开本纪</button>
          </div>

          <article className="border border-[#b9aa92] bg-[#f4ecde] text-[#272119] shadow-[0_24px_70px_rgba(0,0,0,.26)]">
            <div className="border-b border-[#cfc2ad] px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-black tracking-[0.2em] text-[#87372f]">{event.chapter}</span>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#796d5f]"><ScrollText size={13} /> {event.speaker}</span>
              </div>
            </div>

            {!session.pendingChoice ? (
              <div key={event.id} className="animate-reveal px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
                <h2 className="font-serif text-3xl font-black tracking-wide text-[#241d16] sm:text-4xl">{event.title}</h2>
                <p className="mt-6 whitespace-pre-line font-serif text-[16px] leading-8 text-[#453b30] sm:text-[18px] sm:leading-9">{copy.narrative}</p>
                <blockquote className="mt-7 border-l-2 border-[#9e3b34] bg-[#e8dece] px-5 py-4 font-serif text-sm italic leading-7 text-[#66584a]">{copy.report}</blockquote>
                <div className="mt-9 border-t border-[#d7c9b5] pt-7">
                  <div className="mb-4 text-[11px] font-black tracking-[0.22em] text-[#817262]">请下诏令</div>
                  <div className="space-y-3">
                    {event.choices.map((option, index) => (
                      <button key={option.id} type="button" onClick={() => choose(event, option)} className="group flex min-h-[78px] w-full items-center gap-4 border border-[#cbbba3] bg-[#fbf6ec] px-4 py-4 text-left transition hover:-translate-y-0.5 hover:border-[#8e3730] hover:bg-white hover:shadow-[0_8px_22px_rgba(57,38,20,.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e3730] sm:px-5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#b8a68e] font-mono text-xs font-bold text-[#7f6d58] group-hover:border-[#8e3730] group-hover:bg-[#8e3730] group-hover:text-white">{index + 1}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-base font-bold text-[#312820] sm:text-lg">{option.text}</span>
                          <span className="mt-1 block text-xs leading-5 text-[#7b6e5f]">{option.hint}</span>
                        </span>
                        <ArrowRight size={17} className="shrink-0 text-[#9b8972] transition group-hover:translate-x-1 group-hover:text-[#8e3730]" />
                      </button>
                    ))}
                  </div>
                  <p className="mt-4 text-right text-[10px] text-[#9a8c79]">可使用键盘数字 1—3 选择</p>
                </div>
              </div>
            ) : (
              <div className="animate-reveal px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
                <div className="mx-auto max-w-2xl text-center">
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-[#9c473f] bg-[#9c473f] text-white"><Check size={22} /></div>
                  <div className="mt-5 text-[11px] font-black tracking-[0.24em] text-[#8f3730]">诏令已下</div>
                  <h2 className="mt-3 font-serif text-2xl font-black sm:text-3xl">{session.pendingChoice.choiceText}</h2>
                  <p className="mt-6 font-serif text-base leading-8 text-[#55483b] sm:text-lg">{session.pendingChoice.consequence}</p>
                  <div className="mt-7 flex flex-wrap justify-center gap-2">
                    {mainChanges.map(([key, value]) => (
                      <span key={key} className={`border px-3 py-1.5 text-xs font-bold ${value > 0 ? "border-[#84977d] bg-[#e5ecdf] text-[#50644c]" : "border-[#bb7a70] bg-[#f1dfda] text-[#8b3f36]"}`}>
                        {STAT_LABELS[key]} {value > 0 ? "+" : ""}{value}
                      </span>
                    ))}
                  </div>
                  <button type="button" onClick={handleAdvance} className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 bg-[#802e29] px-7 text-sm font-black text-white shadow-[4px_4px_0_#332219] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#332219]">
                    {session.nextEventId ? "翻至下一页" : "封存本纪，查看结局"} <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            )}
          </article>
          <div className="mt-4 flex items-center justify-between text-[11px] text-[#82776a]">
            <span>所有数值均限制在 0—100</span>
            <span className="inline-flex items-center gap-1.5"><BookmarkCheck size={13} /> 已自动存档</span>
          </div>
        </div>
      </div>
    </main>
  );
}
