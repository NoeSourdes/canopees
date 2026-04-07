import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json([], { status: 401 });
  }

  const slides = await prisma.slide.findMany({
    orderBy: { order: "asc" },
  });

  return NextResponse.json(slides);
}
