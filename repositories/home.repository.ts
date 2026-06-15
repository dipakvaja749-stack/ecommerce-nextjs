// import  prisma  from "@/lib/prisma";

// export class HomeRepository {
//   async getHomepageData() {
//     const [
//       hero,
//       flashSale,
//       featured,
//       trending,
//       bestSellers,
//       newArrivals,
//       categories,
//       brands,
//     ] = await Promise.all([
//       prisma.heroSection.findMany({
//         where: {
//           isActive: true,
//         },
//         orderBy: {
//           priority: "desc",
//         },
//       }),

//       prisma.product.findMany({
//         where: {
//           flashSale: true,
//           isActive: true,
//         },
//         include: {
//           brand: true,
//           category: true,
//         },
//         take: 10,
//       }),

//       prisma.product.findMany({
//         where: {
//           featured: true,
//           isActive: true,
//         },
//         include: {
//           brand: true,
//           category: true,
//         },
//         take: 10,
//       }),

//       prisma.product.findMany({
//         where: {
//           isActive: true,
//         },
//         include: {
//           brand: true,
//           category: true,
//         },
//         orderBy: {
//           soldCount: "desc",
//         },
//         take: 10,
//       }),

//       prisma.product.findMany({
//         where: {
//           isActive: true,
//         },
//         include: {
//           brand: true,
//           category: true,
//         },
//         orderBy: {
//           soldCount: "desc",
//         },
//         take: 10,
//       }),

//       prisma.product.findMany({
//         where: {
//           isActive: true,
//         },
//         include: {
//           brand: true,
//           category: true,
//         },
//         orderBy: {
//           createdAt: "desc",
//         },
//         take: 10,
//       }),

//       prisma.category.findMany(),

//       prisma.brand.findMany(),
//     ]);

//     return {
//       hero,
//       flashSale,
//       featured,
//       trending,
//       bestSellers,
//       newArrivals,
//       categories,
//       brands,
//     };
//   }
// }

// export const homeRepository =
//   new HomeRepository();
import prisma from "@/lib/prisma";

export class HomeRepository {
  async getHomepageData() {
    const now = new Date();

    const [
      hero,
      flashSaleProducts,
      featured,
      trending,
      bestSellers,
      newArrivals,
      categories,
      brands,
    ] = await Promise.all([

      prisma.heroSection.findMany({
        where: { isActive: true },
        orderBy: { priority: "desc" },
      }),

      // ✅ Expired deals filter + nearest ending first
      prisma.product.findMany({
        where: {
          flashSale: true,
          isActive: true,
          flashSaleEnd: { gte: now },
        },
        include: { brand: true, category: true },
        orderBy: { flashSaleEnd: "asc" },
        take: 8,
      }),

      prisma.product.findMany({
        where: { featured: true, isActive: true },
        include: { brand: true, category: true },
        take: 8,
      }),

      // ✅ trending = latest arrivals (createdAt desc)
      prisma.product.findMany({
        where: { isActive: true },
        include: { brand: true, category: true },
        orderBy: { createdAt: "desc" },
        take: 8,
      }),

      // ✅ bestSellers = most sold
      prisma.product.findMany({
        where: { isActive: true },
        include: { brand: true, category: true },
        orderBy: { soldCount: "desc" },
        take: 8,
      }),

      // ✅ newArrivals = freshest products
      prisma.product.findMany({
        where: { isActive: true },
        include: { brand: true, category: true },
        orderBy: { createdAt: "desc" },
        take: 8,
      }),

      prisma.category.findMany({
        include: { _count: { select: { products: true } } },
      }),

      prisma.brand.findMany({
        include: { _count: { select: { products: true } } },
      }),
    ]);

    return {
      hero,
      // ✅ flashSaleEnd separate return કર
      flashSale: {
        products:     flashSaleProducts,
        flashSaleEnd: flashSaleProducts[0]?.flashSaleEnd?.toISOString() ?? null,
      },
      featured,
      trending,
      bestSellers,
      newArrivals,
      categories,
      brands,
    };
  }
}

export const homeRepository = new HomeRepository();