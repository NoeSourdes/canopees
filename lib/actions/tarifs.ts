"use server";

import { authActionClient } from "@/lib/safe-action";
import { CreateTarifSchema, UpdateTarifSchema } from "@/lib/validations/tarif";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

export const createTarif = authActionClient
  .schema(CreateTarifSchema)
  .action(async ({ parsedInput }) => {
    const tarif = await prisma.tarif.create({
      data: {
        ...parsedInput,
        unit: parsedInput.unit || null,
        description: parsedInput.description || null,
      },
    });

    revalidatePath("/tarifs");
    revalidatePath("/admin/tarifs");
    return { success: true, data: tarif };
  });

export const updateTarif = authActionClient
  .schema(UpdateTarifSchema)
  .action(async ({ parsedInput }) => {
    const { id, ...data } = parsedInput;
    const tarif = await prisma.tarif.update({
      where: { id },
      data: {
        ...data,
        unit: data.unit || null,
        description: data.description || null,
      },
    });

    revalidatePath("/tarifs");
    revalidatePath("/admin/tarifs");
    return { success: true, data: tarif };
  });

export const deleteTarif = authActionClient
  .schema(z.object({ id: z.string().cuid() }))
  .action(async ({ parsedInput }) => {
    await prisma.tarif.delete({
      where: { id: parsedInput.id },
    });

    revalidatePath("/tarifs");
    revalidatePath("/admin/tarifs");
    return { success: true };
  });
