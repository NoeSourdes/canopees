"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import { createTarif, updateTarif, deleteTarif } from "@/lib/actions/tarifs";
import { toast } from "sonner";

type Tarif = {
  id: string;
  label: string;
  price: string;
  unit: string | null;
  description: string | null;
  order: number;
  prestationId: string;
  prestation: { title: string };
};

type Prestation = {
  id: string;
  title: string;
};

export default function AdminTarifsPage() {
  const [tarifs, setTarifs] = React.useState<Tarif[]>([]);
  const [prestations, setPrestations] = React.useState<Prestation[]>([]);
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Tarif | null>(null);
  const [selectedPrestation, setSelectedPrestation] = React.useState("");

  const load = () => {
    fetch("/api/admin/tarifs")
      .then((r) => r.json())
      .then(setTarifs);
    fetch("/api/admin/prestations")
      .then((r) => r.json())
      .then(setPrestations);
  };

  React.useEffect(() => {
    load();
  }, []);

  const { execute: execCreate, isPending: creating } = useAction(createTarif, {
    onSuccess({ data }) {
      if (data?.success) {
        toast.success("Tarif créé");
        setOpen(false);
        load();
      }
    },
    onError() {
      toast.error("Erreur lors de la création");
    },
  });

  const { execute: execUpdate, isPending: updating } = useAction(updateTarif, {
    onSuccess({ data }) {
      if (data?.success) {
        toast.success("Tarif modifié");
        setEditing(null);
        load();
      }
    },
    onError() {
      toast.error("Erreur lors de la modification");
    },
  });

  const { execute: execDelete } = useAction(deleteTarif, {
    onSuccess() {
      toast.success("Tarif supprimé");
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
      label: fd.get("label") as string,
      price: fd.get("price") as string,
      unit: (fd.get("unit") as string) || "",
      description: (fd.get("description") as string) || "",
      order: Number(fd.get("order")),
    });
  }

  function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    const fd = new FormData(e.currentTarget);
    execUpdate({
      id: editing.id,
      label: fd.get("label") as string,
      price: fd.get("price") as string,
      unit: (fd.get("unit") as string) || "",
      description: (fd.get("description") as string) || "",
      order: Number(fd.get("order")),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tarifs</h1>
          <p className="text-sm text-muted-foreground">
            Gérez la grille tarifaire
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
              <DialogTitle>Nouveau tarif</DialogTitle>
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
                <Label>Libellé</Label>
                <Input name="label" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Prix</Label>
                  <Input name="price" required placeholder="Sur devis" />
                </div>
                <div className="space-y-2">
                  <Label>Unité</Label>
                  <Input name="unit" placeholder="€/m²" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Note</Label>
                <Input name="description" placeholder="Populaire..." />
              </div>
              <div className="space-y-2">
                <Label>Ordre</Label>
                <Input name="order" type="number" defaultValue={0} />
              </div>
              <Button
                type="submit"
                disabled={creating || !selectedPrestation}
                className="w-full"
              >
                {creating ? "Création..." : "Créer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-hidden rounded-xl ring-1 ring-border/50">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Prestation</TableHead>
              <TableHead>Libellé</TableHead>
              <TableHead>Prix</TableHead>
              <TableHead>Unité</TableHead>
              <TableHead className="w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tarifs.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="text-xs text-muted-foreground">
                  {t.prestation.title}
                </TableCell>
                <TableCell className="font-medium">{t.label}</TableCell>
                <TableCell className="font-mono text-sm">{t.price}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {t.unit || "—"}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Dialog
                      open={editing?.id === t.id}
                      onOpenChange={(v) => !v && setEditing(null)}
                    >
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditing(t)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Modifier le tarif</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpdate} className="space-y-4">
                          <div className="space-y-2">
                            <Label>Libellé</Label>
                            <Input
                              name="label"
                              required
                              defaultValue={t.label}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Prix</Label>
                              <Input
                                name="price"
                                required
                                defaultValue={t.price}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Unité</Label>
                              <Input name="unit" defaultValue={t.unit || ""} />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Note</Label>
                            <Input
                              name="description"
                              defaultValue={t.description || ""}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Ordre</Label>
                            <Input
                              name="order"
                              type="number"
                              defaultValue={t.order}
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
                        if (confirm("Supprimer ce tarif ?")) {
                          execDelete({ id: t.id });
                        }
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
