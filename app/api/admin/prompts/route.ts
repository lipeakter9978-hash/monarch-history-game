import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const schema = z.object({
  key: z.string().min(1).max(80),
  name: z.string().min(1).max(80),
  type: z.enum(["FALLBACK", "STYLE"]),
  styleKey: z.string().nullable().optional(),
  content: z.string().min(10).max(10000),
  enabled: z.boolean(),
});

export async function PATCH(request: Request) {
  const session = await getSession();
  if (session?.role !== "ADMIN") return NextResponse.json({ error: "无权操作" }, { status: 403 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "提示词内容不完整" }, { status: 400 });
  if (prisma) {
    const data = parsed.data;
    await prisma.promptTemplate.upsert({
      where: { key: data.key },
      create: data,
      update: { name: data.name, type: data.type, styleKey: data.styleKey, content: data.content, enabled: data.enabled },
    });
  }
  return NextResponse.json({ ok: true });
}

