import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query", "error", "warn"], // This shows you what's happening under the hood
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;