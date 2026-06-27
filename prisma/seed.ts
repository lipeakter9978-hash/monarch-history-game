import { hash } from "bcryptjs";
import { createRequire } from "node:module";
import { comicStyles, defaultFallbackPrompt } from "../lib/site";

const require = createRequire(import.meta.url);
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@storyframe.cn";
  const password = process.env.ADMIN_PASSWORD || "Admin123!";
  await prisma.user.upsert({
    where: { email },
    update: { role: "ADMIN" },
    create: { email, name: "管理员", passwordHash: await hash(password, 12), role: "ADMIN" },
  });
  await prisma.promptTemplate.upsert({
    where: { key: "fallback" },
    update: {},
    create: { key: "fallback", name: "兜底提示词", type: "FALLBACK", content: defaultFallbackPrompt },
  });
  for (const style of comicStyles) {
    await prisma.promptTemplate.upsert({
      where: { key: `style-${style.key}` },
      update: {},
      create: {
        key: `style-${style.key}`,
        name: `${style.name}提示词`,
        type: "STYLE",
        styleKey: style.key,
        content: style.prompt,
      },
    });
  }
}

main().finally(() => prisma.$disconnect());
