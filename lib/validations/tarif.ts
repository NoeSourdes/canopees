import { z } from "zod";

export const CreateTarifSchema = z.object({
  prestationId: z.string().cuid(),
  label: z
    .string()
    .min(2, "Le libellé doit contenir au moins 2 caractères")
    .max(200),
  price: z.string().min(1, "Le prix est requis"),
  unit: z.string().max(20).optional().or(z.literal("")),
  description: z.string().max(500).optional().or(z.literal("")),
  order: z.coerce.number().int().min(0).default(0),
});

export const UpdateTarifSchema = z.object({
  id: z.string().cuid(),
  prestationId: z.string().cuid().optional(),
  label: z.string().min(2).max(200).optional(),
  price: z.string().min(1).optional(),
  unit: z.string().max(20).optional().or(z.literal("")),
  description: z.string().max(500).optional().or(z.literal("")),
  order: z.coerce.number().int().min(0).optional(),
});

export type CreateTarifInput = z.infer<typeof CreateTarifSchema>;
export type UpdateTarifInput = z.infer<typeof UpdateTarifSchema>;
