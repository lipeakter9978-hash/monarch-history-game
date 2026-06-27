import { Check, Coins, Crown, Sparkles } from "lucide-react";
import { PurchaseButton } from "@/components/pricing-actions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { creditPacks, plans } from "@/lib/site";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#fffaf2]">
      <SiteHeader />
      <section className="paper-grid border-b-2 border-[#1f1d1a] px-5 py-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] px-4 py-2 text-xs font-black comic-shadow-sm"><Crown size={15} /> 解锁完整创作力</span>
        <h1 className="font-display mt-6 text-5xl font-black sm:text-6xl">故事没有字数限制，<br />灵感也不该有。</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#706b64]">会员解锁更长文本和每日额度；偶尔多画几组，也可以单独购买生成次数。</p>
      </section>
      <section className="mx-auto max-w-[980px] px-5 py-16">
        <div className="grid gap-7 md:grid-cols-2">
          {plans.map((plan) => (
            <article key={plan.id} className={`relative rounded-[26px] border-[3px] border-[#1f1d1a] p-7 ${plan.featured ? "bg-[#ff654d] text-white comic-shadow" : "bg-white"}`}>
              {plan.featured && <span className="absolute -top-4 right-6 rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] px-4 py-1.5 text-xs font-black text-[#1f1d1a]">最受欢迎</span>}
              <div className="flex items-center gap-3"><span className={`grid h-11 w-11 place-items-center rounded-2xl border-2 border-[#1f1d1a] ${plan.featured ? "bg-[#ffd75a] text-[#1f1d1a]" : "bg-[#f0e8dc]"}`}><Crown size={20} /></span><div><h2 className="font-display text-2xl font-black">{plan.name}</h2><p className={`text-xs ${plan.featured ? "text-white/70" : "text-[#706b64]"}`}>{plan.description}</p></div></div>
              <div className="mt-7"><span className="font-display text-5xl font-black">¥{plan.price}</span><span className={plan.featured ? "text-white/70" : "text-[#706b64]"}> / {plan.unit}</span></div>
              <ul className="my-7 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex items-center gap-2.5 text-sm font-bold"><Check size={17} className={plan.featured ? "text-[#ffd75a]" : "text-[#3f9b73]"} /> {feature}</li>)}</ul>
              <PurchaseButton productId={plan.id} label={`选择${plan.name}`} primary={!plan.featured} />
            </article>
          ))}
        </div>

        <div className="mt-16 text-center"><div className="text-xs font-black tracking-[0.2em] text-[#de402e]">EXTRA CREDITS</div><h2 className="font-display mt-2 text-3xl font-black">只想多画几次？</h2><p className="mt-3 text-sm text-[#706b64]">次数包永久有效，会员今日额度用完后自动抵扣。</p></div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {creditPacks.map((pack, index) => <article key={pack.id} className={`rounded-[22px] border-2 border-[#1f1d1a] bg-white p-6 ${index === 1 ? "comic-shadow" : ""}`}><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#ffd75a]"><Coins size={19} /></span>{index === 1 && <span className="text-xs font-black text-[#de402e]">性价比之选</span>}</div><div className="font-display mt-5 text-3xl font-black">{pack.credits} 次</div><div className="mb-5 mt-2 text-sm text-[#706b64]">¥{pack.price} · ¥{(pack.price / pack.credits).toFixed(1)}/次</div><PurchaseButton productId={pack.id} label="购买次数包" /></article>)}
        </div>

        <div className="mt-14 rounded-[24px] border-2 border-[#1f1d1a] bg-[#f0e8dc] p-7 text-center"><Sparkles className="mx-auto" size={23} /><h3 className="font-display mt-3 text-xl font-black">演示环境不会真实扣款</h3><p className="mt-2 text-xs leading-6 text-[#706b64]">当前支付渠道为 Mock。你提供正式商户配置后，将替换为真实支付页面和安全回调。</p></div>
      </section>
      <SiteFooter />
    </main>
  );
}

