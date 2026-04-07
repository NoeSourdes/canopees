"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Trash2, Mail, MailOpen } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import { markMessageAsRead, deleteMessage } from "@/lib/actions/messages";
import { toast } from "sonner";

type Message = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  body: string;
  isRead: boolean;
  createdAt: string;
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [selected, setSelected] = React.useState<Message | null>(null);

  const load = () =>
    fetch("/api/admin/messages")
      .then((r) => r.json())
      .then(setMessages);

  React.useEffect(() => {
    load();
  }, []);

  const { execute: execRead } = useAction(markMessageAsRead, {
    onSuccess() {
      load();
    },
  });

  const { execute: execDelete } = useAction(deleteMessage, {
    onSuccess() {
      toast.success("Message supprimé");
      setSelected(null);
      load();
    },
    onError() {
      toast.error("Erreur lors de la suppression");
    },
  });

  function openMessage(msg: Message) {
    setSelected(msg);
    if (!msg.isRead) {
      execRead({ id: msg.id });
    }
  }

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-sm text-muted-foreground">
          {messages.length} message{messages.length > 1 ? "s" : ""}
          {unreadCount > 0 &&
            ` · ${unreadCount} non lu${unreadCount > 1 ? "s" : ""}`}
        </p>
      </div>

      {messages.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Mail className="mx-auto size-10 text-muted-foreground/50" />
            <p className="mt-3 text-sm text-muted-foreground">
              Aucun message pour le moment
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {messages.map((msg) => (
            <button
              key={msg.id}
              onClick={() => openMessage(msg)}
              className="flex w-full items-start gap-4 rounded-lg border p-4 text-left transition-colors hover:bg-muted/50"
            >
              <div className="mt-0.5">
                {msg.isRead ? (
                  <MailOpen className="size-5 text-muted-foreground" />
                ) : (
                  <Mail className="size-5 text-primary" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm ${msg.isRead ? "font-normal" : "font-semibold"}`}
                  >
                    {msg.name}
                  </span>
                  {!msg.isRead && (
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary text-[10px]"
                    >
                      Nouveau
                    </Badge>
                  )}
                </div>
                <p
                  className={`truncate text-sm ${msg.isRead ? "text-muted-foreground" : "font-medium text-foreground"}`}
                >
                  {msg.subject}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {msg.body}
                </p>
              </div>
              <time className="shrink-0 text-xs text-muted-foreground">
                {new Date(msg.createdAt).toLocaleDateString("fr-FR")}
              </time>
            </button>
          ))}
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.subject}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Nom</p>
                    <p className="font-medium">{selected.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${selected.email}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                  {selected.phone && (
                    <div>
                      <p className="text-xs text-muted-foreground">Téléphone</p>
                      <a
                        href={`tel:${selected.phone}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {selected.phone}
                      </a>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-medium">
                      {new Date(selected.createdAt).toLocaleString("fr-FR")}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="whitespace-pre-wrap text-sm">{selected.body}</p>
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      if (confirm("Supprimer ce message ?")) {
                        execDelete({ id: selected.id });
                      }
                    }}
                  >
                    <Trash2 className="size-4" />
                    Supprimer
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
