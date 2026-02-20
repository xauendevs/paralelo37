"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion"
import { useState, useRef } from "react"

const collaborators = [
  { name: "NovaTech", logo: "/images/sponsors/sponsor-1.jpg", url: "#", desc: "Soluciones cloud nativas" },
  { name: "CloudBridge", logo: "/images/sponsors/sponsor-2.jpg", url: "#", desc: "Infraestructura cloud" },
  { name: "DeepSense AI", logo: "/images/sponsors/sponsor-3.jpg", url: "#", desc: "Inteligencia artificial" },
  { name: "UJA Digital", logo: "/images/sponsors/sponsor-4.jpg", url: "#", desc: "Universidad de Jaen" },
  { name: "SecureOps", logo: "/images/sponsors/sponsor-5.jpg", url: "#", desc: "Ciberseguridad" },
  { name: "DevForge", logo: "/images/sponsors/sponsor-6.jpg", url: "#", desc: "Herramientas para devs" },
  { name: "Innovasur", logo: "/images/sponsors/sponsor-7.jpg", url: "#", desc: "Fundacion tecnologica" },
  { name: "OpenJaen", logo: "/images/sponsors/sponsor-8.jpg", url: "#", desc: "Comunidad open source" },
]

function LogoCard({
  collab,
  index,
  hoveredIndex,
  setHoveredIndex,
}: {
  collab: (typeof collaborators)[0]
  index: number
  hoveredIndex: number | null
  setHoveredIndex: (i: number | null) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  })

  const isHovered = hoveredIndex === index
  const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index

  function handleMouseMove(e: React.MouseEvent) {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
    setHoveredIndex(null)
  }

  return (
    <motion.div
      ref={cardRef}
      className="group relative"
      style={{
        perspective: 800,
      }}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.a
        href={collab.url}
        className="relative flex h-[180px] w-[180px] flex-col items-center justify-center overflow-hidden rounded-2xl border bg-card md:h-[220px] md:w-[220px]"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          borderColor: isHovered ? "rgba(148, 168, 59, 0.5)" : "rgba(226, 230, 236, 1)",
          boxShadow: isHovered
            ? "0 25px 50px -12px rgba(148, 168, 59, 0.25), 0 0 0 1px rgba(148, 168, 59, 0.1)"
            : "0 1px 3px rgba(0, 0, 0, 0.04)",
          scale: isHovered ? 1.08 : isOtherHovered ? 0.95 : 1,
          opacity: isOtherHovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Animated shine sweep on hover */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{
            background: isHovered
              ? [
                  "linear-gradient(105deg, transparent 40%, rgba(148, 168, 59, 0.08) 45%, rgba(148, 168, 59, 0.13) 50%, rgba(148, 168, 59, 0.08) 55%, transparent 60%)",
                  "linear-gradient(105deg, transparent 0%, rgba(148, 168, 59, 0.08) 5%, rgba(148, 168, 59, 0.13) 10%, rgba(148, 168, 59, 0.08) 15%, transparent 20%)",
                ]
              : "linear-gradient(105deg, transparent 40%, transparent 60%)",
          }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
          }}
        />

        {/* Background dot pattern - visible on hover */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: isHovered ? 0.4 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(148, 168, 59, 0.3) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />

        {/* Logo container with 3D lift */}
        <motion.div
          className="relative z-10 flex h-24 w-32 items-center justify-center md:h-28 md:w-36"
          animate={{
            y: isHovered ? -4 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{
            transform: "translateZ(30px)",
          }}
        >
          <Image
            src={collab.logo}
            alt={`Logo de ${collab.name}`}
            fill
            className="object-contain transition-all duration-500"
            style={{
              filter: isHovered ? "none" : "grayscale(100%) opacity(0.5)",
            }}
          />
        </motion.div>

        {/* Name + desc with entrance animation */}
        <motion.div
          className="relative z-10 mt-3 text-center"
          animate={{ y: isHovered ? -2 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ transform: "translateZ(20px)" }}
        >
          <motion.span
            className="block text-sm font-bold tracking-wide"
            animate={{
              color: isHovered ? "#1B2A4A" : "#5A6A85",
            }}
            transition={{ duration: 0.3 }}
          >
            {collab.name}
          </motion.span>
          <AnimatePresence>
            {isHovered && (
              <motion.span
                className="mt-1 block font-mono text-[10px] uppercase tracking-widest text-olive"
                initial={{ opacity: 0, y: 4, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 4, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                {collab.desc}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Corner brackets that appear on hover */}
        <motion.div
          className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-olive"
          animate={{ opacity: isHovered ? 0.6 : 0, scale: isHovered ? 1 : 0.5 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-olive"
          animate={{ opacity: isHovered ? 0.6 : 0, scale: isHovered ? 1 : 0.5 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-olive"
          animate={{ opacity: isHovered ? 0.6 : 0, scale: isHovered ? 1 : 0.5 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-olive"
          animate={{ opacity: isHovered ? 0.6 : 0, scale: isHovered ? 1 : 0.5 }}
          transition={{ duration: 0.3 }}
        />
      </motion.a>
    </motion.div>
  )
}

export function Sponsors() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="sponsors" className="relative overflow-hidden bg-secondary py-20 lg:py-28">
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-olive">
            Nos apoyan
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Colaboradores
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
            Empresas y comunidades que hacen posible Paralelo 37.
          </p>
        </motion.div>

        {/* Logo grid with 3D cards */}
        <div className="flex flex-wrap items-center justify-center gap-5 md:gap-6">
          {collaborators.map((collab, i) => (
            <LogoCard
              key={collab.name}
              collab={collab}
              index={i}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
            />
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="mb-5 text-sm text-muted-foreground">
            {"Quieres que tu empresa aparezca aqui?"}
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-olive/30 text-foreground hover:border-olive hover:bg-olive/5"
          >
            <Link href="#" className="flex items-center gap-2">
              Quiero colaborar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
