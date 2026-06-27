import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Era } from "@/types/game";

export function EraCard({ era, featured = false }: { era: Era; featured?: boolean }) {
  return (
    <article className={`group overflow-hidden border border-[#c9bca7] bg-[#f8f1e4] shadow-[0_18px_55px_rgba(31,23,16,0.08)] ${featured ? "lg:min-h-[500px]" : ""}`}>
      <Link href={`/game/${era.id}`} className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8f302b]">
        <div className={`relative overflow-hidden ${featured ? "aspect-[5/3] lg:aspect-[4/3]" : "aspect-[16/10]"}`}>
          <Image src={era.image} alt={`${era.name}历史场景`} fill sizes={featured ? "(max-width: 1024px) 100vw, 33vw" : "(max-width: 768px) 100vw, 50vw"} className="object-cover transition duration-700 group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15110c]/90 via-transparent to-black/15" />
          <div className="absolute left-4 top-4 flex gap-2">
            <span className="border border-white/35 bg-black/45 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">{era.difficulty}</span>
            <span className="border border-white/25 bg-black/35 px-2.5 py-1 text-[11px] font-bold text-white/90 backdrop-blur">{era.playstyle}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <div className="mb-2 flex items-center gap-2 text-xs tracking-[0.18em] text-white/70"><MapPin size={12} /> {era.civilization} · {era.years}</div>
            <h3 className="font-serif text-3xl font-black tracking-wide">{era.name}</h3>
            <p className="mt-1 font-serif text-sm text-[#e6d7bd]">{era.subtitle}</p>
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <p className="min-h-14 text-sm leading-7 text-[#5e554a]">{era.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {era.challenges.map((tag) => <span key={tag} className="border border-[#cfc1aa] bg-[#efe5d4] px-2.5 py-1 text-[11px] font-semibold text-[#6c5a45]">{tag}</span>)}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[#d9cdbb] pt-4 text-sm font-black text-[#772c28]">
            开始这一世 <ArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={18} />
          </div>
        </div>
      </Link>
    </article>
  );
}
