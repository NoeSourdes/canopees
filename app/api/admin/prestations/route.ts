import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json([], { status: 401 });
  }

  const prestations = await prisma.prestation.findMany({
    orderBy: { order: "asc" },
    include: {
      _count: {
        select: { realisations: true, tarifs: true },
      },
    },
  });

  return NextResponse.json(prestations);
}
