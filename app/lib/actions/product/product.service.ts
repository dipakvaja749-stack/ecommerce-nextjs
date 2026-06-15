// // "use server";

// // import prisma from "@/app/lib/prisma";

// // import {
// //   CreateProductPayload,
// //   UpdateProductPayload,
// // } from "./product.types";

// // export async function getProductsService() {
// //   return prisma.product.findMany({
// //     include: {
// //       category: true,
// //       brand: true,
// //     },

// //     orderBy: {
// //       createdAt: "desc",
// //     },
// //   });
// // }

// // export async function getProductByIdService(
// //   id: string
// // ) {
// //   return prisma.product.findUnique({
// //     where: {
// //       id,
// //     },

// //     include: {
// //       category: true,
// //       brand: true,
// //     },
// //   });
// // }

// // export async function createProductService(
// //   data: CreateProductPayload
// // ) {
// //   return prisma.product.create({
// //     data,
// //   });
// // }

// // export async function updateProductService(
// //   id: string,
// //   data: UpdateProductPayload
// // ) {
// //   return prisma.product.update({
// //     where: {
// //       id,
// //     },

// //     data,
// //   });
// // }

// // // export async function deleteProductService(
// // //   id: string
// // // ) {
// // //   return prisma.product.delete({
// // //     where: {
// // //       id,
// // //     },
// // //   });
// // // }
// // export async function deleteProductService(
// //   id: string
// // ) {
// //   // First delete inventory logs
// //   await prisma.inventoryLog.deleteMany({
// //     where: {
// //       productId: id,
// //     },
// //   });

// //   // Then delete product
// //   return prisma.product.delete({
// //     where: {
// //       id,
// //     },
// //   });
// // }

// "use server";

// import { generateSlug } from "@/app/lib/slug";

// import {
//   createProductRepo,
//   deleteProductRepo,
//   getProductByIdRepo,
//   getProductBySlugRepo,
//   getProductsRepo,
//   updateProductRepo,
// } from "./product.repository";

// import {
//   CreateProductPayload,
//   UpdateProductPayload,
// } from "./product.types";
// import  prisma  from "@/lib/prisma";
// import { getRedisClient } from "../../redis";
// // export async function getProductsService() {
// //   return getProductsRepo();
// // }

// export async function getProductsService() {
//   const redis = await getRedisClient();

//   const cacheKey = "products";

//   const cachedProducts =
//     await redis.get(cacheKey);

//   if (cachedProducts) {
//     console.log(
//       "✅ Products fetched from Redis"
//     );

//     return JSON.parse(cachedProducts);
//   }

//   console.log(
//     "✅ Products fetched from Database"
//   );

//   const products =
//     await getProductsRepo();

//   await redis.set(
//     cacheKey,
//     JSON.stringify(products),
//     {
//       EX: 300, // 5 minutes
//     }
//   );

//   return products;
// }

// export async function getProductByIdService(
//   id: string
// ) {
//   return getProductByIdRepo(id);
// }

// export async function createProductService(
//   data: CreateProductPayload
// ) {
//   const baseSlug = generateSlug(data.name);

//   let slug = baseSlug;
//   let counter = 1;

//   while (
//     await prisma.product.findUnique({
//       where: { slug },
//     })
//   ) {
//     slug = `${baseSlug}-${counter}`;
//     counter++;
//   }

//   return createProductRepo({
//     ...data,
//     slug,
//   });
// }

// export async function updateProductService(
//   id: string,
//   data: UpdateProductPayload
// ) {
//   return updateProductRepo(id, data);
// }

// export async function deleteProductService(
//   id: string
// ) {
//   return deleteProductRepo(id);
// }
// export async function getProductBySlugService(slug: string) {
//   return getProductBySlugRepo(slug);
// }
"use server";

import { generateSlug } from "@/app/lib/slug";
import prisma from "@/lib/prisma";
import { getRedisClient } from "../../redis";

import {
  createProductRepo,
  deleteProductRepo,
  getProductByIdRepo,
  getProductBySlugRepo,
  getProductsRepo,
  updateProductRepo,
} from "./product.repository";

import {
  CreateProductPayload,
  UpdateProductPayload,
} from "./product.types";

/**
 * GET ALL PRODUCTS
 * Redis Cache
 */
export async function getProductsService() {
  const redis = await getRedisClient();

  const cacheKey = "products";

  const cachedProducts =
    await redis.get(cacheKey);

  if (cachedProducts) {
    console.log(
      "✅ Products fetched from Redis"
    );

    return JSON.parse(cachedProducts);
  }

  console.log(
    "✅ Products fetched from Database"
  );

  const products =
    await getProductsRepo();

  await redis.set(
    cacheKey,
    JSON.stringify(products),
    {
      EX: 300, // 5 minutes
    }
  );

  return products;
}

/**
 * GET PRODUCT BY ID
 */
export async function getProductByIdService(
  id: string
) {
  return getProductByIdRepo(id);
}

/**
 * CREATE PRODUCT
 */
export async function createProductService(
  data: CreateProductPayload
) {
  const baseSlug = generateSlug(
    data.name
  );

  let slug = baseSlug;
  let counter = 1;

  while (
    await prisma.product.findUnique({
      where: { slug },
    })
  ) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  const product =
    await createProductRepo({
      ...data,
      slug,
    });

  // Clear Redis Cache
  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("products"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Product Cache Cleared"
  );

  return product;
}

/**
 * UPDATE PRODUCT
 */
export async function updateProductService(
  id: string,
  data: UpdateProductPayload
) {
  const product =
    await updateProductRepo(
      id,
      data
    );

  // Clear Redis Cache
  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("products"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Product Cache Cleared"
  );

  return product;
}

/**
 * DELETE PRODUCT
 */
export async function deleteProductService(
  id: string
) {
  const product =
    await deleteProductRepo(id);

  // Clear Redis Cache
  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("products"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Product Cache Cleared"
  );

  return product;
}

/**
 * GET PRODUCT BY SLUG
 */
export async function getProductBySlugService(
  slug: string
) {
  return getProductBySlugRepo(slug);
}