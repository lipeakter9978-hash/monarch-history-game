import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hasDatabase, prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/session";

const schema = z.object({
  name: z.string().min(1).max(30),
  email: z.email().transform((value) => value.toLowerCase()),
  password: z.string().min(8).max(72),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "请完整填写信息，密码至少 8 位" }, { status: 400 });

  const { name, email, password } = parsed.data;
  if (!hasDatabase) {
    await setSessionCookie({ id: `demo-${Date.now()}`, email, name, role: "USER" });
    return NextResponse.json({ ok: true });
  }

  const existing = await prisma!.user.findUnique({ where: { email } });
  if (existing) return NextResponse.json({ error: "该邮箱已注册" }, { status: 409 });
  const user = await prisma!.user.create({
    data: { email, name, passwordHash: await hash(password, 12) },
  });
  await setSessionCookie({ id: user.id, email: user.email, name: user.name || "创作者", role: user.role });
  return NextResponse.json({ ok: true });
}

