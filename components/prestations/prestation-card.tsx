"use client";

import * as React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GalleryModal } from "@/components/prestations/gallery-modal";
import { Images } from "lucide-react";

type Prestation = {
  title: string;
  description: string;
  image: string;
  gallery: string[];
};

export function PrestationCard({ prestation }: { prestation: Prestation }) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Card className="overflow-hidden border-0 shadow-none ring-1 ring-border/50">
        <div className="relative aspect-[16/10]">
          <Image
            src={prestation.image}
            alt={prestation.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <CardContent className="space-y-3 p-6">
          <h3 className="text-lg font-semibold text-foreground">
            {prestation.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {prestation.description}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="mt-2"
          >
            <Images className="size-4" />
            Voir les réalisations
          </Button>
        </CardContent>
      </Card>

      <GalleryModal
        open={open}
        onOpenChange={setOpen}
        title={prestation.title}
        images={prestation.gallery}
      />
    </>
  );
}
