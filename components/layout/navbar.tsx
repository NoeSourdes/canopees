"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
  { href: "/prestations", label: "Prestations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <Image
            src="/img/logo-canopees.png"
            alt="Canopées"
            width={150}
            height={42}
            className="h-10 w-auto"
            priority
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href="tel:+33500000000"
          className="hidden items-center gap-3 lg:flex"
        >
          <div className="flex size-11 items-center justify-center rounded-full bg-primary">
            <Phone className="size-5 text-white" />
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Appelez-nous</p>
            <p className="text-sm font-bold text-foreground">05 00 00 00 00</p>
          </div>
        </a>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="size-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 p-0">
            <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
            <div className="flex h-16 items-center justify-between border-b px-5">
              <Image
                src="/img/logo-canopees.png"
                alt="Canopées"
                width={120}
                height={34}
                className="h-8 w-auto"
              />
              <SheetClose asChild>
                <Button variant="ghost" size="icon">
                  <X className="size-5" />
                  <span className="sr-only">Fermer</span>
                </Button>
              </SheetClose>
            </div>
            <div className="flex flex-col gap-1 p-4">
              {links.map((link) => (
                <SheetClose key={link.href} asChild>
                  <Link
                    href={link.href}
                    className="rounded-lg px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
              <div className="mt-4 border-t pt-4">
                <a
                  href="tel:+33500000000"
                  className="flex items-center gap-3 px-4 py-3"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary">
                    <Phone className="size-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Appelez-nous
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      05 00 00 00 00
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
