import { Home, Building2, Landmark, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function TargetAudience() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nos clients
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              À votre service, quel que soit votre projet
            </h2>
          </div>
          <p className="max-w-md text-base text-muted-foreground lg:text-right lg:text-lg">
            Nous intervenons auprès de tous types de clients avec le même
            engagement de qualité et de professionnalisme.
          </p>
        </div>

        {/* Bento-style grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {/* Particuliers — large card, spans 7 columns and 2 rows */}
          <div className="group relative overflow-hidden rounded-3xl text-white md:col-span-2 lg:col-span-7 lg:row-span-2">
            <Image
              src="/img/clients-particuliers.png"
              alt="Jardin résidentiel entretenu par Canopées"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/20" />
            <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-between p-8 lg:min-h-[420px] lg:p-12">
              <div>
                <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Home className="size-7" />
                </div>
                <h3 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                  Particuliers
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 lg:text-lg">
                  Création de jardins, entretien de pelouses, taille de haies,
                  élagage. Nous transformons votre extérieur en un espace de vie
                  agréable.
                </p>
              </div>
              <Link
                href="/prestations"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/30"
              >
                Découvrir nos prestations
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Professionnels — top right */}
          <div className="group relative overflow-hidden rounded-3xl text-white lg:col-span-5">
            <Image
              src="/img/clients-professionnels.png"
              alt="Espaces verts de bureaux professionnels"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/20" />
            <div className="relative z-10 flex min-h-[220px] flex-col justify-between p-8 lg:p-10">
              <div>
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Building2 className="size-6" />
                </div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  Professionnels
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
                  Aménagement et entretien des espaces verts de vos locaux,
                  bureaux et commerces. Une image soignée pour accueillir vos
                  clients.
                </p>
              </div>
              <Link
                href="/prestations"
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                En savoir plus
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Collectivités — bottom right */}
          <div className="group relative overflow-hidden rounded-3xl text-white lg:col-span-5">
            <Image
              src="/img/clients-collectivites.png"
              alt="Parc public entretenu par Canopées"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/20" />
            <div className="relative z-10 flex min-h-[220px] flex-col justify-between p-8 lg:p-10">
              <div>
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Landmark className="size-6" />
                </div>
                <h3 className="text-xl font-bold sm:text-2xl">Collectivités</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
                  Entretien des parcs, jardins publics et espaces communaux. Des
                  interventions adaptées aux exigences des marchés publics.
                </p>
              </div>
              <Link
                href="/prestations"
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                En savoir plus
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
