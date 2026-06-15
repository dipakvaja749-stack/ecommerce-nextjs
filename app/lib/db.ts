// // import { PrismaClient } from "@prisma/client";

// // const prisma = new PrismaClient();

// // export async function checkDatabaseConnection(): Promise<boolean> {
// //   try {
// //     await prisma.$queryRaw`SELECT 1`;
// //     return true;
// //   } catch (error) {
// //     console.error("Database connection failed:", error);
// //     return false;
// //   }
// // }
//  import { PrismaClient } from "@prisma/client";

// // ─── Singleton Fix for Next.js Hot Reload ─────────────────────────────────
// // Next.js dev mode re-evaluates modules on every save, creating new
// // PrismaClient instances each time and exhausting DB connections.
// // Storing the instance on `globalThis` prevents this.

// declare global {
//   // eslint-disable-next-line no-var
//   var prisma: PrismaClient | undefined;
// }

// export const prisma =
//   global.prisma ??
//   new PrismaClient({
//     log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
//   });

// if (process.env.NODE_ENV !== "production") {
//   global.prisma = prisma;
// }

// // ─── Database Helper Functions ─────────────────────────────────────────────

// export async function checkDatabaseConnection(): Promise<boolean> {
//   try {
//     await prisma.$queryRaw`SELECT 1`;
//     return true;
//   } catch (error) {
//     console.error("Database connection failed:", error);
//     return false;
//   }
// }

// export async function disconnectDatabase(): Promise<void> {
//   await prisma.$disconnect();
// }

import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

declare global {
  var prisma: PrismaClient | undefined;
}

function createPrismaClient() {
  const adapter = new PrismaNeon({
    connectionString: process.env.DATABASE_URL!,
  });
  return new PrismaClient({ adapter });
}

export const prisma = global.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}

export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    console.error("Database connection failed:", error);
    return false;
  }
}