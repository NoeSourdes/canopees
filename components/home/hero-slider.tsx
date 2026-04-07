"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

type Slide = {
  id: string;
  imageUrl: string;
  altText: string;
};

const fallbackSlides = [
  {
    id: "1",
    imageUrl:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1600&h=900&fit=crop&q=80",
    altText: "Jardin paysager avec massifs floraux",
  },
  {
    id: "2",
    imageUrl:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1600&h=900&fit=crop&q=80",
    altText: "Élagage d'arbre par un cordiste",
  },
  {
    id: "3",
    imageUrl:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&h=900&fit=crop&q=80",
    altText: "Entretien de pelouse et haies",
  },
];

const titles = [
  {
    title: "Créateurs d'espaces verts",
    subtitle: "Conception, réalisation et entretien de jardins sur mesure",
  },
  {
    title: "Élagage & Abattage",
    subtitle: "Intervention sécurisée par des professionnels qualifiés",
  },
  {
    title: "Entretien régulier",
    subtitle: "Des espaces verts impeccables toute l'année",
  },
];

export function HeroSlider({ slides }: { slides?: Slide[] }) {
  const data = slides && slides.length > 0 ? slides : fallbackSlides;
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  React.useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => api.scrollNext(), 5000);
    return () => clearInterval(interval);
  }, [api]);

  return (
    <section className="relative">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: "start" }}
        className="w-full"
      >
        <CarouselContent>
          {data.map((slide, index) => (
            <CarouselItem key={slide.id}>
              <div className="relative h-[60vh] min-h-[400px] w-full lg:h-[75vh]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.altText}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-foreground/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="mx-auto max-w-3xl px-4 text-center">
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                      {titles[index % titles.length].title}
                    </h1>
                    <p className="mt-4 text-base text-white/90 sm:text-lg md:text-xl">
                      {titles[index % titles.length].subtitle}
                    </p>
                    <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                      <Button asChild size="lg" className="h-11 px-6 text-sm">
                        <Link href="/contact">Demander un devis gratuit</Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="h-11 border-white bg-white px-6 text-sm text-black hover:bg-white/90 hover:text-black"
                      >
                        <Link href="/prestations">Nos prestations</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {data.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`h-2 rounded-full transition-all ${
              current === index ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`Aller à la slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
