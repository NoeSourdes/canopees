import Image from "next/image";

const founders = [
  {
    name: "Bob",
    role: "Co-fondateur",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&q=80",
    bio: "Passionné de nature depuis toujours, Bob a développé une expertise en conception paysagère et en gestion d'espaces verts. Son œil artistique et sa connaissance approfondie des végétaux lui permettent de créer des jardins uniques qui s'intègrent harmonieusement dans leur environnement.",
  },
  {
    name: "Tom",
    role: "Co-fondateur",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=600&fit=crop&q=80",
    bio: "Spécialiste de l'élagage et du travail en hauteur, Tom est un cordiste expérimenté. Sa maîtrise technique et son souci constant de la sécurité garantissent des interventions impeccables sur les arbres les plus imposants. Il supervise également toutes les opérations de valorisation des déchets verts.",
  },
];

export function Founders() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Les fondateurs
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Deux passionnés à votre service
          </h2>
          <p className="mt-4 text-base text-muted-foreground lg:text-lg">
            En 2020, Bob et Tom ont uni leurs compétences pour créer Canopées,
            avec une vision commune : offrir des espaces verts d&apos;exception
            dans le respect de la nature.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {founders.map((founder) => (
            <div
              key={founder.name}
              className="flex flex-col items-center gap-6 sm:flex-row sm:items-start"
            >
              <div className="relative h-64 w-48 shrink-0 overflow-hidden rounded-2xl sm:h-72 sm:w-56">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 192px, 224px"
                />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-foreground">
                  {founder.name}
                </h3>
                <p className="text-sm font-medium text-primary">
                  {founder.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {founder.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
