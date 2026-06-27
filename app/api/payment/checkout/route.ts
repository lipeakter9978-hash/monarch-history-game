import { NextResponse } from "next/server";
import { z } from "zod";
import { creditPacks, plans } from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const schema = z.object({ productId: z.string() });

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "请先登录" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "商品参数不正确" }, { status: 400 });
  const plan = plans.find((item) => item.id === parsed.data.productId);
  const pack = creditPacks.find((item) => item.id === parsed.data.productId);
  if (!plan && !pack) return NextResponse.json({ error: "商品不存在" }, { status: 404 });
  const provider = process.env.PAYMENT_PROVIDER || "mock";
  if (provider !== "mock") {
    return NextResponse.json({ error: `支付渠道 ${provider} 尚未填写商户配置` }, { status: 503 });
  }

  const orderNo = `SF${Date.now()}${Math.floor(Math.random() * 900 + 100)}`;
  if (prisma) {
    await prisma.$transaction(async (tx) => {
      await tx.order.create({
        data: {
          userId: session.id,
          orderNo,
          type: plan ? "MEMBERSHIP" : "CREDITS",
          productName: plan?.name || `${pack!.credits} 次生成包`,
          amount: (plan?.price || pack!.price) * 100,
          credits: pack?.credits || 0,
          status: "PAID",
          provider: "mock",
          paidAt: new Date(),
        },
      });
      if (pack) await tx.user.update({ where: { id: session.id }, data: { credits: { increment: pack.credits } } });
      if (plan) {
        const days = plan.id === "yearly" ? 365 : 30;
        await tx.membership.upsert({
          where: { userId: session.id },
          create: { userId: session.id, plan: plan.id, expiresAt: new Date(Date.now() + days * 86400000), dailyLimit: plan.id === "yearly" ? 15 : 10, textLimit: 5000 },
          update: { plan: plan.id, status: "ACTIVE", startsAt: new Date(), expiresAt: new Date(Date.now() + days * 86400000), dailyLimit: plan.id === "yearly" ? 15 : 10, textLimit: 5000 },
        });
      }
    });
  }
  return NextResponse.json({ checkoutUrl: `/payment/success?order=${orderNo}&product=${encodeURIComponent(plan?.name || `${pack!.credits} 次生成包`)}` });
}

