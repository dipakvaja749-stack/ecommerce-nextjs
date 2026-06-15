// // // // import { PrismaClient } from "@prisma/client";

// // // // const globalForPrisma =
// // // //   globalThis as unknown as {
// // // //     prisma: PrismaClient | undefined;
// // // //   };

// // // // const prisma =
// // // //   globalForPrisma.prisma ??
// // // //   new PrismaClient();

// // // // if (
// // // //   process.env.NODE_ENV !==
// // // //   "production"
// // // // ) {
// // // //   globalForPrisma.prisma =
// // // //     prisma;
// // // // }

// // // // export default prisma;
// // // // app/lib/prisma.ts
// // // import { PrismaClient } from "@prisma/client";

// // // const globalForPrisma = globalThis as unknown as {
// // //   prisma: PrismaClient | undefined;
// // // };

// // // const prisma =
// // //   globalForPrisma.prisma ??
// // //   new PrismaClient();

// // // if (process.env.NODE_ENV !== "production") {  // ✅ string comparison
// // //   globalForPrisma.prisma = prisma;
// // // }

// // // export default prisma;
// // // import { PrismaClient } from "@prisma/client";

// // // const globalForPrisma =
// // //   globalThis as unknown as {
// // //     prisma: PrismaClient | undefined;
// // //   };

// // // const prisma =
// // //   globalForPrisma.prisma ??
// // //   new PrismaClient();

// // // if (process.env.NODE_ENV !== "production") {
// // //   globalForPrisma.prisma = prisma;
// // // }

// // // export default prisma;
// // import { PrismaClient } from "@prisma/client";

// // const globalForPrisma = global as unknown as {
// //   prisma: PrismaClient;
// // };

// // export const prisma =
// //   globalForPrisma.prisma ||
// //   new PrismaClient();

// // if (process.env.NODE_ENV !== "production") {
// //   globalForPrisma.prisma = prisma;
// // }
// // import { PrismaClient } from "@prisma/client";

// // const globalForPrisma =
// //   globalThis as unknown as {
// //     prisma: PrismaClient | undefined;
// //   };

// // const prisma =
// //   globalForPrisma.prisma ??
// //   new PrismaClient();

// // if (process.env.NODE_ENV !== "production") {
// //   globalForPrisma.prisma = prisma;
// // }

// // export default prisma;
// // import { PrismaClient } from "@prisma/client";

// // const globalForPrisma = globalThis as unknown as {
// //   prisma: PrismaClient | undefined;
// // };

// // export const prisma =
// //   globalForPrisma.prisma ?? new PrismaClient();

// // if (process.env.NODE_ENV !== "production") {
// //   globalForPrisma.prisma = prisma;
// // }
// // import { PrismaClient } from "@prisma/client";

// // const globalForPrisma = globalThis as unknown as {
// //   prisma: PrismaClient | undefined;
// // };

// // const prisma =
// //   globalForPrisma.prisma ??
// //   new PrismaClient();

// // if (process.env.NODE_ENV !== "production") {
// //   globalForPrisma.prisma = prisma;
// // }

// // export default prisma;
// import { PrismaClient } from "@prisma/client";

// const globalForPrisma = globalThis as unknown as {
//   prisma?: PrismaClient;
// };

// export const prisma =
//   globalForPrisma.prisma ??
//   new PrismaClient({
//     log: ["query", "error", "warn"],
//   });

// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

// export default prisma;
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const connectionString = process.env.DATABASE_URL!;

const adapter = new PrismaNeon({ connectionString });

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;