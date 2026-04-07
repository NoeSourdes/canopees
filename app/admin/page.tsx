import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Images,
  Briefcase,
  DollarSign,
  MessageSquare,
  Mail,
} from "lucide-react";

export default async function AdminDashboard() {
  const [
    slidesCount,
    prestationsCount,
    tarifsCount,
    messagesCount,
    unreadCount,
  ] = await Promise.all([
    prisma.slide.count(),
    prisma.prestation.count(),
    prisma.tarif.count(),
    prisma.message.count(),
    prisma.message.count({ where: { isRead: false } }),
  ]);

  const stats = [
    {
      label: "Slides",
      value: slidesCount,
      icon: Images,
      color: "text-canopees-bleu",
      bg: "bg-canopees-bleu/10",
    },
    {
      label: "Prestations",
      value: prestationsCount,
      icon: Briefcase,
      color: "text-canopees-vert",
      bg: "bg-canopees-vert/10",
    },
    {
      label: "Tarifs",
      value: tarifsCount,
      icon: DollarSign,
      color: "text-canopees-orange",
      bg: "bg-canopees-orange/10",
    },
    {
      label: "Messages",
      value: messagesCount,
      icon: MessageSquare,
      color: "text-canopees-mauve",
      bg: "bg-canopees-mauve/10",
    },
    {
      label: "Non lus",
      value: unreadCount,
      icon: Mail,
      color: "text-canopees-rose",
      bg: "bg-canopees-rose/10",
    },
  ];

  const recentMessages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Vue d&apos;ensemble de votre site
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div
                className={`flex size-10 items-center justify-center rounded-lg ${stat.bg}`}
              >
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Derniers messages</CardTitle>
        </CardHeader>
        <CardContent>
          {recentMessages.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucun message</p>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="flex items-start justify-between rounded-lg border p-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">{msg.name}</p>
                      {!msg.isRead && (
                        <span className="size-2 shrink-0 rounded-full bg-canopees-rose" />
                      )}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {msg.subject}
                    </p>
                  </div>
                  <time className="shrink-0 text-xs text-muted-foreground">
                    {new Date(msg.createdAt).toLocaleDateString("fr-FR")}
                  </time>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
