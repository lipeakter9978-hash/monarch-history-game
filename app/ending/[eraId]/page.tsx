import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EndingView } from "@/components/game/ending-view";
import { eras, getEra } from "@/data/eras";

export function generateStaticParams() {
  return eras.map((era) => ({ eraId: era.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ eraId: string }> }): Promise<Metadata> {
  const { eraId } = await params;
  const era = getEra(eraId);
  return { title: era ? `${era.name}结局｜问鼎` : "结局｜问鼎" };
}

export default async function EndingPage({ params }: { params: Promise<{ eraId: string }> }) {
  const { eraId } = await params;
  const era = getEra(eraId);
  if (!era) notFound();
  return <EndingView era={era} />;
}
