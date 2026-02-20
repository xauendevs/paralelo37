"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Linkedin,
  Twitter,
  Github,
  Globe,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const speakers = [
  {
    name: "Rosa Siles",
    role: "Directora Ejecutiva @ Founders Andalucía",
    topic: "Emprendimiento e innovación",
    image: "/images/speakers/rosa-siles.jpg",
    bio: "Directiva y referente del ecosistema emprendedor andaluz. Ha sido directora gerente de Andalucía Emprende y actualmente lidera Founders Andalucía, impulsando la colaboración entre startups, inversores e instituciones. Cuenta con una sólida trayectoria en innovación, liderazgo estratégico y desarrollo empresarial.",
    social: {
      type: "linkedin" as const,
      url: "https://www.linkedin.com/in/rosasiles",
    },
  },
  {
    name: "Carlos Barroso",
    role: "Profesor de FP @ IES Fernando III (Martos)",
    topic: "Videojuegos AR/VR",
    image: "/images/speakers/carlos-barroso.png",
    bio: "Docente en Formación Profesional en el IES Fernando III de Martos, imparte módulos relacionados con digitalización y programación dentro de los ciclos formativos superiores. Participa activamente en la FP dual y en iniciativas educativas para conectar la educación con el entorno productivo local.",
    social: { type: "linkedin" as const, url: "#" },
  },
  {
    name: "Amara Okafor",
    role: "SRE Lead @ Datadog",
    topic: "Observability at Scale",
    image: "/images/speakers/speaker-3.jpg",
    bio: "Especialista en observabilidad y resiliencia. Ha gestionado infraestructuras que sirven millones de peticiones por segundo en produccion.",
    social: { type: "twitter" as const, url: "#" },
  },
  {
    name: "Kenji Tanaka",
    role: "Frontend Lead @ Shopify",
    topic: "React Server Components",
    image: "/images/speakers/speaker-4.jpg",
    bio: "Core contributor de Hydrogen. Apasionado por la performance web y las nuevas APIs de React. Speaker habitual en React Conf y JSConf.",
    social: { type: "github" as const, url: "#" },
  },
  {
    name: "Carlos Mendoza",
    role: "OSS Maintainer @ Apache",
    topic: "Building in Open Source",
    image: "/images/speakers/speaker-5.jpg",
    bio: "Mantiene varios proyectos top-level en Apache Foundation. Defensor del open source como motor de innovacion y comunidad global.",
    social: { type: "globe" as const, url: "#" },
  },
  {
    name: "Lena Strauss",
    role: "Security Engineer @ Stripe",
    topic: "AppSec for Developers",
    image: "/images/speakers/speaker-6.jpg",
    bio: "Experta en seguridad aplicativa. Su mision: hacer que los desarrolladores piensen en seguridad desde el dia 0, no como un afterthought.",
    social: { type: "twitter" as const, url: "#" },
  },
  {
    name: "Arjun Patel",
    role: "Cloud Architect @ AWS",
    topic: "Serverless Patterns",
    image: "/images/speakers/speaker-7.jpg",
    bio: "Disenador de arquitecturas serverless para startups y Fortune 500. Creador de varios workshops populares sobre Lambda, Step Functions y CDK.",
    social: { type: "globe" as const, url: "#" },
  },
  {
    name: "Sofia Bergman",
    role: "VP Engineering @ Spotify",
    topic: "Engineering Culture",
    image: "/images/speakers/speaker-8.jpg",
    bio: "Lidera equipos de mas de 200 ingenieros. Pionera del modelo Squad en Spotify y autora de multiples publicaciones sobre cultura engineering.",
    social: { type: "twitter" as const, url: "#" },
  },
];

const SocialIcon = ({
  type,
}: {
  type: "twitter" | "github" | "globe" | "linkedin";
}) => {
  switch (type) {
    case "twitter":
      return <Twitter className="h-4 w-4" />;
    case "github":
      return <Github className="h-4 w-4" />;
    case "globe":
      return <Globe className="h-4 w-4" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
  }
};

/* No canvas needed - using CSS-only approach for subtle 8-bit feel */

