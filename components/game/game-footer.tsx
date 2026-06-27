import Link from "next/link";

export function GameFooter() {
  return (
    <footer className="border-t border-[#3a3026] bg-[#11100e] text-[#aca295]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-9 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-serif text-base font-bold tracking-[0.18em] text-[#eee5d5]">问鼎 · 君主决策录</div>
          <p className="mt-2 text-xs leading-6">历史提供困局，选择留下责任。剧情为历史氛围下的可玩演绎。</p>
        </div>
        <div className="flex gap-6 font-semibold">
          <Link href="/" className="hover:text-white">首页</Link>
          <Link href="/eras" className="hover:text-white">全部时代</Link>
        </div>
      </div>
    </footer>
  );
}
