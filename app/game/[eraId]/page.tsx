import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GameShell } from "@/components/game/game-shell";
import { eras, getEra } from "@/data/eras";

export function generateStaticParams() {
  return eras.map((era) => ({ eraId: era.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ eraId: string }> }): Promise<Metadata> {
  const { eraId } = await params;
  const era = getEra(eraId);
  return { title: era ? `${era.name}｜问鼎` : "历史未载｜问鼎", description: era?.summary };
}

export default async function GamePage({ params }: { params: Promise<{ eraId: string }> }) {
  const { eraId } = await params;
  const era = getEra(eraId);
  if (!era) notFound();
  return <GameShell era={era} />;
}
