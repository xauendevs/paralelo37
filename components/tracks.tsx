"use client"

import { motion } from "framer-motion"
import {
  Mic,
  Code2,
  Users,
  Cpu,
  Cloud,
  Shield,
} from "lucide-react"

const topics = [
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    description: "Modelos, MLOps y aplicaciones reales de inteligencia artificial.",
    color: "bg-olive/10 text-olive",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Infraestructura, CI/CD, Kubernetes y plataformas cloud-native.",
    color: "bg-navy/10 text-navy",
  },
  {
    icon: Code2,
    title: "Craft & Clean Code",
    description: "Arquitectura de software, testing y buenas practicas de desarrollo.",
    color: "bg-olive/10 text-olive",
  },
  {
    icon: Shield,
    title: "Seguridad",
    description: "AppSec, threat modeling y seguridad en el ciclo de desarrollo.",
    color: "bg-navy/10 text-navy",
  },
  {
    icon: Users,
    title: "Cultura & Equipos",
    description: "Liderazgo tecnico, cultura de equipo y crecimiento profesional.",
    color: "bg-olive/10 text-olive",
  },
  {
    icon: Mic,
    title: "Open Source",
    description: "Contribuir, mantener y construir comunidad en el ecosistema open source.",
    color: "bg-navy/10 text-navy",
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Tracks() {
  return (
    <section id="tracks" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-olive">
            Contenido
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Tracks & Tematicas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un programa disenado para cubrir lo que realmente importa en el desarrollo de software.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, i) => (
            <motion.article
              key={topic.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.2 },
              }}
              className="group cursor-default rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${topic.color} transition-transform duration-300 group-hover:scale-110`}>
                <topic.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-foreground">{topic.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {topic.description}
              </p>
              {/* Bottom accent */}
              <div className="mt-4 h-0.5 w-0 rounded-full bg-olive/40 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <motion.div
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-shadow hover:shadow-lg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute top-0 left-0 h-full w-1 bg-navy transition-all duration-300 group-hover:w-1.5" />
            <div className="mb-3 inline-block rounded-full bg-navy/10 px-3 py-1 font-mono text-xs font-medium text-navy">
              Auditorio Principal
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">Charlas</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Sesiones de 30-45 minutos con speakers nacionales e internacionales.
              Keynotes, lightning talks y paneles de discusion.
            </p>
          </motion.div>
          <motion.div
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-shadow hover:shadow-lg"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="absolute top-0 left-0 h-full w-1 bg-olive transition-all duration-300 group-hover:w-1.5" />
            <div className="mb-3 inline-block rounded-full bg-olive/10 px-3 py-1 font-mono text-xs font-medium text-olive">
              Workshop Lab
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">Talleres</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Sesiones hands-on de 90 minutos. Trae tu portatil y aprende
              haciendo con expertos en cada tecnologia.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
