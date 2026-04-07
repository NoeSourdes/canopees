import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Création de jardins",
    description:
      "Conception et réalisation d'espaces verts sur mesure, adaptés à vos envies et votre terrain.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "Entretien",
    description:
      "Tonte, désherbage, arrosage et soins réguliers pour garder vos espaces verts impeccables.",
    image:
      "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "Taille de haies",
    description:
      "Taille et mise en forme de vos haies pour un rendu net et soigné tout au long de l'année.",
    image:
      "https://images.unsplash.com/photo-1557429287-b2e26467fc2b?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "Élagage & Abattage",
    description:
      "Interventions en hauteur sécurisées par des cordistes qualifiés pour vos arbres de toute taille.",
    image:
      "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=800&h=600&fit=crop&q=80",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nos prestations
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Un savoir-faire complet
            </h2>
          </div>
          <Link
            href="/prestations"
            className="group flex items-center gap-1 text-sm font-medium text-primary"
          >
            Toutes nos prestations
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.title}
              href="/prestations"
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
