"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import { sendContactMessage } from "@/app/(public)/contact/actions";
import { toast } from "sonner";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  const { execute, isPending } = useAction(sendContactMessage, {
    onSuccess() {
      toast.success("Message envoyé avec succès !");
      setSent(true);
      formRef.current?.reset();
      setTimeout(() => setSent(false), 5000);
    },
    onError({ error }) {
      toast.error(error.serverError || "Erreur lors de l'envoi du message.");
    },
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    execute({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || "",
      subject: formData.get("subject") as string,
      body: formData.get("message") as string,
    });
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-accent/5 py-12 text-center">
        <CheckCircle className="size-12 text-accent" />
        <div>
          <p className="text-lg font-semibold text-foreground">
            Message envoyé !
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Nous vous répondrons dans les meilleurs délais.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nom complet</Label>
          <Input
            id="name"
            name="name"
            placeholder="Votre nom"
            required
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="votre@email.com"
            required
            className="h-10"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="06 00 00 00 00"
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Sujet</Label>
          <Input
            id="subject"
            name="subject"
            placeholder="Demande de devis, question..."
            required
            className="h-10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Décrivez votre projet ou votre demande..."
          required
          className="min-h-32"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        className="w-full sm:w-auto"
      >
        <Send className="size-4" />
        {isPending ? "Envoi en cours..." : "Envoyer le message"}
      </Button>
    </form>
  );
}
