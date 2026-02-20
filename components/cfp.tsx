"use client"

import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Cfp() {
  return (
    <section id="cfp" className="relative overflow-hidden bg-navy py-20 lg:py-28">
      {/* Grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-olive/30 bg-olive/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-olive" />
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-olive-light">
              Call for Papers
            </span>
          </div>
        </motion.div>

        <motion.h2
          className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          Comparte tu conocimiento
        </motion.h2>

        <motion.p
          className="mb-10 text-lg leading-relaxed text-white/70"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Buscamos charlas y talleres sobre ingenieria de software, cultura de desarrollo
          y tecnologia. No importa si es tu primera vez o si eres un speaker experimentado.
        </motion.p>

        <motion.div
          className="mb-10 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {["Charla (30 min)", "Lightning Talk (10 min)", "Taller (90 min)"].map(
            (format) => (
              <span
                key={format}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                {format}
              </span>
            )
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Button
            asChild
            size="lg"
            className="animate-pulse-glow bg-olive text-white shadow-lg hover:bg-olive-light"
          >
            <Link href="#" className="flex items-center gap-2">
              Enviar propuesta
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-5 font-mono text-sm text-white/40">
            Fecha limite: 15 de Marzo, 2026
          </p>
        </motion.div>
      </div>
    </section>
  )
}
