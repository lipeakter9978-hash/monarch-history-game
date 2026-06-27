import { prisma } from "@/lib/prisma";

export type QuotaResult = {
  source: "daily" | "credit";
  textLimit: number;
  dailyLimit: number;
};

function todayInChina() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
}

export async function consumeQuota(userId: string, textLength: number): Promise<QuotaResult> {
  if (!prisma) {
    if (textLength > 5000) throw new Error("演示模式下文本最多 5000 字");
    return { source: "daily", textLimit: 5000, dailyLimit: 10 };
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { membership: true },
  });
  if (!user) throw new Error("用户不存在");

  const activeMember =
    user.membership?.status === "ACTIVE" && user.membership.expiresAt.getTime() > Date.now()
      ? user.membership
      : null;
  const textLimit = activeMember?.textLimit ?? 500;
  const dailyLimit = activeMember?.dailyLimit ?? 1;

  if (textLength > textLimit) {
    throw new Error(`当前身份最多提交 ${textLimit} 字，请升级会员后重试`);
  }

  return prisma.$transaction(async (tx) => {
    const usage = await tx.dailyUsage.upsert({
      where: { userId_date: { userId, date: todayInChina() } },
      create: { userId, date: todayInChina(), count: 0 },
      update: {},
    });

    if (usage.count < dailyLimit) {
      await tx.dailyUsage.update({ where: { id: usage.id }, data: { count: { increment: 1 } } });
      return { source: "daily" as const, textLimit, dailyLimit };
    }

    if (user.credits > 0) {
      await tx.user.update({ where: { id: userId }, data: { credits: { decrement: 1 } } });
      return { source: "credit" as const, textLimit, dailyLimit };
    }

    throw new Error("今日免费次数已用完，请购买次数包或明天再来");
  });
}

