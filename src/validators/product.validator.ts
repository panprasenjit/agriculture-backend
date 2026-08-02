import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .min(2, "Product name must be at least 2 characters"),

  description: z
    .string()
    .min(5, "Description must be at least 5 characters"),

  category: z
    .string()
    .min(2, "Category is required"),

  price: z.coerce
    .number()
    .nonnegative("Price cannot be negative")
    .optional(),

  unit: z
    .string()
    .optional(),

  whatsapp: z
    .string()
    .optional(),

  featured: z.coerce
    .boolean()
    .optional(),

  active: z.coerce
    .boolean()
    .optional(),
});

export const updateProductSchema = productSchema.partial();

export type ProductInput = z.infer<typeof productSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;