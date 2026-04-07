import prisma from "../lib/prisma";
import bcrypt from "bcrypt";

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@canopees.fr" },
    update: {},
    create: {
      email: "admin@canopees.fr",
      name: "Admin Canopées",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Admin créé :", admin.email);

  const prestationsData = [
    {
      title: "Conception et réalisation d'espaces verts",
      description:
        "De l'étude de votre terrain à la réalisation complète, nous concevons des jardins sur mesure adaptés à vos envies, votre budget et les spécificités de votre sol.",
      imageUrl:
        "https://images.unsplash.com/photo-1598902108854-d1446671c253?w=800&h=500&fit=crop&q=80",
      order: 1,
    },
    {
      title: "Entretien des espaces verts",
      description:
        "Un entretien régulier pour des espaces verts toujours impeccables. Tonte de pelouse, désherbage, arrosage, taille d'arbustes, ramassage de feuilles.",
      imageUrl:
        "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&h=500&fit=crop&q=80",
      order: 2,
    },
    {
      title: "Taille des haies",
      description:
        "Taille de formation, taille d'entretien ou taille de restructuration — nous intervenons sur tous types de haies pour un rendu net et soigné.",
      imageUrl:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=500&fit=crop&q=80",
      order: 3,
    },
    {
      title: "Élagage et abattage d'arbres",
      description:
        "Interventions en hauteur réalisées par des cordistes qualifiés. Élagage sanitaire, éclaircie, réduction de couronne, démontage ou abattage.",
      imageUrl:
        "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=500&fit=crop&q=80",
      order: 4,
    },
    {
      title: "Valorisation des déchets verts",
      description:
        "Tous nos déchets verts sont valorisés par compostage. Branchages, tontes, feuilles — rien n'est perdu.",
      imageUrl:
        "https://images.unsplash.com/photo-1584479898061-15742e14f50d?w=800&h=500&fit=crop&q=80",
      order: 5,
    },
  ];

  for (const data of prestationsData) {
    const prestation = await prisma.prestation.create({ data });

    await prisma.realisation.createMany({
      data: [
        {
          prestationId: prestation.id,
          imageUrl: `https://images.unsplash.com/photo-1598902108854-d1446671c253?w=600&h=450&fit=crop&q=80`,
          caption: "Réalisation 1",
        },
        {
          prestationId: prestation.id,
          imageUrl: `https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=450&fit=crop&q=80`,
          caption: "Réalisation 2",
        },
        {
          prestationId: prestation.id,
          imageUrl: `https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=450&fit=crop&q=80`,
          caption: "Réalisation 3",
        },
        {
          prestationId: prestation.id,
          imageUrl: `https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&q=80`,
          caption: "Réalisation 4",
        },
      ],
    });

    console.log("Prestation créée :", prestation.title);
  }

  const entretien = await prisma.prestation.findFirst({
    where: { title: { contains: "Entretien" } },
  });
  const taille = await prisma.prestation.findFirst({
    where: { title: { contains: "Taille" } },
  });
  const elagage = await prisma.prestation.findFirst({
    where: { title: { contains: "Élagage" } },
  });
  const creation = await prisma.prestation.findFirst({
    where: { title: { contains: "Conception" } },
  });

  if (entretien) {
    await prisma.tarif.createMany({
      data: [
        {
          prestationId: entretien.id,
          label: "Tonte de pelouse",
          price: "0,30",
          unit: "€/m²",
          order: 1,
        },
        {
          prestationId: entretien.id,
          label: "Désherbage manuel",
          price: "35",
          unit: "€/h",
          order: 2,
        },
        {
          prestationId: entretien.id,
          label: "Ramassage de feuilles",
          price: "30",
          unit: "€/h",
          order: 3,
        },
        {
          prestationId: entretien.id,
          label: "Contrat d'entretien annuel",
          price: "Sur devis",
          description: "Populaire",
          order: 4,
        },
      ],
    });
  }

  if (taille) {
    await prisma.tarif.createMany({
      data: [
        {
          prestationId: taille.id,
          label: "Haie < 2m de hauteur",
          price: "6",
          unit: "€/ml",
          order: 1,
        },
        {
          prestationId: taille.id,
          label: "Haie > 2m de hauteur",
          price: "10",
          unit: "€/ml",
          order: 2,
        },
        {
          prestationId: taille.id,
          label: "Taille de formation",
          price: "Sur devis",
          order: 3,
        },
      ],
    });
  }

  if (elagage) {
    await prisma.tarif.createMany({
      data: [
        {
          prestationId: elagage.id,
          label: "Élagage arbre moyen (< 10m)",
          price: "250",
          unit: "€",
          order: 1,
        },
        {
          prestationId: elagage.id,
          label: "Élagage grand arbre (> 10m)",
          price: "Sur devis",
          order: 2,
        },
        {
          prestationId: elagage.id,
          label: "Abattage",
          price: "Sur devis",
          order: 3,
        },
        {
          prestationId: elagage.id,
          label: "Dessouchage",
          price: "Sur devis",
          order: 4,
        },
      ],
    });
  }

  if (creation) {
    await prisma.tarif.createMany({
      data: [
        {
          prestationId: creation.id,
          label: "Étude et conception paysagère",
          price: "Sur devis",
          order: 1,
        },
        {
          prestationId: creation.id,
          label: "Engazonnement",
          price: "8",
          unit: "€/m²",
          order: 2,
        },
        {
          prestationId: creation.id,
          label: "Plantation d'arbres et arbustes",
          price: "Sur devis",
          order: 3,
        },
        {
          prestationId: creation.id,
          label: "Projet complet clé en main",
          price: "Sur devis",
          description: "Populaire",
          order: 4,
        },
      ],
    });
  }

  const slidesData = [
    {
      imageUrl:
        "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1600&h=900&fit=crop&q=80",
      altText: "Jardin paysager avec massifs floraux",
      order: 1,
      isActive: true,
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1600&h=900&fit=crop&q=80",
      altText: "Élagage d'arbre par un cordiste",
      order: 2,
      isActive: true,
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&h=900&fit=crop&q=80",
      altText: "Entretien de pelouse et haies",
      order: 3,
      isActive: true,
    },
  ];

  for (const slide of slidesData) {
    await prisma.slide.create({ data: slide });
  }

  console.log("Slides créés");
  console.log("Seed terminé !");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
