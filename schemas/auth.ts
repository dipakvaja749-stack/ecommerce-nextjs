import { z } from "zod";

// LOGIN SCHEMA
export const loginSchema =
  z.object({
    email: z
      .string()
      .email(
        "Invalid email address"
      ),

    password: z
      .string()
      .min(
        6,
        "Password must be at least 6 characters"
      ),

    rememberMe:
      z.boolean().optional(),
  });

// REGISTER SCHEMA
export const registerSchema =
  z
    .object({
      fullName: z
        .string()
        .min(
          2,
          "Full name must be at least 2 characters"
        ),

      email: z
        .string()
        .email(
          "Invalid email address"
        ),

      password: z
        .string()
        .min(
          8,
          "Password must be at least 8 characters"
        )
        .regex(
          /[A-Z]/,
          "Password must contain at least one uppercase letter"
        )
        .regex(
          /[0-9]/,
          "Password must contain at least one number"
        ),

      confirmPassword:
        z.string(),

      acceptTerms:
        z.literal(true, {
          errorMap: () => ({
            message:
              "You must accept Terms & Privacy Policy",
          }),
        }),
    })

    .refine(
      (data) =>
        data.password ===
        data.confirmPassword,
      {
        message:
          "Passwords do not match",

        path: [
          "confirmPassword",
        ],
      }
    );

// TYPES
export type LoginFormValues =
  z.infer<
    typeof loginSchema
  >;

export type RegisterFormValues =
  z.infer<
    typeof registerSchema
  >;