// "use server";



// import {
//   CreateProductPayload,
//   UpdateProductPayload,
// } from "./product.types";
// import { prisma } from "@/lib/prisma";

// export async function createProductRepo(
//   data: CreateProductPayload
// ) {
//   return prisma.product.create({
//     data,

//     include: {
//       category: true,
//       brand: true,
//     },
//   });
// }

// export async function getProductsRepo() {
//   return prisma.product.findMany({
//     include: {
//       category: true,
//       brand: true,
//     },

//     orderBy: {
//       createdAt: "desc",
//     },
//   });
// }

// export async function getProductByIdRepo(
//   id: string
// ) {
//   return prisma.product.findUnique({
//     where: { id },

//     include: {
//       category: true,
//       brand: true,
//     },
//   });
// }

// export async function updateProductRepo(
//   id: string,
//   data: UpdateProductPayload
// ) {
//   return prisma.product.update({
//     where: { id },
//     data,

//     include: {
//       category: true,
//       brand: true,
//     },
//   });
// }

// export async function deleteProductRepo(
//   id: string
// ) {
//   await prisma.inventoryLog.deleteMany({
//     where: {
//       productId: id,
//     },
//   });

//   return prisma.product.delete({
//     where: { id },
//   });
// }
"use server";

import {
  CreateProductPayload,
  UpdateProductPayload,
} from "./product.types";

import  prisma  from "@/lib/prisma";

export async function createProductRepo(
  data: CreateProductPayload
) {
  return prisma.product.create({
    data,

    include: {
      category: true,
      brand: true,
    },
  });
}

export async function getProductsRepo() {
  return prisma.product.findMany({
    include: {
      category: true,
      brand: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getProductByIdRepo(
  id: string
) {
  return prisma.product.findUnique({
    where: { id },

    include: {
      category: true,
      brand: true,
    },
  });
}

export async function updateProductRepo(
  id: string,
  data: UpdateProductPayload
) {
  return prisma.product.update({
    where: { id },
    data,

    include: {
      category: true,
      brand: true,
    },
  });
}

export async function deleteProductRepo(
  id: string
) {
  await prisma.inventoryLog.deleteMany({
    where: {
      productId: id,
    },
  });

  return prisma.product.delete({
    where: { id },
  });
}
// ✅ આ નવું function add કર્યું
export async function getProductBySlugRepo(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      brand: true,
    },
  });
}