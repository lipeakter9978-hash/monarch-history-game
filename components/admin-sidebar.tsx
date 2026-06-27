"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookImage, ChevronLeft, CircleDollarSign, FileSliders, LayoutDashboard, LogOut, Users } from "lucide-react";
import { Brand } from "@/components/brand";

const nav = [
  { href: "/admin", label: "总览", icon: LayoutDashboard },
  { href: "/admin/users", label: "账号记录", icon: Users },
  { href: "/admin/orders", label: "收入与订单", icon: CircleDollarSign },
  { href: "/admin/prompts", label: "提示词配置", icon: FileSliders },
  { href: "/admin/cases", label: "案例管理", icon: BookImage },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-[248px] flex-col border-r-2 border-[#1f1d1a] bg-[#fffaf2] lg:flex">
      <div className="border-b-2 border-[#1f1d1a] px-5 py-5"><Brand /></div>
      <div className="px-5 pt-6 text-[10px] font-black tracking-[0.2em] text-[#989087]">管理中心</div>
      <nav className="mt-3 flex-1 space-y-1.5 px-3">
        {nav.map((item) => {
          const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
          return <Link key={item.href} href={item.href} className={`flex items-center gap-3 rounded-xl border-2 px-3.5 py-3 text-sm font-extrabold transition ${active ? "border-[#1f1d1a] bg-[#ffd75a] shadow-[2px_2px_0_#1f1d1a]" : "border-transparent text-[#706b64] hover:bg-[#f0e8dc] hover:text-[#1f1d1a]"}`}><item.icon size={18} /> {item.label}</Link>;
        })}
      </nav>
      <div className="space-y-2 border-t-2 border-[#1f1d1a] p-3">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-[#706b64] hover:bg-[#f0e8dc]"><ChevronLeft size={18} /> 返回网站</Link>
        <form action="/api/auth/logout" method="post"><button className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-[#706b64] hover:bg-[#f0e8dc]"><LogOut size={18} /> 退出登录</button></form>
      </div>
    </aside>
  );
}

