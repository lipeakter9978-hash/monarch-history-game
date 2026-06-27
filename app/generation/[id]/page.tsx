import { GenerationView } from "@/components/generation-view";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export default async function GenerationPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  const { id } = await params;
  const generation = prisma
    ? await prisma.generation.findFirst({ where: { id, userId: session.id }, include: { images: { orderBy: { order: "asc" } } } })
    : null;
  const initialData = generation
    ? {
        id: generation.id,
        title: generation.title || "未命名故事",
        styleKey: generation.styleKey,
        createdAt: generation.createdAt.toISOString(),
        images: generation.images.map((image) => ({ url: image.url, prompt: image.prompt, order: image.order })),
      }
    : null;
  return (
    <main className="min-h-screen bg-[#f7efe3]">
      <SiteHeader />
      <GenerationView id={id} initialData={initialData} />
      <SiteFooter />
    </main>
  );
}

