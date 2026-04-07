"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import {
  createPrestation,
  updatePrestation,
  deletePrestation,
} from "@/lib/actions/prestations";
import { toast } from "sonner";

type Prestation = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  order: number;
  _count?: { realisations: number; tarifs: number };
};

export default function AdminPrestationsPage() {
  const [prestations, setPrestations] = React.useState<Prestation[]>([]);
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Prestation | null>(null);

  const load = () =>
    fetch("/api/admin/prestations")
      .then((r) => r.json())
      .then(setPrestations);

  React.useEffect(() => {
    load();
  }, []);

  const { execute: execCreate, isPending: creating } = useAction(
    createPrestation,
    {
      onSuccess({ data }) {
        if (data?.success) {
          toast.success("Prestation créée");
          setOpen(false);
          load();
        }
      },
      onError() {
        toast.error("Erreur lors de la création");
      },
    },
  );

  const { execute: execUpdate, isPending: updating } = useAction(
    updatePrestation,
    {
      onSuccess({ data }) {
        if (data?.success) {
          toast.success("Prestation modifiée");
          setEditing(null);
          load();
        }
      },
      onError() {
        toast.error("Erreur lors de la modification");
      },
    },
  );

  const { execute: execDelete } = useAction(deletePrestation, {
    onSuccess() {
      toast.success("Prestation supprimée");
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
      title: fd.get("title") as string,
      description: fd.get("description") as string,
      imageUrl: fd.get("imageUrl") as string,
      order: Number(fd.get("order")),
    });
  }

  function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const fd = new FormData(e.currentTarget);
    execUpdate({
      id: editing.id,
      title: fd.get("title") as string,
      description: fd.get("description") as string,
      imageUrl: fd.get("imageUrl") as string,
      order: Number(fd.get("order")),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Prestations</h1>
          <p className="text-sm text-muted-foreground">
            Gérez les prestations affichées sur le site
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
              <DialogTitle>Nouvelle prestation</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label>Titre</Label>
                <Input name="title" required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea name="description" required className="min-h-24" />
              </div>
              <div className="space-y-2">
                <Label>URL de l&apos;image</Label>
                <Input name="imageUrl" required placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label>Ordre</Label>
                <Input
                  name="order"
                  type="number"
                  defaultValue={prestations.length + 1}
                />
              </div>
              <Button type="submit" disabled={creating} className="w-full">
                {creating ? "Création..." : "Créer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {prestations.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-0">
              <div className="relative aspect-video">
                <Image
                  src={p.imageUrl}
                  alt={p.title}
                  fill
                  className="rounded-t-lg object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <div className="space-y-2 p-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {p.description}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">
                    Ordre : {p.order}
                  </span>
                  <div className="flex gap-1">
                    <Dialog
                      open={editing?.id === p.id}
                      onOpenChange={(v) => !v && setEditing(null)}
                    >
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditing(p)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Modifier la prestation</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpdate} className="space-y-4">
                          <div className="space-y-2">
                            <Label>Titre</Label>
                            <Input
                              name="title"
                              required
                              defaultValue={p.title}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                              name="description"
                              required
                              defaultValue={p.description}
                              className="min-h-24"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>URL de l&apos;image</Label>
                            <Input
                              name="imageUrl"
                              required
                              defaultValue={p.imageUrl}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Ordre</Label>
                            <Input
                              name="order"
                              type="number"
                              defaultValue={p.order}
                            />
                          </div>
                          <Button
                            type="submit"
                            disabled={updating}
                            className="w-full"
                          >
                            {updating ? "Modification..." : "Modifier"}
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => {
                        if (confirm("Supprimer cette prestation ?")) {
                          execDelete({ id: p.id });
                        }
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
