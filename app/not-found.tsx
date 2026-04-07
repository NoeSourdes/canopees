import Link from "next/link";
import Image from "next/image";
import { TreePine, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopBar } from "@/components/layout/top-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="mx-auto max-w-lg text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <TreePine className="size-24 text-primary/20" strokeWidth={1} />
              <span className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-primary">
                404
              </span>
            </div>
          </div>

          <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground">
            Page introuvable
          </h1>
          <p className="mb-8 text-muted-foreground">
            Il semblerait que cette page se soit perdue dans la canopée.
            <br />
            Pas d&apos;inquiétude, retrouvons notre chemin ensemble.
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="mr-2 size-4" />
                Retour à l&apos;accueil
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">
                <ArrowLeft className="mr-2 size-4" />
                Nous contacter
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
