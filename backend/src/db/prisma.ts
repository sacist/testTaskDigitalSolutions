import { PrismaClient } from "../prisma/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg";
import { getEnv } from "../helpers/get-env"

const connectionString=getEnv('DATABASE_URL')
const adapter = new PrismaPg({ connectionString })

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
}

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  })

export default prisma