import { ArrowDownRight, ArrowUpRight, CircleDollarSign, Coins, Images, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";

const demoStats = { users: 1286, revenue: 38620, generations: 8954, paidUsers: 342 };
const recent = [
  { user: "林晓", action: "购买月度会员", amount: "¥29.00", time: "2 分钟前", color: "#ffd75a" },
  { user: "陈一", action: "生成 6 张漫画", amount: "—", time: "8 分钟前", color: "#8da8ff" },
  { user: "Mia", action: "购买 30 次生成包", amount: "¥30.00", time: "21 分钟前", color: "#93cdb4" },
  { user: "周墨", action: "注册新账号", amount: "—", time: "36 分钟前", color: "#b99ae8" },
];

export default async function AdminDashboard() {
  let stats = demoStats;
  if (prisma) {
    const [users, revenue, generations, paidUsers] = await Promise.all([
      prisma.user.count(),
      prisma.order.aggregate({ where: { status: "PAID" }, _sum: { amount: true } }),
      prisma.generation.count(),
      prisma.membership.count({ where: { status: "ACTIVE", expiresAt: { gt: new Date() } } }),
    ]);
    stats = { users, revenue: (revenue._sum.amount || 0) / 100, generations, paidUsers };
  }
  const cards = [
    { label: "累计用户", value: stats.users.toLocaleString(), icon: Users, change: "+12.5%", up: true, color: "#ffd75a" },
    { label: "累计收入", value: `¥${stats.revenue.toLocaleString()}`, icon: CircleDollarSign, change: "+18.2%", up: true, color: "#ff9b88" },
    { label: "漫画生成", value: stats.generations.toLocaleString(), icon: Images, change: "+9.8%", up: true, color: "#8da8ff" },
    { label: "有效会员", value: stats.paidUsers.toLocaleString(), icon: Coins, change: "-1.4%", up: false, color: "#93cdb4" },
  ];
  return (
    <div className="mx-auto max-w-[1400px]">
      <div><h1 className="font-display text-3xl font-black">运营总览</h1><p className="mt-2 text-sm text-[#706b64]">查看漫格当前的用户、收入和生成情况。</p></div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => <article key={card.label} className="rounded-[20px] border-2 border-[#1f1d1a] bg-white p-5"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-2xl border-2 border-[#1f1d1a]" style={{ background: card.color }}><card.icon size={20} /></span><span className={`flex items-center text-xs font-black ${card.up ? "text-[#27835c]" : "text-[#c34433]"}`}>{card.change} {card.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}</span></div><div className="font-display mt-5 text-3xl font-black">{card.value}</div><div className="mt-1 text-xs font-bold text-[#706b64]">{card.label}</div></article>)}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-[20px] border-2 border-[#1f1d1a] bg-white p-6">
          <div className="flex items-center justify-between"><div><h2 className="font-display text-xl font-black">近 7 日收入</h2><p className="mt-1 text-xs text-[#706b64]">会员与次数包的已支付订单</p></div><span className="rounded-full bg-[#f0e8dc] px-3 py-1.5 text-xs font-black">本周</span></div>
          <div className="mt-8 flex h-[230px] items-end gap-3 border-b border-[#d9d0c5] px-2">
            {[34, 52, 43, 70, 58, 86, 76].map((height, index) => <div key={index} className="flex flex-1 flex-col items-center justify-end gap-2"><div className="w-full rounded-t-lg border-2 border-b-0 border-[#1f1d1a] bg-[#ff654d] transition hover:bg-[#ffd75a]" style={{ height: `${height}%` }} /><span className="text-[10px] text-[#706b64]">周{["一", "二", "三", "四", "五", "六", "日"][index]}</span></div>)}
          </div>
        </section>
        <section className="rounded-[20px] border-2 border-[#1f1d1a] bg-white p-6"><h2 className="font-display text-xl font-black">收入构成</h2><p className="mt-1 text-xs text-[#706b64]">本月已支付订单</p><div className="mx-auto mt-8 grid h-36 w-36 place-items-center rounded-full" style={{ background: "conic-gradient(#ff654d 0 58%, #ffd75a 58% 81%, #8da8ff 81% 100%)" }}><div className="grid h-20 w-20 place-items-center rounded-full bg-white text-center"><div><div className="font-display text-xl font-black">¥12.8k</div><div className="text-[9px] text-[#706b64]">本月收入</div></div></div></div><div className="mt-8 space-y-3 text-xs font-bold"><div className="flex justify-between"><span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#ff654d]" />月度会员</span><span>58%</span></div><div className="flex justify-between"><span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#ffd75a]" />年度会员</span><span>23%</span></div><div className="flex justify-between"><span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#8da8ff]" />次数包</span><span>19%</span></div></div></section>
      </div>

      <section className="mt-6 overflow-hidden rounded-[20px] border-2 border-[#1f1d1a] bg-white"><div className="flex items-center justify-between px-6 py-5"><div><h2 className="font-display text-xl font-black">最新动态</h2><p className="mt-1 text-xs text-[#706b64]">最近发生的用户与交易事件</p></div></div><div className="overflow-x-auto"><table className="admin-table w-full"><thead><tr><th>用户</th><th>行为</th><th>金额</th><th>时间</th></tr></thead><tbody>{recent.map((row) => <tr key={row.user + row.time}><td><span className="mr-3 inline-grid h-8 w-8 place-items-center rounded-full border border-[#1f1d1a] text-xs font-black" style={{ background: row.color }}>{row.user[0]}</span><b>{row.user}</b></td><td>{row.action}</td><td className="font-black">{row.amount}</td><td className="text-[#706b64]">{row.time}</td></tr>)}</tbody></table></div></section>
    </div>
  );
}

