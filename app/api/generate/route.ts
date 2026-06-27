import { NextResponse } from "next/server";
import { z } from "zod";
import { generateComic } from "@/lib/ai";
import { comicStyles } from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { consumeQuota } from "@/lib/quota";
import { getSession } from "@/lib/session";

export const maxDuration = 300;

const schema = z.object({
  sourceText: z.string().min(10, "至少输入 10 个字").max(5000),
  styleKey: z.string().refine((value) => comicStyles.some((style) => style.key === value)),
  panelCount: z.number().int().refine((value) => [2, 4, 6, 8].includes(value)),
  aspectRatio: z.enum(["1:1", "16:9", "9:16"]),
});

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "请先登录" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "创作参数不正确" }, { status: 400 });

  try {
    const input = parsed.data;
    const quota = await consumeQuota(session.id, input.sourceText.length);
    let generationId = `demo-${Date.now()}`;
    if (prisma) {
      const generation = await prisma.generation.create({
        data: {
          userId: session.id,
          sourceText: input.sourceText,
          styleKey: input.styleKey,
          panelCount: input.panelCount,
          aspectRatio: input.aspectRatio,
          status: "GENERATING",
          consumedSource: quota.source,
        },
      });
      generationId = generation.id;
    }

    const result = await generateComic({ ...input, generationId });
    if (prisma) {
      await prisma.generation.update({
        where: { id: generationId },
        data: {
          title: result.title,
          status: "COMPLETED",
          completedAt: new Date(),
          images: { create: result.images },
        },
      });
    }
    return NextResponse.json({ id: generationId, ...result, styleKey: input.styleKey, createdAt: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "生成失败，请稍后重试" }, { status: 400 });
  }
}

