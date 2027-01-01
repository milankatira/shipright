import { z } from "zod";

// Server actions are public HTTP endpoints: TypeScript types are not enforced
// at runtime, so every argument has to be parsed before it reaches Prisma.
export const idSchema = z.string().min(1).max(64);

export const boardNameSchema = z
  .string()
  .trim()
  .min(1, "Board name is required")
  .max(80, "Board name must be 80 characters or fewer");

export const themeSchema = z.enum([
  "LIGHT",
  "DARK",
  "CUPCAKE",
  "VALENTINE",
  "RETRO",
  "NORD",
  "CYBERPUNK",
  "AQUA",
  "DRACULA",
  "SYNTHWAVE",
  "FOREST",
  "COFFEE",
]);

export const featureTagSchema = z.enum([
  "NEW",
  "WORK_IN_PROGRESS",
  "SHIPPED",
  "CANCELLED",
]);

export const featureFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(120, "Title must be 120 characters or fewer"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(2000, "Description must be 2000 characters or fewer"),
});

export const createFeatureSchema = featureFormSchema.extend({
  postId: idSchema,
});

export type Theme = z.infer<typeof themeSchema>;
export type FeatureTag = z.infer<typeof featureTagSchema>;
export type FeatureFormData = z.infer<typeof featureFormSchema>;
