"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
import { createSlide, updateSlide, deleteSlide } from "@/lib/actions/slides";
import { toast } from "sonner";

type Slide = {
  id: string;
  imageUrl: string;
  altText: string;
  order: number;
  isActive: boolean;
};

export default function AdminSlidesPage() {
  const [slides, setSlides] = React.useState<Slide[]>([]);
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Slide | null>(null);

  React.useEffect(() => {
    fetch("/api/admin/slides")
      .then((r) => r.json())
      .then((data) => setSlides(data));
  }, []);

  const { execute: execCreate, isPending: creating } = useAction(createSlide, {
    onSuccess({ data }) {
      if (data?.success) {
        toast.success("Slide créé");
        setOpen(false);
        refreshSlides();
      }
    },
    onError() {
      toast.error("Erreur lors de la création");
    },
  });

  const { execute: execUpdate, isPending: updating } = useAction(updateSlide, {
    onSuccess({ data }) {
      if (data?.success) {
        toast.success("Slide modifié");
        setEditing(null);
        refreshSlides();
      }
    },
    onError() {
      toast.error("Erreur lors de la modification");
    },
  });

  const { execute: execDelete } = useAction(deleteSlide, {
    onSuccess() {
      toast.success("Slide supprimé");
      refreshSlides();
    },
    onError() {
      toast.error("Erreur lors de la suppression");
    },
  });

  function refreshSlides() {
    fetch("/api/admin/slides")
      .then((r) => r.json())
      .then((data) => setSlides(data));
  }

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    execCreate({
      imageUrl: fd.get("imageUrl") as string,
      altText: fd.get("altText") as string,
      order: Number(fd.get("order")),
      isActive: true,
    });
  }

  function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const fd = new FormData(e.currentTarget);
    execUpdate({
      id: editing.id,
      imageUrl: fd.get("imageUrl") as string,
      altText: fd.get("altText") as string,
      order: Number(fd.get("order")),
    });
  }

  function handleToggle(slide: Slide) {
    execUpdate({ id: slide.id, isActive: !slide.isActive });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Slides</h1>
          <p className="text-sm text-muted-foreground">
            Gérez les slides du hero de la page d&apos;accueil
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
              <DialogTitle>Nouveau slide</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label>URL de l&apos;image</Label>
                <Input name="imageUrl" required placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label>Texte alternatif</Label>
                <Input name="altText" required />
              </div>
              <div className="space-y-2">
                <Label>Ordre</Label>
                <Input
                  name="order"
                  type="number"
                  defaultValue={slides.length + 1}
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
        {slides.map((slide) => (
          <Card key={slide.id}>
            <CardContent className="p-0">
              <div className="relative aspect-video">
                <Image
                  src={slide.imageUrl}
                  alt={slide.altText}
                  fill
                  className="rounded-t-lg object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                {!slide.isActive && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-t-lg bg-foreground/50">
                    <span className="text-sm font-medium text-white">
                      Désactivé
                    </span>
                  </div>
                )}
              </div>
              <div className="space-y-3 p-4">
                <p className="truncate text-sm font-medium">{slide.altText}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={slide.isActive}
                      onCheckedChange={() => handleToggle(slide)}
                    />
                    <span className="text-xs text-muted-foreground">
                      Ordre : {slide.order}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <Dialog
                      open={editing?.id === slide.id}
                      onOpenChange={(v) => !v && setEditing(null)}
                    >
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditing(slide)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Modifier le slide</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpdate} className="space-y-4">
                          <div className="space-y-2">
                            <Label>URL de l&apos;image</Label>
                            <Input
                              name="imageUrl"
                              required
                              defaultValue={slide.imageUrl}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Texte alternatif</Label>
                            <Input
                              name="altText"
                              required
                              defaultValue={slide.altText}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Ordre</Label>
                            <Input
                              name="order"
                              type="number"
                              defaultValue={slide.order}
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
                        if (confirm("Supprimer ce slide ?")) {
                          execDelete({ id: slide.id });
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
