import type { Metadata } from "next";
import Image from "next/image";
import { PrestationCard } from "@/components/prestations/prestation-card";
import { getPrestationsWithRealisations } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Prestations",
  description:
    "Découvrez nos prestations : création de jardins, entretien d'espaces verts, taille de haies, élagage, abattage et valorisation des déchets verts.",
};

const fallbackPrestations = [
  {
    id: "1",
    title: "Conception et réalisation d'espaces verts",
    description:
      "De l'étude de votre terrain à la réalisation complète, nous concevons des jardins sur mesure adaptés à vos envies, votre budget et les spécificités de votre sol. Massifs, pelouses, allées, terrasses végétalisées — nous donnons vie à vos projets.",
    imageUrl:
      "https://images.unsplash.com/photo-1598902108854-d1446671c253?w=800&h=500&fit=crop&q=80",
    realisations: [
      {
        id: "r1",
        imageUrl:
          "https://images.unsplash.com/photo-1598902108854-d1446671c253?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
      {
        id: "r2",
        imageUrl:
          "https://images.unsplash.com/photo-1584479898061-15742e14f50d?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
      {
        id: "r3",
        imageUrl:
          "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
      {
        id: "r4",
        imageUrl:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
    ],
  },
  {
    id: "2",
    title: "Entretien des espaces verts",
    description:
      "Un entretien régulier pour des espaces verts toujours impeccables. Tonte de pelouse, désherbage, arrosage, taille d'arbustes, ramassage de feuilles — nous proposons des contrats d'entretien adaptés à vos besoins.",
    imageUrl:
      "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&h=500&fit=crop&q=80",
    realisations: [
      {
        id: "r5",
        imageUrl:
          "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
      {
        id: "r6",
        imageUrl:
          "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
    ],
  },
  {
    id: "3",
    title: "Taille des haies",
    description:
      "Taille de formation, taille d'entretien ou taille de restructuration — nous intervenons sur tous types de haies pour un rendu net et soigné qui met en valeur votre propriété.",
    imageUrl:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=500&fit=crop&q=80",
    realisations: [
      {
        id: "r7",
        imageUrl:
          "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
    ],
  },
  {
    id: "4",
    title: "Élagage et abattage d'arbres",
    description:
      "Interventions en hauteur réalisées par des cordistes qualifiés. Élagage sanitaire, éclaircie, réduction de couronne, démontage ou abattage.",
    imageUrl:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=500&fit=crop&q=80",
    realisations: [
      {
        id: "r8",
        imageUrl:
          "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
    ],
  },
  {
    id: "5",
    title: "Valorisation des déchets verts",
    description:
      "Tous nos déchets verts sont valorisés par compostage. Branchages, tontes, feuilles — rien n'est perdu.",
    imageUrl:
      "https://images.unsplash.com/photo-1584479898061-15742e14f50d?w=800&h=500&fit=crop&q=80",
    realisations: [
      {
        id: "r9",
        imageUrl:
          "https://images.unsplash.com/photo-1584479898061-15742e14f50d?w=600&h=450&fit=crop&q=80",
        caption: null,
      },
    ],
  },
];

export default async function PrestationsPage() {
  let prestations;

  try {
    const dbData = await getPrestationsWithRealisations();
    prestations =
      dbData.length > 0
        ? dbData.map((p) => ({
            title: p.title,
            description: p.description,
            image: p.imageUrl,
            gallery: p.realisations.map((r) => r.imageUrl),
          }))
        : fallbackPrestations.map((p) => ({
            title: p.title,
            description: p.description,
            image: p.imageUrl,
            gallery: p.realisations.map((r) => r.imageUrl),
          }));
  } catch {
    prestations = fallbackPrestations.map((p) => ({
      title: p.title,
      description: p.description,
      image: p.imageUrl,
      gallery: p.realisations.map((r) => r.imageUrl),
    }));
  }

  return (
    <>
      <section className="relative h-64 w-full sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1600&h=500&fit=crop&q=80"
          alt="Nos prestations"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Nos prestations
            </h1>
            <p className="mt-3 text-base text-white/80 sm:text-lg">
              Des services complets pour vos espaces verts
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {prestations.map((prestation) => (
              <PrestationCard key={prestation.title} prestation={prestation} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
