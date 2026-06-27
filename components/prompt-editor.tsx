"use client";

import { useState } from "react";
import { Check, FileSliders, LoaderCircle, Save, Sparkles } from "lucide-react";

export type PromptRow = { key: string; name: string; type: "FALLBACK" | "STYLE"; styleKey?: string | null; content: string; enabled: boolean };

export function PromptEditor({ initialPrompts }: { initialPrompts: PromptRow[] }) {
  const [prompts, setPrompts] = useState(initialPrompts);
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState("");

  function update(key: string, patch: Partial<PromptRow>) {
    setPrompts((items) => items.map((item) => (item.key === key ? { ...item, ...patch } : item)));
    setSaved(null);
  }

  async function save(prompt: PromptRow) {
    setSaving(prompt.key);
    setError("");
    const response = await fetch("/api/admin/prompts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(prompt) });
    const data = await response.json();
    setSaving(null);
    if (!response.ok) {
      setError(data.error || "保存失败");
      return;
    }
    setSaved(prompt.key);
    window.setTimeout(() => setSaved(null), 1800);
  }

  return (
    <div className="space-y-6">
      {error && <div className="rounded-xl border-2 border-[#de402e] bg-[#fff0ed] px-4 py-3 text-sm font-bold text-[#bd3422]">{error}</div>}
      {prompts.map((prompt) => (
        <article key={prompt.key} className="overflow-hidden rounded-[20px] border-2 border-[#1f1d1a] bg-white">
          <div className={`flex flex-col justify-between gap-3 border-b-2 border-[#1f1d1a] px-5 py-4 sm:flex-row sm:items-center ${prompt.type === "FALLBACK" ? "bg-[#ffd75a]" : "bg-[#f0e8dc]"}`}>
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-[#1f1d1a] bg-white">{prompt.type === "FALLBACK" ? <FileSliders size={18} /> : <Sparkles size={18} />}</span><div><h2 className="font-display text-lg font-black">{prompt.name}</h2><p className="text-[11px] text-[#706b64]">{prompt.type === "FALLBACK" ? "所有生成任务都会使用，风格提示词会追加在它之后" : `风格标识：${prompt.styleKey}`}</p></div></div>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-black"><span>{prompt.enabled ? "已启用" : "已停用"}</span><input type="checkbox" checked={prompt.enabled} onChange={(e) => update(prompt.key, { enabled: e.target.checked })} className="h-5 w-5 accent-[#ff654d]" /></label>
          </div>
          <div className="p-5">
            <textarea value={prompt.content} onChange={(e) => update(prompt.key, { content: e.target.value })} className="field min-h-[150px] resize-y !border-[#c8bfb3] text-sm leading-7" />
            <div className="mt-4 flex items-center justify-between"><span className="text-[11px] text-[#8a837b]">{prompt.content.length} 字 · 修改只影响之后的新任务</span><button onClick={() => save(prompt)} disabled={saving === prompt.key} className="btn-primary !px-4 !py-2.5 text-sm disabled:opacity-60">{saving === prompt.key ? <LoaderCircle className="animate-spin" size={16} /> : saved === prompt.key ? <Check size={16} /> : <Save size={16} />}{saved === prompt.key ? "已保存" : "保存修改"}</button></div>
          </div>
        </article>
      ))}
    </div>
  );
}

