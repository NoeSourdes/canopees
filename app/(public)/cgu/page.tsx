import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation",
  description: "Conditions générales d'utilisation du site Canopées.",
};

export default function CguPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Conditions Générales d&apos;Utilisation
        </h1>
        <Separator className="my-8" />

        <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 1 — Objet
            </h2>
            <p>
              Les présentes Conditions Générales d&apos;Utilisation (CGU) ont
              pour objet de définir les modalités d&apos;accès et
              d&apos;utilisation du site canopees.fr, édité par la société
              Canopées.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 2 — Accès au site
            </h2>
            <p>
              Le site est accessible gratuitement à tout utilisateur disposant
              d&apos;un accès à Internet. Canopées se réserve le droit de
              suspendre ou d&apos;interrompre l&apos;accès au site sans préavis
              pour des raisons de maintenance ou de mise à jour.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 3 — Propriété intellectuelle
            </h2>
            <p>
              Les contenus du site (textes, images, logos, vidéos) sont protégés
              par le droit de la propriété intellectuelle. Toute reproduction
              sans autorisation est interdite.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 4 — Responsabilité
            </h2>
            <p>
              Canopées s&apos;efforce de fournir des informations exactes et à
              jour, mais ne saurait être tenue responsable des erreurs ou
              omissions. L&apos;utilisation des informations du site se fait
              sous la responsabilité de l&apos;utilisateur.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 5 — Formulaire de contact
            </h2>
            <p>
              Les données collectées via le formulaire de contact sont traitées
              conformément à notre politique de confidentialité. Elles ne sont
              jamais transmises à des tiers sans consentement.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 6 — Droit applicable
            </h2>
            <p>
              Les présentes CGU sont soumises au droit français. En cas de
              litige, les tribunaux compétents seront ceux du ressort du siège
              social de Canopées.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
