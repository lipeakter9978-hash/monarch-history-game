"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { Check, Eye, ImagePlus, LoaderCircle, Upload } from "lucide-react";
import { comicStyles } from "@/lib/site";

export type CaseItem = { id: string; title: string; imageUrl: string; prompt: string; styleKey: string; published: boolean };

export function CaseManager({ initialCases }: { initialCases: CaseItem[] }) {
  const [items, setItems] = useState(initialCases);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [form, setForm] = useState({ title: "", prompt: "", styleKey: "healing" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function chooseFile(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!file) { setError("请选择一张案例图片"); return; }
    setSaving(true);
    setError("");
    const body = new FormData();
    body.append("file", file);
    body.append("title", form.title);
    body.append("prompt", form.prompt);
    body.append("styleKey", form.styleKey);
    const response = await fetch("/api/admin/cases", { method: "POST", body });
    const data = await response.json();
    setSaving(false);
    if (!response.ok) { setError(data.error || "上传失败"); return; }
    setItems((old) => [data.case, ...old]);
    setForm({ title: "", prompt: "", styleKey: "healing" });
    setFile(null);
    setPreview("");
  }

  return (
    <div className="grid gap-7 xl:grid-cols-[0.78fr_1.22fr]">
      <form onSubmit={submit} className="h-fit overflow-hidden rounded-[20px] border-2 border-[#1f1d1a] bg-white">
        <div className="border-b-2 border-[#1f1d1a] bg-[#ffd75a] px-5 py-4"><h2 className="flex items-center gap-2 font-display text-xl font-black"><ImagePlus size={20} /> 上传新案例</h2><p className="mt-1 text-xs text-[#706b64]">发布后将在首页灵感画廊展示</p></div>
        <div className="space-y-4 p-5">
          <label className="block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-[#aaa197] bg-[#f8f4ed]">
            {preview ? (
              <img src={preview} alt="案例预览" className="aspect-[4/3] w-full object-cover" />
            ) : <span className="grid aspect-[4/3] place-items-center text-center"><span><Upload className="mx-auto" size={26} /><b className="mt-3 block text-sm">点击选择图片</b><small className="mt-1 block text-[#706b64]">JPG、PNG、WEBP，最大 8MB</small></span></span>}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseFile} className="hidden" />
          </label>
          <label className="block"><span className="mb-2 block text-xs font-black">案例标题</span><input required className="field !py-2.5 text-sm" placeholder="例如：凌晨四点的图书馆" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
          <label className="block"><span className="mb-2 block text-xs font-black">漫画风格</span><select className="field !py-2.5 text-sm" value={form.styleKey} onChange={(e) => setForm({ ...form, styleKey: e.target.value })}>{comicStyles.map((style) => <option value={style.key} key={style.key}>{style.name}</option>)}</select></label>
          <label className="block"><span className="mb-2 block text-xs font-black">展示提示词</span><textarea required className="field min-h-[110px] resize-y text-sm leading-6" placeholder="填写生成该案例时使用的故事或提示词" value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} /></label>
          {error && <p className="text-xs font-bold text-[#bd3422]">{error}</p>}
          <button disabled={saving} className="btn-primary w-full disabled:opacity-60">{saving ? <LoaderCircle className="animate-spin" size={16} /> : <Upload size={16} />} 上传并发布</button>
        </div>
      </form>

      <section><div className="mb-4 flex items-center justify-between"><h2 className="font-display text-xl font-black">已发布案例</h2><span className="text-xs font-bold text-[#706b64]">共 {items.length} 个</span></div><div className="grid gap-5 sm:grid-cols-2">{items.map((item) => { const style = comicStyles.find((value) => value.key === item.styleKey) || comicStyles[0]; return <article key={item.id} className="overflow-hidden rounded-[20px] border-2 border-[#1f1d1a] bg-white"><div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#1f1d1a]"><img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" /><span className="absolute left-3 top-3 rounded-full border-2 border-[#1f1d1a] bg-white px-2.5 py-1 text-[10px] font-black">{style.name}</span></div><div className="p-4"><div className="flex items-start justify-between gap-2"><h3 className="font-display text-lg font-black">{item.title}</h3><span className="flex items-center gap-1 text-[10px] font-black text-[#287150]">{item.published ? <><Check size={12} /> 已发布</> : <><Eye size={12} /> 草稿</>}</span></div><p className="mt-2 line-clamp-2 text-xs leading-5 text-[#706b64]">{item.prompt}</p></div></article>; })}</div></section>
    </div>
  );
}
