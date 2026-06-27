import Link from "next/link";
import { Plus } from "lucide-react";
import { HistoryList } from "@/components/history-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export default async function HistoryPage() {
  const session = await requireSession();
  const generations = prisma
    ? await prisma.generation.findMany({ where: { userId: session.id, status: "COMPLETED" }, include: { images: { take: 2, orderBy: { order: "asc" } } }, orderBy: { createdAt: "desc" } })
    : [];
  const items = generations.map((item) => ({ id: item.id, title: item.title || "未命名作品", styleKey: item.styleKey, createdAt: item.createdAt.toISOString(), images: item.images.map((image) => ({ url: image.url })) }));
  return (
    <main className="min-h-screen bg-[#f7efe3]">
      <SiteHeader />
      <div className="mx-auto max-w-[1180px] px-5 py-10">
        <div className="mb-9 flex items-end justify-between"><div><div className="text-xs font-black tracking-[0.2em] text-[#de402e]">MY COMICS</div><h1 className="font-display mt-2 text-4xl font-black">我的漫画</h1><p className="mt-3 text-sm text-[#706b64]">每一次灵感，都好好保存在这里。</p></div><Link href="/create" className="btn-primary"><Plus size={17} /> 新建创作</Link></div>
        <HistoryList initialItems={items} />
      </div>
      <SiteFooter />
    </main>
  );
}

