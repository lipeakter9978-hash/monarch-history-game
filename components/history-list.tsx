"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, Images, Plus } from "lucide-react";
import { comicStyles, demoCases } from "@/lib/site";

type HistoryItem = { id: string; title: string; styleKey: string; createdAt: string; images: { url: string }[] };

export function HistoryList({ initialItems }: { initialItems: HistoryItem[] }) {
  const [items, setItems] = useState(initialItems);
  useEffect(() => {
    if (initialItems.length) return;
    const cached = JSON.parse(localStorage.getItem("storyframe_history") || "[]") as HistoryItem[];
    queueMicrotask(() => setItems(cached));
  }, [initialItems.length]);

  if (!items.length) {
    return (
      <div className="comic-card grid min-h-[360px] place-items-center p-8 text-center">
        <div><span className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a]"><Images size={27} /></span><h2 className="font-display mt-5 text-2xl font-black">这里还没有作品</h2><p className="mt-2 text-sm text-[#706b64]">完成第一组漫画后，它会自动出现在这里。</p><Link href="/create" className="btn-primary mt-6"><Plus size={17} /> 开始创作</Link></div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const style = comicStyles.find((value) => value.key === item.styleKey) ?? comicStyles[0];
        return (
          <Link href={`/generation/${item.id}`} key={item.id} className="group overflow-hidden rounded-[22px] border-2 border-[#1f1d1a] bg-white transition hover:-translate-y-1 hover:shadow-[5px_5px_0_#1f1d1a]">
            <div className="grid aspect-[4/3] grid-cols-2 gap-1 overflow-hidden border-b-2 border-[#1f1d1a] bg-[#e8dfd3]">
              {(item.images.length ? item.images : demoCases.slice(0, 2).map((item) => ({ url: item.image }))).slice(0, 2).map((image, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={index} src={image.url} alt="作品预览" className="h-full w-full object-cover" />
              ))}
            </div>
            <div className="p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-display text-lg font-black">{item.title}</h3><div className="mt-2 flex items-center gap-3 text-[11px] text-[#706b64]"><span className="rounded-full px-2 py-1 font-black text-[#1f1d1a]" style={{ background: style.color }}>{style.name}</span><span className="flex items-center gap-1"><Clock3 size={12} /> {new Date(item.createdAt).toLocaleDateString("zh-CN")}</span></div></div><ArrowRight size={18} className="mt-1 transition group-hover:translate-x-1" /></div></div>
          </Link>
        );
      })}
    </div>
  );
}
