"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

const works = [
  {
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&h=600&fit=crop&q=80",
    title: "Aménagement paysager complet",
    location: "Lespinasse",
  },
  {
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=600&fit=crop&q=80",
    title: "Création de massifs floraux",
    location: "Toulouse Nord",
  },
  {
    src: "https://images.unsplash.com/photo-1557429287-b2e26467fc2b?w=600&h=600&fit=crop&q=80",
    title: "Terrasse et espace détente",
    location: "Blagnac",
  },
  {
    src: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=600&h=600&fit=crop&q=80",
    title: "Élagage de grands chênes",
    location: "Saint-Jory",
  },
  {
    src: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=600&fit=crop&q=80",
    title: "Entretien de parc communal",
    location: "Fenouillet",
  },
  {
    src: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600&h=600&fit=crop&q=80",
    title: "Jardin méditerranéen",
    location: "Aucamville",
  },
];

export function RecentWorks() {
  return (
    <section className="bg-muted/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Portfolio
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Nos dernières réalisations
          </h2>
          <p className="mt-4 text-base text-muted-foreground lg:text-lg">
            Découvrez quelques-uns de nos projets récents dans la région
            toulousaine.
          </p>
        </div>

        <div className="mt-12">
          <Carousel opts={{ loop: true, align: "start" }} className="w-full">
            <CarouselContent className="-ml-4">
              {works.map((work, index) => (
                <CarouselItem
                  key={index}
                  className="basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <div className="group overflow-hidden rounded-2xl">
                    <div className="relative aspect-square">
                      <Image
                        src={work.src}
                        alt={work.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-foreground/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <div className="absolute inset-x-0 bottom-0 translate-y-full p-5 transition-transform group-hover:translate-y-0">
                        <p className="text-sm font-semibold text-white">
                          {work.title}
                        </p>
                        <p className="mt-0.5 text-xs text-white/70">
                          {work.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-3 hidden sm:flex" />
            <CarouselNext className="-right-3 hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
