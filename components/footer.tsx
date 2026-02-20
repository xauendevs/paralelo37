"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <motion.div
        className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 md:flex-row md:justify-between"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Paralelo 37"
            width={32}
            height={32}
            className="h-8 w-auto"
          />
          <div>
            <p className="text-sm font-bold text-foreground">Paralelo 37</p>
            <p className="text-xs text-muted-foreground">Jaén, España</p>
          </div>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-6"
          aria-label="Enlaces del pie"
        >
          {[
            { href: "#speakers", label: "Speakers" },
            { href: "#tracks", label: "Tracks" },
            { href: "#venue", label: "Sede" },
            { href: "#cfp", label: "CFP" },
            { href: "#sponsors", label: "Sponsors" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-center md:text-right">
          <p className="font-mono text-xs text-muted-foreground">
            {"// Made with <3 in Jaén"}
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {"latitude: 37.7796\u00B0 N"}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