function SpeakerCard({
  speaker,
  index,
  onSelect,
}: {
  speaker: (typeof speakers)[0];
  index: number;
  onSelect: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative w-[260px] shrink-0 cursor-pointer md:w-[300px]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
      >
        {/* Image container */}
        <div className="relative h-[300px] overflow-hidden md:h-[340px]">
          {/* Photo with subtle 8-bit CSS effect on hover */}
          <Image
            src={speaker.image}
            alt={speaker.name}
            fill
            className="object-cover transition-all duration-500 ease-in-out"
            style={{
              filter: isHovered ? "contrast(1.15) saturate(0.85)" : "none",
            }}
            sizes="(max-width: 768px) 260px, 300px"
          />

          {/* Pixel grid overlay - subtle on hover, face fully visible */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: isHovered ? 0.35 : 0,
              backgroundImage:
                "linear-gradient(0deg, transparent 96%, rgba(148, 168, 59, 0.3) 96%), linear-gradient(90deg, transparent 96%, rgba(148, 168, 59, 0.3) 96%)",
              backgroundSize: "8px 8px",
            }}
          />

          {/* Scanline overlay for retro CRT feel */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: isHovered ? 0.08 : 0,
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.15) 2px, rgba(0, 0, 0, 0.15) 4px)",
            }}
          />

          {/* Subtle olive tint */}
          <div
            className="pointer-events-none absolute inset-0 bg-olive/[0.06] transition-opacity duration-500"
            style={{ opacity: isHovered ? 1 : 0 }}
          />

          {/* "Click to expand" hint */}
          <motion.div
            className="absolute bottom-4 left-0 right-0 flex justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <span className="rounded-md border border-olive/30 bg-navy/80 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-olive-light backdrop-blur-sm">
              {">"} ver_bio.sh
            </span>
          </motion.div>

          {/* Social icon - top right on hover */}
          <motion.div
            className="absolute top-4 right-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.8,
            }}
            transition={{ duration: 0.3 }}
          >
            <a
              href={speaker.social.url}
              onClick={(e) => e.stopPropagation()}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition-colors hover:bg-olive hover:text-white"
              aria-label={`${speaker.name} social profile`}
            >
              <SocialIcon type={speaker.social.type} />
            </a>
          </motion.div>

          {/* Topic tag */}
          <div className="absolute top-4 left-4">
            <span className="rounded-full bg-olive/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              {speaker.topic}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="text-base font-bold text-foreground">
            {speaker.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{speaker.role}</p>
        </div>

        {/* Accent bottom line */}
        <div className="h-1 w-0 bg-olive transition-all duration-500 group-hover:w-full" />
      </motion.div>
    </motion.div>
  );
}

function SpeakerModal({
  speaker,
  onClose,
}: {
  speaker: (typeof speakers)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-navy/60 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Card */}
      <motion.div
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-secondary"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="relative flex items-end gap-6 bg-secondary/50 p-6 pb-8">
          {/* Subtle pixel pattern in bg */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(0deg, #1B2A4A 1px, transparent 1px), linear-gradient(90deg, #1B2A4A 1px, transparent 1px)",
              backgroundSize: "6px 6px",
            }}
          />

          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border-2 border-card shadow-lg">
            <Image
              src={speaker.image}
              alt={speaker.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0 pb-1">
            <div className="mb-2 inline-flex items-center rounded-full bg-olive/10 px-3 py-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-olive">
                {speaker.topic}
              </span>
            </div>
            <h3 className="truncate text-xl font-bold text-foreground">
              {speaker.name}
            </h3>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {speaker.role}
            </p>
          </div>
        </div>

        {/* Bio */}
        <div className="p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {speaker.bio}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={speaker.social.url}
              className="flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-olive hover:bg-olive hover:text-white"
            >
              <SocialIcon type={speaker.social.type} />
              <span>Perfil</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Speakers() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<
    (typeof speakers)[0] | null
  >(null);
  const [scrollRef, setScrollRef] = useState<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef) return;
    const amount = 320;
    scrollRef.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section
        id="speakers"
        className="overflow-hidden bg-background py-20 lg:py-28 flex flex-col"
      >
        <div className="mx-auto max-w-6xl px-6 w-full ">
          <motion.div
            className="mb-8 flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-olive">
                Line-up 2026
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
                Speakers
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted-foreground">
                Profesionales de primer nivel compartiendo su experiencia.
                <span className="ml-2 font-mono text-xs text-olive">
                  hover para efecto 8-bit
                </span>
              </p>
            </div>

            {/* Navigation arrows */}
            <div className="mt-6 flex gap-2 md:mt-0">
              <button
                onClick={() => scroll("left")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-secondary"
                aria-label="Anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-secondary"
                aria-label="Siguiente"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Horizontal scrolling speakers */}
        <div className="relative">
          {/* Fade edges */}
          <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-12 bg-gradient-to-r from-background to-transparent md:w-24" />
          <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-12 bg-gradient-to-l from-background to-transparent md:w-24" />

          {/* Scrollable container */}
          <div
            ref={(el) => setScrollRef(el)}
            className="scrollbar-hide flex gap-6 overflow-x-auto px-6 pb-6 pt-6 md:px-16"
          >
            {speakers.map((speaker, i) => (
              <SpeakerCard
                key={speaker.name}
                speaker={speaker}
                index={i}
                onSelect={() => setSelectedSpeaker(speaker)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal overlay */}
      <AnimatePresence>
        {selectedSpeaker && (
          <SpeakerModal
            speaker={selectedSpeaker}
            onClose={() => setSelectedSpeaker(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
