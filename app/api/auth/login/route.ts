import { compare } from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hasDatabase, prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/session";

const schema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  password: z.string().min(6),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "请输入正确的邮箱和密码" }, { status: 400 });

  const { email, password } = parsed.data;
  if (!hasDatabase) {
    const isAdmin = email === "admin@storyframe.cn" && password === "Admin123!";
    const isUser = email === "demo@storyframe.cn" && password === "Demo123!";
    if (!isAdmin && !isUser) {
      return NextResponse.json({ error: "演示账号或密码不正确" }, { status: 401 });
    }
    await setSessionCookie({
      id: isAdmin ? "demo-admin" : "demo-user",
      email,
      name: isAdmin ? "管理员" : "小漫",
      role: isAdmin ? "ADMIN" : "USER",
    });
    return NextResponse.json({ ok: true, role: isAdmin ? "ADMIN" : "USER" });
  }

  const user = await prisma!.user.findUnique({ where: { email } });
  if (!user || !(await compare(password, user.passwordHash))) {
    return NextResponse.json({ error: "邮箱或密码不正确" }, { status: 401 });
  }
  await setSessionCookie({
    id: user.id,
    email: user.email,
    name: user.name || "创作者",
    role: user.role,
  });
  return NextResponse.json({ ok: true, role: user.role });
}

