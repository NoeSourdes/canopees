import prisma from "@/lib/prisma";

export async function getActiveSlides() {
  return prisma.slide.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
}

export async function getPrestationsWithRealisations() {
  return prisma.prestation.findMany({
    orderBy: { order: "asc" },
    include: {
      realisations: {
        orderBy: { createdAt: "asc" },
      },
    },
  });
}

export async function getTarifsGroupedByPrestation() {
  return prisma.prestation.findMany({
    orderBy: { order: "asc" },
    include: {
      tarifs: {
        orderBy: { order: "asc" },
      },
    },
  });
}

export async function getUnreadMessagesCount() {
  return prisma.message.count({ where: { isRead: false } });
}
