import Link from "next/link";
import { Coins, LogOut, Shield, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";
import { getSession } from "@/lib/session";

export async function SiteHeader() {
  const session = await getSession();
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#1f1d1a] bg-[#fffaf2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm font-bold md:flex">
          <Link href="/#cases" className="hover:text-[#de402e]">案例灵感</Link>
          <Link href="/create" className="hover:text-[#de402e]">开始创作</Link>
          <Link href="/pricing" className="hover:text-[#de402e]">会员与次数</Link>
          {session && <Link href="/history" className="hover:text-[#de402e]">我的作品</Link>}
        </nav>
        <div className="flex items-center gap-2.5">
          {session ? (
            <>
              <Link href="/pricing" className="hidden items-center gap-1.5 rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] px-3 py-2 text-xs font-extrabold sm:flex">
                <Coins size={15} /> 3 次
              </Link>
              {session.role === "ADMIN" && (
                <Link href="/admin" className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#1f1d1a] bg-white" title="管理后台">
                  <Shield size={17} />
                </Link>
              )}
              <div className="hidden text-right sm:block">
                <div className="text-xs font-extrabold">{session.name}</div>
                <div className="text-[10px] text-[#706b64]">创作会员</div>
              </div>
              <form action="/api/auth/logout" method="post">
                <button className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-2 border-[#1f1d1a] bg-white hover:bg-[#ffd75a]" title="退出登录">
                  <LogOut size={17} />
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden text-sm font-extrabold sm:block">登录</Link>
              <Link href="/login?mode=register" className="btn-primary !px-4 !py-2.5 !text-sm">
                <Sparkles size={15} /> 免费创作
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

