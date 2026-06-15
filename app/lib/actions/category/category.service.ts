// "use server";
// import  prisma  from "@/lib/prisma";

// import {
//   CreateCategoryPayload,
//   UpdateCategoryPayload,
// } from "./category.types";

// export async function getCategoriesService() {
//   return prisma.category.findMany({
//     orderBy: {
//       createdAt: "desc",
//     },
//   });
// }

// export async function getCategoryByIdService(
//   id: string
// ) {
//   return prisma.category.findUnique({
//     where: {
//       id,
//     },
//   });
// }

// export async function createCategoryService(
//   data: CreateCategoryPayload & {
//     slug: string;
//   }
// ) {
//   return prisma.category.create({
//     data,
//   });
// }

// export async function updateCategoryService(
//   id: string,
//   data: UpdateCategoryPayload
// ) {
//   return prisma.category.update({
//     where: {
//       id,
//     },

//     data,
//   });
// }

// // export async function deleteCategoryService(
// //   id: string
// // ) {
// //   return prisma.category.delete({
// //     where: {
// //       id,
// //     },
// //   });
// // }
// export async function deleteCategoryService(
//   id: string
// ) {
//   // Check products using this category
//   const existingProducts =
//     await prisma.product.findFirst({
//       where: {
//         categoryId: id,
//       },
//     });

//   // If products exist
//   if (existingProducts) {
//     throw new Error(
//       "Cannot delete category because products exist"
//     );
//   }

//   // Delete category
//   return prisma.category.delete({
//     where: {
//       id,
//     },
//   });
// }
"use server";

import prisma from "@/lib/prisma";
import { getRedisClient } from "@/app/lib/redis";

import {
  CreateCategoryPayload,
  UpdateCategoryPayload,
} from "./category.types";

/**
 * GET ALL CATEGORIES
 */
export async function getCategoriesService() {
  const redis = await getRedisClient();

  const cacheKey = "categories";

  const cachedCategories =
    await redis.get(cacheKey);

  if (cachedCategories) {
    console.log(
      "✅ Categories fetched from Redis"
    );

    return JSON.parse(
      cachedCategories
    );
  }

  console.log(
    "✅ Categories fetched from Database"
  );

  const categories =
    await prisma.category.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

  await redis.set(
    cacheKey,
    JSON.stringify(categories),
    {
      EX: 300,
    }
  );

  return categories;
}

/**
 * GET CATEGORY BY ID
 */
export async function getCategoryByIdService(
  id: string
) {
  return prisma.category.findUnique({
    where: {
      id,
    },
  });
}

/**
 * CREATE CATEGORY
 */
export async function createCategoryService(
  data: CreateCategoryPayload & {
    slug: string;
  }
) {
  const category =
    await prisma.category.create({
      data,
    });

  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("categories"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Category Cache Cleared"
  );

  return category;
}

/**
 * UPDATE CATEGORY
 */
export async function updateCategoryService(
  id: string,
  data: UpdateCategoryPayload
) {
  const category =
    await prisma.category.update({
      where: {
        id,
      },
      data,
    });

  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("categories"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Category Cache Cleared"
  );

  return category;
}

/**
 * DELETE CATEGORY
 */
export async function deleteCategoryService(
  id: string
) {
  const existingProducts =
    await prisma.product.findFirst({
      where: {
        categoryId: id,
      },
    });

  if (existingProducts) {
    throw new Error(
      "Cannot delete category because products exist"
    );
  }

  const category =
    await prisma.category.delete({
      where: {
        id,
      },
    });

  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("categories"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Category Cache Cleared"
  );

  return category;
}