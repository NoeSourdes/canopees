"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import {
  createRealisation,
  deleteRealisation,
} from "@/lib/actions/prestations";
import { toast } from "sonner";

type Realisation = {
  id: string;
  imageUrl: string;
  caption: string | null;
  prestationId: string;
  prestation: { title: string };
};

type Prestation = {
  id: string;
  title: string;
};

export default function AdminRealisationsPage() {
  const [realisations, setRealisations] = React.useState<Realisation[]>([]);
  const [prestations, setPrestations] = React.useState<Prestation[]>([]);
  const [open, setOpen] = React.useState(false);
  const [selectedPrestation, setSelectedPrestation] = React.useState("");

  const load = () => {
    fetch("/api/admin/realisations")
      .then((r) => r.json())
      .then(setRealisations);
    fetch("/api/admin/prestations")
      .then((r) => r.json())
      .then(setPrestations);
  };

  React.useEffect(() => {
    load();
  }, []);

  const { execute: execCreate, isPending: creating } = useAction(
    createRealisation,
    {
      onSuccess({ data }) {
        if (data?.success) {
          toast.success("Réalisation ajoutée");
          setOpen(false);
          load();
        }
      },
      onError() {
        toast.error("Erreur lors de l'ajout");
      },
    },
  );

  const { execute: execDelete } = useAction(deleteRealisation, {
    onSuccess() {
      toast.success("Réalisation supprimée");
      load();
    },
    onError() {
      toast.error("Erreur lors de la suppression");
    },
  });

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    execCreate({
      prestationId: selectedPrestation,
      imageUrl: fd.get("imageUrl") as string,
      caption: (fd.get("caption") as string) || undefined,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Réalisations</h1>
          <p className="text-sm text-muted-foreground">
            Photos de réalisations par prestation
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4" />
              Ajouter
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nouvelle réalisation</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label>Prestation</Label>
                <Select
                  value={selectedPrestation}
                  onValueChange={setSelectedPrestation}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir une prestation" />
                  </SelectTrigger>
                  <SelectContent>
                    {prestations.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>URL de l&apos;image</Label>
                <Input name="imageUrl" required placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label>Légende (optionnel)</Label>
                <Input name="caption" />
              </div>
              <Button
                type="submit"
                disabled={creating || !selectedPrestation}
                className="w-full"
              >
                {creating ? "Ajout..." : "Ajouter"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {realisations.map((r) => (
          <Card key={r.id}>
            <CardContent className="p-0">
              <div className="relative aspect-square">
                <Image
                  src={r.imageUrl}
                  alt={r.caption || "Réalisation"}
                  fill
                  className="rounded-t-lg object-cover"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
              <div className="space-y-1 p-3">
                <p className="text-xs font-medium text-primary">
                  {r.prestation.title}
                </p>
                {r.caption && (
                  <p className="truncate text-sm text-muted-foreground">
                    {r.caption}
                  </p>
                )}
                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => {
                      if (confirm("Supprimer cette réalisation ?")) {
                        execDelete({ id: r.id });
                      }
                    }}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
