import Link from "next/link";
import { Brand } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#1f1d1a] bg-[#1f1d1a] text-white">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 px-5 py-10 sm:flex-row sm:items-center">
        <div>
          <Brand />
          <p className="mt-4 max-w-md text-sm leading-6 text-white/60">让每一段值得记住的文字，都拥有自己的画面。</p>
        </div>
        <div className="flex gap-7 text-sm font-bold text-white/70">
          <Link href="/create" className="hover:text-white">开始创作</Link>
          <Link href="/pricing" className="hover:text-white">会员方案</Link>
          <Link href="/login" className="hover:text-white">登录</Link>
        </div>
      </div>
    </footer>
  );
}

