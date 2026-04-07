"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Images,
  Briefcase,
  Camera,
  DollarSign,
  MessageSquare,
  User,
  LogOut,
} from "lucide-react";
import { logout } from "@/lib/actions/auth";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/slides", label: "Slides", icon: Images },
  { href: "/admin/prestations", label: "Prestations", icon: Briefcase },
  { href: "/admin/realisations", label: "Réalisations", icon: Camera },
  { href: "/admin/tarifs", label: "Tarifs", icon: DollarSign },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/profil", label: "Profil", icon: User },
];

type SidebarProps = {
  user: { name?: string | null; email?: string | null };
};

export function AdminSidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r bg-card">
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <Image
          src="/img/logo-canopees.png"
          alt="Logo Canopées"
          width={120}
          height={36}
          className="h-8 w-auto"
        />
        <span className="text-xs font-medium text-muted-foreground">Admin</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <div className="mb-3 px-2">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <form action={logout}>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2"
          >
            <LogOut className="size-4" />
            Déconnexion
          </Button>
        </form>
      </div>
    </aside>
  );
}
