import Link from "next/link";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="漫格首页">
      <span className="relative grid h-10 w-10 rotate-[-4deg] place-items-center rounded-[12px] border-2 border-[#1f1d1a] bg-[#ff654d] shadow-[3px_3px_0_#1f1d1a]">
        <span className="absolute left-[7px] top-[7px] h-2.5 w-2.5 rounded-full bg-[#ffd75a]" />
        <span className="absolute bottom-[7px] right-[7px] h-3 w-4 rounded-[4px] border-2 border-[#1f1d1a] bg-white" />
      </span>
      {!compact && (
        <span className="font-display text-[23px] font-black tracking-[-0.08em]">
          漫格<span className="ml-2 align-middle text-[10px] font-bold tracking-[0.15em] text-[#706b64]">STORYFRAME</span>
        </span>
      )}
    </Link>
  );
}

