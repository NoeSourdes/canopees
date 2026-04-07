"use server";

import { signIn, signOut } from "@/auth";
import { authActionClient } from "@/lib/safe-action";
import { UpdateProfileSchema } from "@/lib/validations/auth";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";
import { AuthError } from "next-auth";

export async function login(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      redirectTo: "/admin",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Email ou mot de passe incorrect" };
    }
    throw error;
  }
}

export async function logout() {
  await signOut({ redirectTo: "/admin/login" });
}

export const updateProfile = authActionClient
  .schema(UpdateProfileSchema)
  .action(async ({ parsedInput, ctx }) => {
    const userId = ctx.user.id;

    if (!userId) {
      throw new Error("Utilisateur non trouvé");
    }

    const updateData: Record<string, string> = {};

    if (parsedInput.name) updateData.name = parsedInput.name;
    if (parsedInput.email) updateData.email = parsedInput.email;

    if (parsedInput.newPassword && parsedInput.currentPassword) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) throw new Error("Utilisateur non trouvé");

      const passwordMatch = await bcrypt.compare(
        parsedInput.currentPassword,
        user.password,
      );

      if (!passwordMatch) {
        throw new Error("Mot de passe actuel incorrect");
      }

      updateData.password = await bcrypt.hash(parsedInput.newPassword, 12);
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
    });

    revalidatePath("/admin/profil");
    return {
      success: true,
      data: { name: updatedUser.name, email: updatedUser.email },
    };
  });
