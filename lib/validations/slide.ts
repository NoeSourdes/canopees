import { z } from "zod";

export const CreateSlideSchema = z.object({
  imageUrl: z.string().url("URL d'image invalide"),
  altText: z
    .string()
    .min(3, "Le texte alternatif doit contenir au moins 3 caractères")
    .max(300),
  order: z.coerce.number().int().min(0),
  isActive: z.boolean().default(true),
});

export const UpdateSlideSchema = z.object({
  id: z.string().cuid(),
  imageUrl: z.string().url("URL d'image invalide").optional(),
  altText: z.string().min(3).max(300).optional(),
  order: z.coerce.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export type CreateSlideInput = z.infer<typeof CreateSlideSchema>;
export type UpdateSlideInput = z.infer<typeof UpdateSlideSchema>;
