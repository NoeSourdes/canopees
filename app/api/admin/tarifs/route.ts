import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json([], { status: 401 });
  }

  const tarifs = await prisma.tarif.findMany({
    orderBy: [{ prestation: { order: "asc" } }, { order: "asc" }],
    include: {
      prestation: { select: { title: true } },
    },
  });

  return NextResponse.json(tarifs);
}
