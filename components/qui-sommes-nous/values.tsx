import Image from "next/image";

export function Values() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80"
              alt="Jardin entretenu par Canopées"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nos engagements
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ce qui nous guide au quotidien
            </h2>

            <div className="mt-10 space-y-8">
              <div className="flex gap-5">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-canopees-vert text-sm font-bold text-white">
                  1
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Respect de la nature
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Chaque intervention est pensée pour préserver
                    l&apos;écosystème existant et favoriser la biodiversité.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-canopees-bleu text-sm font-bold text-white">
                  2
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Sécurité
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Nos cordistes sont certifiés et nos équipements
                    régulièrement contrôlés pour garantir des interventions sans
                    risque.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-canopees-mauve text-sm font-bold text-white">
                  3
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Valorisation des déchets
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    100% de nos déchets verts sont valorisés par compostage,
                    contribuant à une économie circulaire.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-canopees-orange text-sm font-bold text-foreground">
                  4
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Proximité
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Basés à Lespinasse, nous intervenons dans toute la région
                    toulousaine avec réactivité et engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
