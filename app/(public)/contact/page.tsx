import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Map } from "@/components/contact/map";

export const metadata: Metadata = {
  title: "Contact & Devis",
  description:
    "Contactez Canopées pour un devis gratuit. Création et entretien d'espaces verts à Lespinasse et dans la région toulousaine.",
};

const infos = [
  {
    icon: MapPin,
    label: "Adresse",
    value: "Lespinasse, 31150, France",
    href: null,
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "05 00 00 00 00",
    href: "tel:+33500000000",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@canopees.fr",
    href: "mailto:contact@canopees.fr",
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Lun — Ven : 8h — 18h",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative h-64 w-full sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1600&h=500&fit=crop&q=80"
          alt="Contactez-nous"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Contact & Devis
            </h1>
            <p className="mt-3 text-base text-white/80 sm:text-lg">
              Demandez votre devis gratuit et sans engagement
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-foreground">
                Envoyez-nous un message
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Décrivez votre projet et nous vous répondrons dans les meilleurs
                délais.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <div className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Nos coordonnées
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  N&apos;hésitez pas à nous contacter directement.
                </p>
              </div>

              <div className="space-y-5">
                {infos.map((info) => {
                  const content = (
                    <div className="flex items-start gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <info.icon className="size-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">
                          {info.label}
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  );

                  if (info.href) {
                    return (
                      <a
                        key={info.label}
                        href={info.href}
                        className="block transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    );
                  }

                  return <div key={info.label}>{content}</div>;
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Plan d&apos;accès
          </h2>
          <Map />
        </div>
      </section>
    </>
  );
}
