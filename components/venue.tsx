"use client"

import { motion } from "framer-motion"
import { MapPin, Train, Utensils, Building2 } from "lucide-react"

const venueInfo = [
  {
    icon: Building2,
    title: "Fundacion Innovasur",
    description:
      "Sede del evento. Un espacio moderno de innovacion y tecnologia en el corazon de Jaen.",
  },
  {
    icon: Train,
    title: "Como llegar",
    description:
      "Conexiones directas por tren y autobus desde Madrid, Sevilla, Granada y Cordoba.",
  },
  {
    icon: Utensils,
    title: "Gastronomia",
    description:
      "Tapas incluidas en la entrada. Jaen es la cuna del aceite de oliva virgen extra.",
  },
]

export function Venue() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-background py-20 lg:py-28"
    >
      {/* Decorative map-like dots */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1B2A4A 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-olive">
            Ubicacion
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Fundacion Innovasur, Jaen
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Una ciudad con historia, cultura y el mejor aceite de oliva del
            mundo.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info cards */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            {venueInfo.map((item, i) => (
              <motion.div
                key={item.title}
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-lg"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-olive/10 transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="h-5 w-5 text-olive" />
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Address card */}
            <motion.div
              className="flex items-center gap-3 rounded-xl border border-olive/20 bg-olive/5 px-5 py-4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <MapPin className="h-4 w-4 shrink-0 text-olive" />
              <p className="text-sm font-medium text-foreground">
                C/ Isaac Peral, 3, 23005 Jaen, Espana
              </p>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            className="overflow-hidden rounded-2xl border border-border shadow-lg lg:col-span-3"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3157.7!2d-3.7875!3d37.7796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6dd7fa06e8ae31%3A0x4e28d44c5e71e5ea!2sFundaci%C3%B3n%20Innovasur!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "320px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicacion Fundacion Innovasur, Jaen"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </motion.div>
        </div>

        {/* Coordinates badge */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-olive/20 bg-olive/5 px-5 py-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-olive" />
            <span className="font-mono text-xs tracking-wider text-muted-foreground">
              {"37.7796\u00B0 N, 3.7849\u00B0 W"}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
