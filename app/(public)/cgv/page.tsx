import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
  description: "Conditions générales de vente de la société Canopées.",
};

export default function CgvPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Conditions Générales de Vente
        </h1>
        <Separator className="my-8" />

        <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 1 — Objet
            </h2>
            <p>
              Les présentes Conditions Générales de Vente (CGV) régissent les
              relations commerciales entre la société Canopées et ses clients
              pour toute prestation de création, d&apos;entretien d&apos;espaces
              verts, de taille, d&apos;élagage et de valorisation de déchets
              verts.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 2 — Devis et commande
            </h2>
            <p>
              Toute prestation fait l&apos;objet d&apos;un devis préalable
              gratuit et sans engagement. Le devis est valable 30 jours à
              compter de sa date d&apos;émission. La commande est confirmée par
              la signature du devis par le client.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 3 — Tarifs
            </h2>
            <p>
              Les tarifs indiqués sur le site sont donnés à titre indicatif et
              peuvent être modifiés sans préavis. Seul le devis signé fait foi.
              Les prix sont exprimés en euros TTC.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 4 — Modalités de paiement
            </h2>
            <p>
              Le paiement s&apos;effectue à la réception de la facture, par
              virement bancaire, chèque ou espèces. Un acompte de 30 % peut être
              demandé pour les projets de création. En cas de retard de
              paiement, des pénalités pourront être appliquées conformément à la
              législation en vigueur.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 5 — Exécution des prestations
            </h2>
            <p>
              Canopées s&apos;engage à réaliser les prestations dans les délais
              convenus. En cas de conditions météorologiques défavorables, les
              délais pourront être ajustés. Le client s&apos;engage à permettre
              l&apos;accès au chantier aux dates convenues.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 6 — Annulation
            </h2>
            <p>
              Toute annulation par le client doit être notifiée au moins 48
              heures avant la date d&apos;intervention prévue. En cas
              d&apos;annulation tardive, l&apos;acompte versé pourra être
              conservé.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 7 — Responsabilité et assurance
            </h2>
            <p>
              Canopées est assurée en responsabilité civile professionnelle pour
              l&apos;ensemble de ses activités. La société ne saurait être tenue
              responsable des dommages résultant d&apos;un cas de force majeure
              ou d&apos;un défaut d&apos;information du client.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Article 8 — Litige
            </h2>
            <p>
              En cas de litige, les parties s&apos;efforceront de trouver une
              solution amiable. À défaut, le litige sera soumis aux tribunaux
              compétents du ressort du siège social de Canopées.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
