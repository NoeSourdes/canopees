import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center sm:px-12 lg:px-20">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl lg:text-4xl">
            Un projet d&apos;espace vert ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/80 lg:text-lg">
            Contactez-nous pour un devis gratuit et sans engagement. Nous
            intervenons dans toute la région toulousaine.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="h-11 bg-white px-6 text-sm text-primary hover:bg-white/90"
            >
              <Link href="/contact">Demander un devis gratuit</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 border-primary-foreground/30 bg-transparent px-6 text-sm text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="tel:+33500000000">
                <Phone className="size-4" />
                Nous appeler
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
