import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getTarifsGroupedByPrestation } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Consultez nos tarifs pour l'entretien de jardins, la taille de haies, l'élagage, l'abattage et la création d'espaces verts.",
};

const fallbackTarifs = [
  {
    categorie: "Entretien",
    prestations: [
      { label: "Tonte de pelouse", prix: "0,30", unite: "€/m²", note: null },
      { label: "Désherbage manuel", prix: "35", unite: "€/h", note: null },
      { label: "Ramassage de feuilles", prix: "30", unite: "€/h", note: null },
      {
        label: "Contrat d'entretien annuel",
        prix: "Sur devis",
        unite: "",
        note: "Populaire",
      },
    ],
  },
  {
    categorie: "Taille de haies",
    prestations: [
      { label: "Haie < 2m de hauteur", prix: "6", unite: "€/ml", note: null },
      { label: "Haie > 2m de hauteur", prix: "10", unite: "€/ml", note: null },
      {
        label: "Taille de formation",
        prix: "Sur devis",
        unite: "",
        note: null,
      },
    ],
  },
  {
    categorie: "Élagage & Abattage",
    prestations: [
      {
        label: "Élagage arbre moyen (< 10m)",
        prix: "250",
        unite: "€",
        note: null,
      },
      {
        label: "Élagage grand arbre (> 10m)",
        prix: "Sur devis",
        unite: "",
        note: null,
      },
      { label: "Abattage", prix: "Sur devis", unite: "", note: null },
      { label: "Dessouchage", prix: "Sur devis", unite: "", note: null },
    ],
  },
  {
    categorie: "Création",
    prestations: [
      {
        label: "Étude et conception paysagère",
        prix: "Sur devis",
        unite: "",
        note: null,
      },
      { label: "Engazonnement", prix: "8", unite: "€/m²", note: null },
      {
        label: "Plantation d'arbres et arbustes",
        prix: "Sur devis",
        unite: "",
        note: null,
      },
      {
        label: "Projet complet clé en main",
        prix: "Sur devis",
        unite: "",
        note: "Populaire",
      },
    ],
  },
];

export default async function TarifsPage() {
  let tarifs;

  try {
    const dbData = await getTarifsGroupedByPrestation();
    tarifs =
      dbData.length > 0 && dbData.some((p) => p.tarifs.length > 0)
        ? dbData
            .filter((p) => p.tarifs.length > 0)
            .map((p) => ({
              categorie: p.title,
              prestations: p.tarifs.map((t) => ({
                label: t.label,
                prix: t.price,
                unite: t.unit || "",
                note: t.description,
              })),
            }))
        : fallbackTarifs;
  } catch {
    tarifs = fallbackTarifs;
  }

  return (
    <>
      <section className="relative h-64 w-full sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600&h=500&fit=crop&q=80"
          alt="Nos tarifs"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Nos tarifs
            </h1>
            <p className="mt-3 text-base text-white/80 sm:text-lg">
              Des prix transparents et compétitifs
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-12 text-center text-sm text-muted-foreground">
            Les tarifs ci-dessous sont donnés à titre indicatif. Le prix final
            dépend de la surface, de l&apos;accessibilité et de la complexité du
            chantier. Contactez-nous pour un devis gratuit et personnalisé.
          </p>

          <div className="space-y-12">
            {tarifs.map((section) => (
              <div key={section.categorie}>
                <h2 className="mb-4 text-xl font-bold text-foreground">
                  {section.categorie}
                </h2>
                <div className="overflow-hidden rounded-xl ring-1 ring-border/50">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="font-semibold">
                          Prestation
                        </TableHead>
                        <TableHead className="text-right font-semibold">
                          Tarif
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {section.prestations.map((item) => (
                        <TableRow key={item.label}>
                          <TableCell className="font-medium">
                            <span className="flex items-center gap-2">
                              {item.label}
                              {item.note && (
                                <Badge
                                  variant="secondary"
                                  className="bg-canopees-orange/10 text-canopees-orange"
                                >
                                  {item.note}
                                </Badge>
                              )}
                            </span>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm font-semibold">
                            {item.prix}
                            {item.unite && (
                              <span className="ml-1 text-xs font-normal text-muted-foreground">
                                {item.unite}
                              </span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-muted/50 p-8 text-center">
            <h3 className="text-lg font-semibold text-foreground">
              Besoin d&apos;un devis personnalisé ?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Chaque projet est unique. Contactez-nous pour obtenir une
              estimation précise adaptée à vos besoins.
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/contact">Demander un devis gratuit</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
