import type { LucideIcon } from "lucide-react";
import { BookOpen, Coins, Crown, Eye, Flame, Handshake, Heart, Scale, Swords, TrendingUp } from "lucide-react";
import { STAT_KEYS, STAT_LABELS, type NationState, type StatKey } from "@/types/game";

const icons: Record<StatKey, LucideIcon> = {
  economy: TrendingUp,
  military: Swords,
  diplomacy: Handshake,
  people: Heart,
  stability: Scale,
  culture: BookOpen,
  ideology: Eye,
  treasury: Coins,
  legitimacy: Crown,
  threat: Flame,
};

function barColor(key: StatKey, value: number) {
  if (key === "threat") return value >= 70 ? "#b54a3d" : value >= 45 ? "#b78b4f" : "#668269";
  return value >= 70 ? "#607d63" : value >= 40 ? "#ad834b" : "#a8463b";
}

export function StatePanel({ state, compact = false }: { state: NationState; compact?: boolean }) {
  return (
    <div className={compact ? "grid grid-cols-5 gap-2" : "space-y-4"} aria-label="国家状态">
      {STAT_KEYS.map((key) => {
        const Icon = icons[key];
        const value = state[key];
        if (compact && !["economy", "military", "people", "stability", "threat"].includes(key)) return null;
        return (
          <div key={key} className={compact ? "min-w-0 text-center" : "group"}>
            <div className={`flex items-center ${compact ? "mb-1 justify-center gap-1" : "mb-1.5 justify-between"}`}>
              <span className="flex items-center gap-2 text-[11px] font-semibold text-[#9f9587]">
                <Icon size={compact ? 12 : 14} /> <span>{STAT_LABELS[key]}</span>
              </span>
              {!compact && <span className="font-mono text-xs font-bold text-[#eee5d5]">{value}</span>}
            </div>
            {compact ? (
              <div className="font-mono text-xs font-black text-white">{value}</div>
            ) : (
              <div className="h-1.5 overflow-hidden bg-white/10">
                <div className="h-full transition-[width] duration-700" style={{ width: `${value}%`, backgroundColor: barColor(key, value) }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
