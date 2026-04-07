import type { Metadata } from "next";
import Image from "next/image";
import { Founders } from "@/components/qui-sommes-nous/founders";
import { Values } from "@/components/qui-sommes-nous/values";

export const metadata: Metadata = {
  title: "Qui sommes-nous",
  description:
    "Découvrez l'histoire de Canopées, fondée en 2020 par Bob et Tom, deux passionnés de nature à Lespinasse.",
};

export default function QuiSommesNousPage() {
  return (
    <>
      <section className="relative h-64 w-full sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&h=500&fit=crop&q=80"
          alt="L'équipe Canopées"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Qui sommes-nous
            </h1>
            <p className="mt-3 text-base text-white/80 sm:text-lg">
              L&apos;histoire de Canopées et de ses fondateurs
            </p>
          </div>
        </div>
      </section>

      <Founders />
      <Values />
    </>
  );
}
