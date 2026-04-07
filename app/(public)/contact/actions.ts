"use server";

import { actionClient } from "@/lib/safe-action";
import { SendMessageSchema } from "@/lib/validations/message";
import prisma from "@/lib/prisma";

export const sendContactMessage = actionClient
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

    return { success: true, data: { id: message.id } };
  });
