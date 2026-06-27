"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import JSZip from "jszip";
import { ArrowLeft, Check, Download, ImageDown, LoaderCircle, RefreshCcw, Sparkles } from "lucide-react";
import { comicStyles, demoCases } from "@/lib/site";

type GenerationData = {
  id: string;
  title: string;
  styleKey: string;
  createdAt: string;
  demo?: boolean;
  images: { url: string; prompt: string; order: number }[];
};

export function GenerationView({ id, initialData }: { id: string; initialData?: GenerationData | null }) {
  const [data, setData] = useState<GenerationData | null>(initialData || null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (data) return;
    const cached = sessionStorage.getItem(`generation:${id}`);
    if (cached) {
      queueMicrotask(() => setData(JSON.parse(cached)));
      return;
    }
    queueMicrotask(() => setData({
      id,
      title: "凌晨四点的图书馆",
      styleKey: "healing",
      createdAt: new Date().toISOString(),
      demo: true,
      images: demoCases.map((item, index) => ({ url: item.image, prompt: item.prompt, order: index + 1 })),
    }));
  }, [data, id]);

  async function downloadAll() {
    if (!data) return;
    setDownloading(true);
    try {
      const zip = new JSZip();
      await Promise.all(data.images.map(async (image) => {
        const response = await fetch(image.url);
        zip.file(`漫格-${data.title}-${image.order}.webp`, await response.blob());
      }));
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `漫格-${data.title}.zip`;
      anchor.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }

  if (!data) return <div className="grid min-h-[65vh] place-items-center"><LoaderCircle className="animate-spin" size={32} /></div>;
  const style = comicStyles.find((item) => item.key === data.styleKey) ?? comicStyles[0];

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-10">
      <Link href="/create" className="mb-7 inline-flex items-center gap-2 text-sm font-black text-[#706b64] hover:text-[#1f1d1a]"><ArrowLeft size={16} /> 返回创作台</Link>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1f1d1a] bg-[#b8e2ca] px-3 py-1.5 text-xs font-black"><Check size={14} /> 已完成</span>
            {data.demo && <span className="rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] px-3 py-1.5 text-xs font-black">演示模式</span>}
          </div>
          <h1 className="font-display text-4xl font-black sm:text-5xl">{data.title}</h1>
          <p className="mt-3 text-sm text-[#706b64]">{style.name} · {data.images.length} 张 · {new Date(data.createdAt).toLocaleString("zh-CN")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/create" className="btn-secondary"><RefreshCcw size={16} /> 再创作一组</Link>
          <button onClick={downloadAll} disabled={downloading} className="btn-primary disabled:opacity-60">
            {downloading ? <LoaderCircle className="animate-spin" size={17} /> : <Download size={17} />} 下载整组
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-7 sm:grid-cols-2">
        {data.images.map((image, index) => (
          <article key={`${image.url}-${index}`} className="group overflow-hidden rounded-[24px] border-[3px] border-[#1f1d1a] bg-white comic-shadow">
            <div className="relative aspect-square overflow-hidden bg-[#ede6dc]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.url} alt={`漫画分镜 ${image.order}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
              <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full border-2 border-[#1f1d1a] bg-white font-display text-sm font-black comic-shadow-sm">{String(image.order).padStart(2, "0")}</span>
              <a href={image.url} download target="_blank" className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a] opacity-0 shadow-[3px_3px_0_#1f1d1a] transition group-hover:opacity-100" title="下载这张图片"><ImageDown size={19} /></a>
            </div>
            <details className="border-t-[3px] border-[#1f1d1a] bg-white px-5 py-4">
              <summary className="cursor-pointer text-sm font-black">查看这幅画的分镜提示</summary>
              <p className="mt-3 text-xs leading-6 text-[#706b64]">{image.prompt}</p>
            </details>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[24px] border-2 border-[#1f1d1a] bg-[#ffd75a] p-7 sm:flex-row">
        <div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#1f1d1a] bg-white"><Sparkles size={21} /></span><div><div className="font-display text-xl font-black">这一组还满意吗？</div><div className="mt-1 text-xs text-[#706b64]">换一种画风，同一个故事会有完全不同的气质。</div></div></div>
        <Link href="/create" className="btn-secondary whitespace-nowrap">换种风格再画</Link>
      </div>
    </div>
  );
}
