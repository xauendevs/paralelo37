"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CountdownTimer } from "@/components/countdown-timer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Animated grid background */}
      <div
        className="animate-grid-shimmer pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(#1B2A4A 1px, transparent 1px), linear-gradient(90deg, #1B2A4A 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated latitude line */}
      <div className="pointer-events-none absolute top-1/2 left-0 z-10 flex w-full -translate-y-1/2 items-center">
        <p className="absolute left-4 -top-4 font-mono text-xs text-olive/50">
          latitude: 37.7796° N
        </p>
        <div className="animate-latitude-draw h-[2px] bg-olive/20" />
      </div>

      {/* Decorative floating dots */}
      <motion.div
        className="absolute top-20 left-[15%] h-2 w-2 rounded-full bg-olive/30"
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 right-[20%] h-3 w-3 rounded-full bg-navy/10"
        animate={{ y: [6, -6, 6] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-32 left-[25%] h-1.5 w-1.5 rounded-full bg-olive/20"
        animate={{ y: [-5, 10, -5] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.div
        className="absolute bottom-48 right-[10%] h-2 w-2 rounded-full bg-navy/15"
        animate={{ y: [4, -8, 4] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pt-24 pb-16 text-center lg:pt-36 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/logo.png"
            alt="Paralelo 37 Jaén"
            width={180}
            height={180}
            className="mb-8 h-52 w-auto drop-shadow-lg"
            priority
          />
        </motion.div>

        <motion.p
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 font-mono text-sm font-medium uppercase tracking-widest text-olive"
        >
          Software Engineering & Dev Culture
        </motion.p>

        <motion.h1
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6 max-w-4xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          Donde el{" "}
          <span className="relative inline-block">
            <span className="relative z-10">código</span>
            <motion.span
              className="absolute bottom-1 left-0 z-0 h-3 w-full bg-olive/20 md:h-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: 0.8,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ originX: 0 }}
            />
          </span>{" "}
          se encuentra con la{" "}
          <span className="relative inline-block">
            <span className="relative z-10">cultura</span>
            <motion.span
              className="absolute bottom-1 left-0 z-0 h-3 w-full bg-olive/20 md:h-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: 1.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ originX: 0 }}
            />
          </span>
        </motion.h1>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          La primera conferencia de ingenieria de software en Jaén. Un dia
          completo de charlas, talleres y networking en el corazon de Andalucia.
        </motion.p>

        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
            <CalendarDays className="h-4 w-4 text-olive" />
            16 de Mayo, 2026
          </span>
          <span className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
            <MapPin className="h-4 w-4 text-olive" />
            Jaén, España
          </span>
        </motion.div>

        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-16 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="animate-pulse-glow bg-navy text-white shadow-lg hover:bg-navy-light"
          >
            <Link href="#tickets">Consigue tu entrada</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-olive/30 text-foreground hover:border-olive hover:bg-olive/5 hover:text-olive"
          >
            <Link href="#cfp">Enviar propuesta</Link>
          </Button>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          custom={6}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="w-full"
        >
          <CountdownTimer targetDate="2026-05-16T09:00:00" />
        </motion.div>
      </div>
    </section>
  );
}
