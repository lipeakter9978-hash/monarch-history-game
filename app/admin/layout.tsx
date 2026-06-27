import { Bell, Menu } from "lucide-react";
import { AdminSidebar } from "@/components/admin-sidebar";
import { requireAdmin } from "@/lib/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  return (
    <div className="min-h-screen bg-[#f4f0e9] lg:pl-[248px]">
      <AdminSidebar />
      <header className="sticky top-0 z-40 flex h-[70px] items-center justify-between border-b-2 border-[#1f1d1a] bg-white/95 px-5 backdrop-blur lg:px-8">
        <div className="flex items-center gap-3"><button className="grid h-10 w-10 place-items-center rounded-xl border-2 border-[#1f1d1a] lg:hidden"><Menu size={19} /></button><div><div className="text-sm font-black">漫格管理后台</div><div className="text-[10px] text-[#706b64]">数据更新于刚刚</div></div></div>
        <div className="flex items-center gap-3"><button className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-[#1f1d1a] bg-white"><Bell size={17} /><span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border border-white bg-[#ff654d]" /></button><div className="text-right"><div className="text-xs font-black">{session.name}</div><div className="text-[10px] text-[#706b64]">超级管理员</div></div><span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] text-sm font-black">管</span></div>
      </header>
      <main className="p-5 lg:p-8">{children}</main>
    </div>
  );
}

