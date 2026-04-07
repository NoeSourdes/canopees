import { z } from "zod";

export const CreatePrestationSchema = z.object({
  title: z
    .string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(200, "Le titre ne peut pas dépasser 200 caractères"),
  description: z
    .string()
    .min(10, "La description doit contenir au moins 10 caractères"),
  imageUrl: z.string().url("URL d'image invalide"),
  order: z.coerce.number().int().min(0),
});

export const UpdatePrestationSchema = z.object({
  id: z.string().cuid(),
  title: z
    .string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(200, "Le titre ne peut pas dépasser 200 caractères")
    .optional(),
  description: z
    .string()
    .min(10, "La description doit contenir au moins 10 caractères")
    .optional(),
  imageUrl: z.string().url("URL d'image invalide").optional(),
  order: z.coerce.number().int().min(0).optional(),
});

export const CreateRealisationSchema = z.object({
  prestationId: z.string().cuid(),
  imageUrl: z.string().url("URL d'image invalide"),
  caption: z.string().max(300).optional(),
});

export const DeleteRealisationSchema = z.object({
  id: z.string().cuid(),
});

export type CreatePrestationInput = z.infer<typeof CreatePrestationSchema>;
export type UpdatePrestationInput = z.infer<typeof UpdatePrestationSchema>;
export type CreateRealisationInput = z.infer<typeof CreateRealisationSchema>;
