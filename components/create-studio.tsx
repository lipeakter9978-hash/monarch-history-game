"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Crown, FileText, ImageIcon, LoaderCircle, Sparkles, WandSparkles } from "lucide-react";
import { comicStyles } from "@/lib/site";

const samples = [
  "夜里十一点，城市最后一家旧书店正准备打烊。店主忽然发现，书架最深处亮起一束蓝光，一条透明的小鲸鱼从书页里游了出来……",
  "少年错过了回家的末班车，却在空荡荡的站台等来一列开往星海的银色地铁。车门打开时，里面坐着十年后的自己。",
];

export function CreateStudio({ userName }: { userName: string }) {
  const router = useRouter();
  const [sourceText, setSourceText] = useState(samples[0]);
  const [styleKey, setStyleKey] = useState("healing");
  const [panelCount, setPanelCount] = useState(4);
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "16:9" | "9:16">("1:1");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stage, setStage] = useState("正在读懂你的故事…");

  async function submit() {
    if (sourceText.trim().length < 10) {
      setError("故事至少需要 10 个字");
      return;
    }
    setLoading(true);
    setError("");
    const stages = ["正在拆解剧情与节奏…", "正在统一角色与场景…", "正在绘制漫画分镜…"];
    let index = 0;
    const timer = window.setInterval(() => {
      setStage(stages[Math.min(index, stages.length - 1)]);
      index += 1;
    }, 900);
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sourceText, styleKey, panelCount, aspectRatio }),
    });
    const data = await response.json();
    window.clearInterval(timer);
    if (!response.ok) {
      setLoading(false);
      setError(data.error || "生成失败，请稍后重试");
      return;
    }
    sessionStorage.setItem(`generation:${data.id}`, JSON.stringify(data));
    const oldHistory = JSON.parse(localStorage.getItem("storyframe_history") || "[]");
    localStorage.setItem("storyframe_history", JSON.stringify([data, ...oldHistory].slice(0, 20)));
    router.push(`/generation/${data.id}`);
  }

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-9">
      {loading && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#1f1d1a]/75 p-5 backdrop-blur-sm">
          <div className="comic-card w-full max-w-md p-8 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-[#1f1d1a] bg-[#ffd75a]">
              <LoaderCircle size={34} className="animate-spin" />
            </div>
            <h2 className="font-display mt-6 text-2xl font-black">{stage}</h2>
            <p className="mt-3 text-sm leading-6 text-[#706b64]">演示模式大约需要 2 秒；接入真实模型后时间取决于图片张数。</p>
            <div className="mt-6 flex justify-center gap-2">{Array.from({ length: panelCount }).map((_, i) => <span key={i} className="h-2 w-8 animate-pulse-soft rounded-full bg-[#ff654d]" style={{ animationDelay: `${i * 120}ms` }} />)}</div>
          </div>
        </div>
      )}

      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs font-black tracking-[0.2em] text-[#de402e]">CREATION STUDIO</div>
          <h1 className="font-display mt-2 text-4xl font-black">下午好，{userName}。来画点什么？</h1>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border-2 border-[#1f1d1a] bg-white px-4 py-3 comic-shadow-sm">
          <Crown size={19} className="text-[#de8b00]" />
          <div><div className="text-xs font-black">创作会员</div><div className="text-[11px] text-[#706b64]">今日剩余 10 次 · 5000 字</div></div>
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-[1.14fr_0.86fr]">
        <section className="comic-card overflow-hidden">
          <div className="flex items-center justify-between border-b-2 border-[#1f1d1a] bg-[#ffd75a] px-6 py-4">
            <div className="flex items-center gap-2 font-display text-xl font-black"><FileText size={20} /> 你的故事</div>
            <button onClick={() => setSourceText(samples[Math.floor(Math.random() * samples.length)])} className="cursor-pointer rounded-full border-2 border-[#1f1d1a] bg-white px-3 py-1.5 text-xs font-black hover:bg-[#fffaf2]">换个示例</button>
          </div>
          <div className="p-6">
            <textarea value={sourceText} onChange={(e) => setSourceText(e.target.value)} className="field min-h-[310px] resize-none !border-[#c8bfb3] !bg-[#fffdf9] !p-5 text-[15px] leading-8" placeholder="在这里粘贴小说片段、故事梗概或一段灵感……" maxLength={5000} />
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-[#706b64]">建议保留明确的人物、地点和事件，画面会更连贯</span>
              <span className={`font-black ${sourceText.length > 4500 ? "text-[#de402e]" : "text-[#706b64]"}`}>{sourceText.length} / 5000</span>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-[22px] border-2 border-[#1f1d1a] bg-white p-5">
            <div className="mb-4 flex items-center gap-2 font-display text-lg font-black"><Sparkles size={19} /> 选择画风</div>
            <div className="grid grid-cols-2 gap-3">
              {comicStyles.map((style) => (
                <button key={style.key} onClick={() => setStyleKey(style.key)} className={`relative cursor-pointer rounded-2xl border-2 p-3 text-left transition ${styleKey === style.key ? "border-[#1f1d1a] shadow-[3px_3px_0_#1f1d1a] -translate-y-0.5" : "border-[#d9d0c5] hover:border-[#1f1d1a]"}`} style={{ background: styleKey === style.key ? style.color : "#fff" }}>
                  <div className="text-sm font-black">{style.name}</div>
                  <div className="mt-1 text-[10px] text-[#706b64]">{style.description}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[22px] border-2 border-[#1f1d1a] bg-white p-5">
            <div className="mb-4 flex items-center gap-2 font-display text-lg font-black"><ImageIcon size={19} /> 画面设置</div>
            <label className="text-xs font-extrabold text-[#706b64]">图片张数</label>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {[2, 4, 6, 8].map((count) => <button key={count} onClick={() => setPanelCount(count)} className={`cursor-pointer rounded-xl border-2 py-2 text-sm font-black ${panelCount === count ? "border-[#1f1d1a] bg-[#ffd75a]" : "border-[#ddd5ca] bg-white"}`}>{count} 张</button>)}
            </div>
            <label className="mt-5 block text-xs font-extrabold text-[#706b64]">画面比例</label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["1:1", "16:9", "9:16"] as const).map((ratio) => <button key={ratio} onClick={() => setAspectRatio(ratio)} className={`cursor-pointer rounded-xl border-2 py-2 text-sm font-black ${aspectRatio === ratio ? "border-[#1f1d1a] bg-[#f0e8dc]" : "border-[#ddd5ca] bg-white"}`}>{ratio}</button>)}
            </div>
          </section>

          {error && <div className="rounded-2xl border-2 border-[#de402e] bg-[#fff0ed] px-4 py-3 text-sm font-bold text-[#bd3422]">{error}</div>}
          <button onClick={submit} disabled={loading} className="btn-primary w-full !py-4 !text-base disabled:opacity-60"><WandSparkles size={20} /> 生成 {panelCount} 张漫画</button>
          <p className="text-center text-[11px] text-[#8a837b]">本次优先使用今日会员次数，不足时自动使用次数包</p>
        </aside>
      </div>
    </div>
  );
}

