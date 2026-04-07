"use server";

import { authActionClient } from "@/lib/safe-action";
import {
  CreatePrestationSchema,
  UpdatePrestationSchema,
  CreateRealisationSchema,
  DeleteRealisationSchema,
} from "@/lib/validations/prestation";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

export const createPrestation = authActionClient
  .schema(CreatePrestationSchema)
  .action(async ({ parsedInput }) => {
    const prestation = await prisma.prestation.create({
      data: parsedInput,
    });

    revalidatePath("/prestations");
    revalidatePath("/admin/prestations");
    return { success: true, data: prestation };
  });

export const updatePrestation = authActionClient
  .schema(UpdatePrestationSchema)
  .action(async ({ parsedInput }) => {
    const { id, ...data } = parsedInput;
    const prestation = await prisma.prestation.update({
      where: { id },
      data,
    });

    revalidatePath("/prestations");
    revalidatePath("/admin/prestations");
    return { success: true, data: prestation };
  });

export const deletePrestation = authActionClient
  .schema(z.object({ id: z.string().cuid() }))
  .action(async ({ parsedInput }) => {
    await prisma.prestation.delete({
      where: { id: parsedInput.id },
    });

    revalidatePath("/prestations");
    revalidatePath("/admin/prestations");
    return { success: true };
  });

export const createRealisation = authActionClient
  .schema(CreateRealisationSchema)
  .action(async ({ parsedInput }) => {
    const realisation = await prisma.realisation.create({
      data: parsedInput,
    });

    revalidatePath("/prestations");
    revalidatePath("/admin/realisations");
    return { success: true, data: realisation };
  });

export const deleteRealisation = authActionClient
  .schema(DeleteRealisationSchema)
  .action(async ({ parsedInput }) => {
    await prisma.realisation.delete({
      where: { id: parsedInput.id },
    });

    revalidatePath("/prestations");
    revalidatePath("/admin/realisations");
    return { success: true };
  });
