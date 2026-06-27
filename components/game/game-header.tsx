import Link from "next/link";
import { BookOpenText, Landmark } from "lucide-react";

export function GameHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="relative z-40 border-b border-white/10 bg-[#11100e]/95 text-[#f5efe1] backdrop-blur-xl">
      <div className={`mx-auto flex max-w-[1240px] items-center justify-between px-5 ${compact ? "h-16" : "h-[72px]"}`}>
        <Link href="/" className="group flex items-center gap-3" aria-label="返回问鼎首页">
          <span className="grid h-10 w-10 place-items-center border border-[#b88b57]/70 bg-[#8f302b] text-sm font-black text-white shadow-[3px_3px_0_#2b2118] transition group-hover:-translate-y-0.5">
            问
          </span>
          <span>
            <span className="block font-serif text-lg font-black tracking-[0.24em]">问鼎</span>
            <span className="hidden text-[9px] uppercase tracking-[0.24em] text-[#bdb4a5] sm:block">Chronicle of Crowns</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold text-[#d7cebf]">
          <Link href="/eras" className="flex min-h-11 items-center gap-2 px-3 transition hover:text-white sm:px-4">
            <Landmark size={16} /> <span className="hidden sm:inline">选择时代</span>
          </Link>
          <Link href="/#rules" className="hidden min-h-11 items-center gap-2 px-4 transition hover:text-white md:flex">
            <BookOpenText size={16} /> 如何游玩
          </Link>
        </nav>
      </div>
    </header>
  );
}
