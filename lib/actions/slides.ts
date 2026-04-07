"use server";

import { authActionClient } from "@/lib/safe-action";
import { CreateSlideSchema, UpdateSlideSchema } from "@/lib/validations/slide";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

export const createSlide = authActionClient
  .schema(CreateSlideSchema)
  .action(async ({ parsedInput }) => {
    const slide = await prisma.slide.create({
      data: parsedInput,
    });

    revalidatePath("/");
    revalidatePath("/admin/slides");
    return { success: true, data: slide };
  });

export const updateSlide = authActionClient
  .schema(UpdateSlideSchema)
  .action(async ({ parsedInput }) => {
    const { id, ...data } = parsedInput;
    const slide = await prisma.slide.update({
      where: { id },
      data,
    });

    revalidatePath("/");
    revalidatePath("/admin/slides");
    return { success: true, data: slide };
  });

export const deleteSlide = authActionClient
  .schema(z.object({ id: z.string().cuid() }))
  .action(async ({ parsedInput }) => {
    await prisma.slide.delete({
      where: { id: parsedInput.id },
    });

    revalidatePath("/");
    revalidatePath("/admin/slides");
    return { success: true };
  });
