import { Search, UserRoundCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";

const demoUsers = [
  { id: "U-1028", name: "林晓", email: "linxiao@example.com", plan: "月度会员", credits: 8, generations: 42, revenue: 87, createdAt: "2026-06-03" },
  { id: "U-1027", name: "陈一", email: "chenyi@example.com", plan: "免费用户", credits: 0, generations: 3, revenue: 0, createdAt: "2026-06-11" },
  { id: "U-1026", name: "Mia", email: "mia@example.com", plan: "年度会员", credits: 26, generations: 89, revenue: 229, createdAt: "2026-05-19" },
  { id: "U-1025", name: "周墨", email: "zhoumo@example.com", plan: "月度会员", credits: 2, generations: 18, revenue: 29, createdAt: "2026-06-16" },
  { id: "U-1024", name: "许远", email: "xuyuan@example.com", plan: "免费用户", credits: 10, generations: 11, revenue: 12, createdAt: "2026-06-18" },
];

export default async function AdminUsersPage() {
  const users = prisma ? await prisma.user.findMany({ include: { membership: true, _count: { select: { generations: true } }, orders: { where: { status: "PAID" }, select: { amount: true } } }, orderBy: { createdAt: "desc" }, take: 100 }) : null;
  const rows = users?.map((user) => ({ id: user.id.slice(-6), name: user.name || "未设置", email: user.email, plan: user.membership?.status === "ACTIVE" ? user.membership.plan : "免费用户", credits: user.credits, generations: user._count.generations, revenue: user.orders.reduce((sum, order) => sum + order.amount, 0) / 100, createdAt: user.createdAt.toISOString().slice(0, 10) })) || demoUsers;
  return <div className="mx-auto max-w-[1400px]"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h1 className="font-display text-3xl font-black">账号记录</h1><p className="mt-2 text-sm text-[#706b64]">查看用户身份、生成次数、购买记录和剩余次数。</p></div><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#706b64]" size={16} /><input className="field !w-64 !py-2.5 !pl-9 text-sm" placeholder="搜索邮箱或昵称" /></div></div><div className="mt-7 overflow-hidden rounded-[20px] border-2 border-[#1f1d1a] bg-white"><div className="flex items-center justify-between px-5 py-4"><span className="flex items-center gap-2 text-sm font-black"><UserRoundCheck size={18} /> 共 {rows.length} 个账号</span><span className="text-xs text-[#706b64]">演示仅展示前 100 条</span></div><div className="overflow-x-auto"><table className="admin-table w-full whitespace-nowrap"><thead><tr><th>用户</th><th>会员状态</th><th>生成次数</th><th>剩余次数</th><th>累计收入</th><th>注册日期</th></tr></thead><tbody>{rows.map((user) => <tr key={user.id}><td><div className="font-black">{user.name}</div><div className="mt-1 text-xs text-[#706b64]">{user.email}</div></td><td><span className={`rounded-full px-2.5 py-1 text-xs font-black ${user.plan === "免费用户" ? "bg-[#eee8df] text-[#706b64]" : "bg-[#ffd75a]"}`}>{user.plan}</span></td><td>{user.generations}</td><td>{user.credits}</td><td className="font-black">¥{user.revenue.toFixed(2)}</td><td className="text-[#706b64]">{user.createdAt}</td></tr>)}</tbody></table></div></div></div>;
}

