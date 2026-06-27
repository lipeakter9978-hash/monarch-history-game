import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string; product?: string }> }) {
  const query = await searchParams;
  return (
    <main className="paper-grid grid min-h-screen place-items-center p-5">
      <div className="comic-card w-full max-w-lg p-9 text-center">
        <Brand />
        <span className="mx-auto mt-9 grid h-20 w-20 place-items-center rounded-full border-[3px] border-[#1f1d1a] bg-[#b8e2ca] comic-shadow-sm"><Check size={36} strokeWidth={3} /></span>
        <h1 className="font-display mt-7 text-3xl font-black">购买成功，创作力已到账！</h1>
        <p className="mt-3 text-sm leading-7 text-[#706b64]">{query.product || "会员权益"} 已生效。现在可以继续画你的故事了。</p>
        <div className="mt-6 rounded-2xl bg-[#f0e8dc] px-4 py-3 text-xs text-[#706b64]">订单号：{query.order || "演示订单"}</div>
        <Link href="/create" className="btn-primary mt-7 w-full"><Sparkles size={17} /> 继续创作</Link>
      </div>
    </main>
  );
}
