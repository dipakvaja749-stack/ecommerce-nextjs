import { z } from "zod";

// export const createProductSchema = z.object({
//   name: z
//     .string()
//     .min(3, "Product name minimum 3 characters"),

//   description: z
//     .string()
//     .min(10, "Description minimum 10 characters"),

//   price: z
//     .number()
//     .min(1, "Price must be greater than 0"),

//   stock: z
//     .number()
//     .min(0, "Stock cannot be negative"),

//   image: z
//     .string()
//     .optional(),

//   categoryId: z.string(),

//   brandId: z
//     .string()
//     .optional(),
// });
export const createProductSchema =
  z.object({
    name: z.string(),

    description: z.string(),

    price: z.number(),

    stock: z.number(),

    sku: z.string(),

    image: z.string().optional(),

    categoryId: z.string(),

    brandId: z.string().optional(),
  });

export const updateProductSchema =
  createProductSchema.partial();