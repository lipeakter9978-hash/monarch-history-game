"use client";

import { useMemo, useState } from "react";
import { Eraser } from "lucide-react";
import type { Era } from "@/types/game";
import { EraCard } from "./era-card";

const filters = ["全部", "中国", "世界", "军事", "外交", "高难度"] as const;
type Filter = (typeof filters)[number];

export function EraExplorer({ eras }: { eras: Era[] }) {
  const [filter, setFilter] = useState<Filter>("全部");
  const visible = useMemo(() => eras.filter((era) => {
    if (filter === "全部") return true;
    if (filter === "中国" || filter === "世界") return era.region === filter;
    if (filter === "军事") return era.playstyle.includes("军事") || era.playstyle.includes("扩张") || era.playstyle.includes("防御");
    if (filter === "外交") return era.playstyle.includes("外交") || era.challenges.some((item) => item.includes("联盟"));
    return era.difficulty === "艰难" || era.difficulty === "绝境";
  }), [eras, filter]);

  return (
    <>
      <div className="mb-9 flex flex-wrap items-center gap-2 border-y border-[#d4c7b3] py-4">
        <span className="mr-2 text-[11px] font-black tracking-[0.18em] text-[#786a59]">筛选纪元</span>
        {filters.map((item) => (
          <button key={item} type="button" onClick={() => setFilter(item)} className={`min-h-11 border px-4 text-xs font-bold transition ${filter === item ? "border-[#7c302b] bg-[#7c302b] text-white" : "border-[#c6b8a2] bg-[#f6efe2] text-[#5d5144] hover:border-[#7c302b]"}`}>
            {item}
          </button>
        ))}
      </div>
      {visible.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((era) => <EraCard key={era.id} era={era} />)}
        </div>
      ) : (
        <div className="grid min-h-64 place-items-center border border-dashed border-[#c7b9a5] text-center text-[#766959]">
          <div><Eraser className="mx-auto mb-3" /><p>这枚印签下暂无纪元。</p></div>
        </div>
      )}
    </>
  );
}
