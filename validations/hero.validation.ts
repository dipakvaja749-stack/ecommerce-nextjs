import { z } from "zod";

export const heroSchema = z.object({
  title: z.string().min(2),
  subtitle: z.string().optional(),
  image: z.string().url(),
  link: z.string().optional(),
  type: z.enum(["FESTIVAL", "DEAL", "FEATURED", "TRENDING", "NEW_ARRIVAL"]),
  isActive: z.boolean().optional(),
  priority: z.number().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});