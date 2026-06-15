import { z } from "zod";

export const createBrandSchema =
  z.object({
    name: z
      .string()
      .min(
        2,
        "Brand name must be at least 2 characters"
      )
      .max(
        50,
        "Brand name must be less than 50 characters"
      ),

    image: z
      .string()
      .url("Invalid image URL")
      .optional(),
  });

export const updateBrandSchema =
  z.object({
    name: z
      .string()
      .min(
        2,
        "Brand name must be at least 2 characters"
      )
      .max(
        50,
        "Brand name must be less than 50 characters"
      )
      .optional(),

    image: z
      .string()
      .url("Invalid image URL")
      .optional(),
  });