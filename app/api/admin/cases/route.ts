import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { saveImage } from "@/lib/storage";

const textSchema = z.object({ title: z.string().min(1).max(80), prompt: z.string().min(5).max(5000), styleKey: z.string().min(1).max(40) });

export async function POST(request: Request) {
  const session = await getSession();
  if (session?.role !== "ADMIN") return NextResponse.json({ error: "无权操作" }, { status: 403 });
  const form = await request.formData();
  const file = form.get("file");
  const parsed = textSchema.safeParse({ title: form.get("title"), prompt: form.get("prompt"), styleKey: form.get("styleKey") });
  if (!parsed.success || !(file instanceof File)) return NextResponse.json({ error: "请完整填写案例信息" }, { status: 400 });
  if (!file.type.startsWith("image/") || file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "图片格式不支持或超过 8MB" }, { status: 400 });
  const extension = file.name.split(".").pop()?.toLowerCase() || "webp";
  const key = `cases/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${extension}`;
  const imageUrl = await saveImage(Buffer.from(await file.arrayBuffer()), key, file.type);
  const item = prisma
    ? await prisma.caseStudy.create({ data: { ...parsed.data, imageUrl, storageKey: key, published: true } })
    : { id: `demo-case-${Date.now()}`, ...parsed.data, imageUrl, published: true };
  return NextResponse.json({ case: item });
}

