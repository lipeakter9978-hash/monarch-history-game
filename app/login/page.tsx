import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";
import { LoginForm } from "@/components/login-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ mode?: string; next?: string }> }) {
  const query = await searchParams;
  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_0.9fr]">
      <section className="paper-grid flex flex-col border-r-0 border-[#1f1d1a] px-6 py-7 lg:border-r-2 lg:px-14">
        <div className="flex items-center justify-between">
          <Brand />
          <Link href="/" className="flex items-center gap-2 text-sm font-extrabold text-[#706b64] hover:text-[#1f1d1a]"><ArrowLeft size={16} /> 回到首页</Link>
        </div>
        <div className="mx-auto flex w-full max-w-[900px] flex-1 items-center justify-center py-12">
          <LoginForm initialMode={query.mode === "register" ? "register" : "login"} nextPath={query.next} />
        </div>
      </section>
      <section className="noise relative hidden overflow-hidden bg-[#ff654d] p-14 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-20 -top-16 h-64 w-64 rounded-full border-[40px] border-[#ffd75a] opacity-80" />
        <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] px-4 py-2 text-xs font-black comic-shadow-sm"><Sparkles size={14} /> 已有 12,800+ 个故事变成漫画</div>
        <div className="relative z-10">
          <blockquote className="font-display max-w-xl text-5xl font-black leading-[1.15] text-white">“原来我写下的那个雨夜，真的可以被看见。”</blockquote>
          <div className="mt-7 flex items-center gap-3 text-white/75">
            <div className="h-10 w-10 rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a]" />
            <div><div className="text-sm font-black text-white">阿远</div><div className="text-xs">第 27 次在漫格创作</div></div>
          </div>
        </div>
      </section>
    </main>
  );
}

