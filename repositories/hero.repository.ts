// // import { prisma } from "@/lib/prisma";

// // export class HeroRepository {

// //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// //   static create(data: any) {
// //     return prisma.heroSection.create({ data });
// //   }

// //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// //   static update(id: string, data: any) {
// //     return prisma.heroSection.update({
// //       where: { id },
// //       data,
// //     });
// //   }

// //   static delete(id: string) {
// //     return prisma.heroSection.delete({
// //       where: { id },
// //     });
// //   }

// //   static findAllAdmin() {
// //     return prisma.heroSection.findMany({
// //       orderBy: { priority: "desc" },
// //     });
// //   }

// //   static findActive(now: Date) {
// //     return prisma.heroSection.findMany({
// //       where: {
// //         isActive: true,
// //         AND: [
// //           {
// //             OR: [
// //               { startDate: null },
// //               { startDate: { lte: now } },
// //             ],
// //           },
// //           {
// //             OR: [
// //               { endDate: null },
// //               { endDate: { gte: now } },
// //             ],
// //           },
// //         ],
// //       },
// //       orderBy: { priority: "desc" },
// //     });
// //   }
// // }
// import { prisma } from "@/lib/prisma";

// export class HeroRepository {

//   static create(data: unknown) {
//     return prisma.heroSection.create({
//       data,
//     });
//   }

//   static update(
//     id: string,
//     data: unknown
//   ) {
//     return prisma.heroSection.update({
//       where: { id },
//       data,
//     });
//   }

//   static delete(id: string) {
//     return prisma.heroSection.delete({
//       where: { id },
//     });
//   }

//   static findAllAdmin() {
//     return prisma.heroSection.findMany({
//       orderBy: {
//         priority: "desc",
//       },
//     });
//   }
// }


import prisma from "@/lib/prisma";


export class HeroRepository {

  static async getActiveHeroes() {
    return await prisma.heroSection.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        priority: "asc",
      },
    });
  }

  static async getAllHeroes() {
    return await prisma.heroSection.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static async createHero(data: any) {
    return await prisma.heroSection.create({
      data,
    });
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static async updateHero(id: string, data: any) {
  return prisma.heroSection.update({
    where: { id },
    data,
  });
}

static async toggleHero(id: string) {
  const hero = await prisma.heroSection.findUnique({ where: { id } });

  return prisma.heroSection.update({
    where: { id },
    data: {
      isActive: !hero?.isActive,
    },
  });
}

static async deleteHero(id: string) {
  return prisma.heroSection.delete({
    where: { id },
  });
}
}