// "use server";

// import  prisma  from "@/lib/prisma";

// import {
//   CreateBrandPayload,
//   UpdateBrandPayload,
// } from "./brand.types";

// export async function getBrandsService() {
//   return prisma.brand.findMany({
//     orderBy: {
//       createdAt: "desc",
//     },
//   });
// }

// export async function getBrandByIdService(
//   id: string
// ) {
//   return prisma.brand.findUnique({
//     where: {
//       id,
//     },
//   });
// }

// export async function createBrandService(
//   data: CreateBrandPayload & {
//     slug: string;
//   }
// ) {
//   // Duplicate check
//   const existingBrand =
//     await prisma.brand.findFirst({
//       where: {
//         OR: [
//           {
//             name: data.name,
//           },
//           {
//             slug: data.slug,
//           },
//         ],
//       },
//     });

//   if (existingBrand) {
//     throw new Error(
//       "Brand already exists"
//     );
//   }

//   return prisma.brand.create({
//     data,
//   });
// }

// export async function updateBrandService(
//   id: string,
//   data: UpdateBrandPayload
// ) {
//   return prisma.brand.update({
//     where: {
//       id,
//     },

//     data,
//   });
// }

// export async function deleteBrandService(
//   id: string
// ) {
//   // Product relation check
//   const existingProducts =
//     await prisma.product.findFirst({
//       where: {
//         brandId: id,
//       },
//     });

//   if (existingProducts) {
//     throw new Error(
//       "Cannot delete brand because products exist"
//     );
//   }

//   return prisma.brand.delete({
//     where: {
//       id,
//     },
//   });
// }
"use server";

import prisma from "@/lib/prisma";
import { getRedisClient } from "@/app/lib/redis";

import {
  CreateBrandPayload,
  UpdateBrandPayload,
} from "./brand.types";

/**
 * GET ALL BRANDS
 */
export async function getBrandsService() {
  const redis = await getRedisClient();

  const cacheKey = "brands";

  const cachedBrands =
    await redis.get(cacheKey);

  if (cachedBrands) {
    console.log(
      "✅ Brands fetched from Redis"
    );

    return JSON.parse(cachedBrands);
  }

  console.log(
    "✅ Brands fetched from Database"
  );

  const brands =
    await prisma.brand.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

  await redis.set(
    cacheKey,
    JSON.stringify(brands),
    {
      EX: 300,
    }
  );

  return brands;
}

/**
 * GET BRAND BY ID
 */
export async function getBrandByIdService(
  id: string
) {
  return prisma.brand.findUnique({
    where: {
      id,
    },
  });
}

/**
 * CREATE BRAND
 */
export async function createBrandService(
  data: CreateBrandPayload & {
    slug: string;
  }
) {
  const existingBrand =
    await prisma.brand.findFirst({
      where: {
        OR: [
          {
            name: data.name,
          },
          {
            slug: data.slug,
          },
        ],
      },
    });

  if (existingBrand) {
    throw new Error(
      "Brand already exists"
    );
  }

  const brand =
    await prisma.brand.create({
      data,
    });

  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("brands"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Brand Cache Cleared"
  );

  return brand;
}

/**
 * UPDATE BRAND
 */
export async function updateBrandService(
  id: string,
  data: UpdateBrandPayload
) {
  const brand =
    await prisma.brand.update({
      where: {
        id,
      },
      data,
    });

  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("brands"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Brand Cache Cleared"
  );

  return brand;
}

/**
 * DELETE BRAND
 */
export async function deleteBrandService(
  id: string
) {
  const existingProducts =
    await prisma.product.findFirst({
      where: {
        brandId: id,
      },
    });

  if (existingProducts) {
    throw new Error(
      "Cannot delete brand because products exist"
    );
  }

  const brand =
    await prisma.brand.delete({
      where: {
        id,
      },
    });

  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("brands"),
    redis.del("homepage:data"),
  ]);

  console.log(
    "🗑️ Brand Cache Cleared"
  );

  return brand;
}