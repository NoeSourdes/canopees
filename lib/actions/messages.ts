"use server";

import { actionClient, authActionClient } from "@/lib/safe-action";
import { SendMessageSchema } from "@/lib/validations/message";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

export const sendMessage = actionClient
  .schema(SendMessageSchema)
  .action(async ({ parsedInput }) => {
    const message = await prisma.message.create({
      data: {
        name: parsedInput.name,
        email: parsedInput.email,
        phone: parsedInput.phone || null,
        subject: parsedInput.subject,
        body: parsedInput.body,
      },
    });

    return { success: true, data: message };
  });

export const getMessages = authActionClient
  .schema(z.object({}))
  .action(async () => {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: "desc" },
    });

    return { success: true, data: messages };
  });

export const markMessageAsRead = authActionClient
  .schema(z.object({ id: z.string().cuid() }))
  .action(async ({ parsedInput }) => {
    const message = await prisma.message.update({
      where: { id: parsedInput.id },
      data: { isRead: true },
    });

    revalidatePath("/admin/messages");
    return { success: true, data: message };
  });

export const deleteMessage = authActionClient
  .schema(z.object({ id: z.string().cuid() }))
  .action(async ({ parsedInput }) => {
    await prisma.message.delete({
      where: { id: parsedInput.id },
    });

    revalidatePath("/admin/messages");
    return { success: true };
  });
