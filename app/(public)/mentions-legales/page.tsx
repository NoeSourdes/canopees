import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Canopées.",
};

export default function MentionsLegalesPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Mentions légales
        </h1>
        <Separator className="my-8" />

        <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Éditeur du site
            </h2>
            <p>
              Le site canopees.fr est édité par la société Canopées, entreprise
              d&apos;espaces verts.
            </p>
            <p>
              Adresse : Lespinasse, 31150, France
              <br />
              Téléphone : 05 00 00 00 00
              <br />
              Email : contact@canopees.fr
              <br />
              Fondateurs : Bob et Tom
              <br />
              Année de création : 2020
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Hébergement
            </h2>
            <p>
              Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133,
              Walnut, CA 91789, États-Unis.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble du contenu du site (textes, images, logos,
              graphismes) est la propriété exclusive de Canopées ou de ses
              partenaires. Toute reproduction, représentation, modification ou
              exploitation, totale ou partielle, est interdite sans autorisation
              écrite préalable.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Données personnelles
            </h2>
            <p>
              Les informations recueillies via le formulaire de contact sont
              destinées uniquement à Canopées pour le traitement de votre
              demande. Conformément au RGPD, vous disposez d&apos;un droit
              d&apos;accès, de rectification et de suppression de vos données.
              Pour exercer ce droit, contactez-nous à contact@canopees.fr.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">Cookies</h2>
            <p>
              Le site peut utiliser des cookies à des fins de mesure
              d&apos;audience et d&apos;amélioration de l&apos;expérience
              utilisateur. Vous pouvez configurer votre navigateur pour refuser
              les cookies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
