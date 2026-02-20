"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#speakers", label: "Speakers" },
  { href: "#tracks", label: "Tracks" },
  { href: "#lightning", label: "Lightning Talks" },
  { href: "#venue", label: "Sede" },
  { href: "#cfp", label: "CFP" },
  { href: "#sponsors", label: "Colaboradores" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Paralelo 37 logo"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
          <span className="text-lg font-bold tracking-tight text-foreground">
            Paralelo 37
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegacion principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            size="sm"
            className="bg-olive text-white hover:bg-olive-light"
          >
            <Link href="#tickets">Entradas</Link>
          </Button>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-border bg-card px-6 py-4 md:hidden"
          aria-label="Navegacion movil"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              size="sm"
              className="bg-olive text-white hover:bg-olive-light w-fit"
            >
              <Link href="#tickets" onClick={() => setMobileOpen(false)}>
                Entradas
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
