import { createRequire } from "node:module";

const globalForPrisma = globalThis as unknown as { prisma?: unknown };

export const hasDatabase = Boolean(process.env.DATABASE_URL);

function createClient() {
  if (!hasDatabase) return null;
  const require = createRequire(import.meta.url);
  const { PrismaClient } = require("@prisma/client");
  return globalForPrisma.prisma ?? new PrismaClient();
}

// Prisma 客户端只在配置数据库后加载，演示模式无需下载原生引擎。
export const prisma: any = createClient();

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}
