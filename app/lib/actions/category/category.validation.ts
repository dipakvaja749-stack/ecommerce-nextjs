// import { z } from "zod";

// export const createCategorySchema = z.object({
//   name: z
//     .string()
//     .min(2, "Category name is required"),

//   image: z.string().optional(),
// });

// export const updateCategorySchema = z.object({
//   name: z.string().optional(),
//   image: z.string().optional(),
// });
import { z } from "zod";

// ======================
// CREATE CATEGORY
// ======================

export const createCategorySchema =
  z.object({
    name: z
      .string()
      .min(
        2,
        "Category name must be at least 2 characters"
      )
      .max(
        50,
        "Category name must be less than 50 characters"
      ),

    image: z
      .string()
      .url("Invalid image URL")
      .optional(),
  });

// ======================
// UPDATE CATEGORY
// ======================

export const updateCategorySchema =
  z.object({
    name: z
      .string()
      .min(
        2,
        "Category name must be at least 2 characters"
      )
      .max(
        50,
        "Category name must be less than 50 characters"
      )
      .optional(),

    image: z
      .string()
      .url("Invalid image URL")
      .optional(),
  });