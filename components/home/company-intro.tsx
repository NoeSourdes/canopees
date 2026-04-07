import Image from "next/image";

export function CompanyIntro() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&q=80"
              alt="L'équipe Canopées en intervention"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Depuis 2020
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Votre partenaire espaces verts à Lespinasse
              </h2>
            </div>

            <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
              Fondée par Bob et Tom, deux passionnés de nature, Canopées
              accompagne les particuliers, professionnels et collectivités dans
              la création et l&apos;entretien de leurs espaces verts.
            </p>

            <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
              Notre approche allie savoir-faire technique et respect de
              l&apos;environnement. De la conception de jardins sur mesure à
              l&apos;élagage d&apos;arbres en hauteur, nous mettons notre
              expertise au service de vos projets.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div>
                <p className="text-2xl font-bold text-primary sm:text-3xl">
                  5+
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Années d&apos;expérience
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary sm:text-3xl">
                  200+
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Projets réalisés
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary sm:text-3xl">
                  100%
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Déchets valorisés
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
