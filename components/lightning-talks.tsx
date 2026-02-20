"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import {
  Zap,
  Timer,
  MessageSquare,
  Lightbulb,
  ClipboardList,
  ChevronRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const rules = [
  {
    icon: Timer,
    title: "5 Minutos exactos",
    description:
      "Cuando el cronometro llegue a cero, el publico aplaude y pasamos al siguiente. Es parte de la diversion!",
  },
  {
    icon: MessageSquare,
    title: "Tematica libre (pero tech)",
    description:
      "Una herramienta, una metodologia, un fail epico o ese lenguaje de programacion que nadie entiende menos tu.",
  },
  {
    icon: Lightbulb,
    title: "Sin presion",
    description:
      "No hace falta ser un ponente profesional. Solo necesitas ganas de compartir algo con la comunidad.",
  },
];

const ideas = [
  "Como borre la base de datos de un cliente y sobrevivi",
  "3 extensiones de VS Code que te haran un 10% mas rapido",
  "Por que deberias aprender Rust este fin de semana",
  "Mi setup de teclado mecanico: necesitas gastar 300 euros?",
  "El bug que me tuvo 3 dias sin dormir",
  "Automatiza tu vida con scripts de 20 lineas",
];

function TypingText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span>
      {displayed}
      {started && displayed.length < text.length && (
        <span className="animate-pulse text-olive">|</span>
      )}
    </span>
  );
}

function CountdownRing() {
  const [count, setCount] = useState(5);
  const [isRunning, setIsRunning] = useState(false);
  const circumference = 2 * Math.PI * 40;

  useEffect(() => {
    if (!isRunning || count <= 0) return;
    const timer = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(timer);
  }, [isRunning, count]);

  return (
    <button
      onClick={() => {
        if (count <= 0) {
          setCount(5);
          setIsRunning(false);
        } else {
          setIsRunning(!isRunning);
        }
      }}
      className="group relative flex h-24 w-24 items-center justify-center transition-transform hover:scale-105"
      aria-label={isRunning ? "Pausar cronometro" : "Iniciar cronometro"}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 96 96">
        <circle
          cx="48"
          cy="48"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-border"
        />
        <circle
          cx="48"
          cy="48"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className={count <= 1 ? "text-red-500" : "text-olive"}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - count / 5)}
          style={{ transition: "stroke-dashoffset 1s linear" }}
        />
      </svg>
      <span
        className={`font-mono text-2xl font-bold transition-colors ${
          count <= 1 ? "text-red-500" : "text-foreground"
        }`}
      >
        {count <= 0 ? "!" : `0:0${count}`}
      </span>
    </button>
  );
}

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [count, setCount] = useState(300); // 5 minutos en segundos
  const [isRunning, setIsRunning] = useState(false);
  const circumference = 2 * Math.PI * 40;

  useEffect(() => {
    if (isRunning && count > 0) {
      const timer = setTimeout(() => {
        setCount((prevCount) => prevCount - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isRunning, count]);

  const minutes = Math.floor(count / 60);
  const seconds = count % 60;

  return (
    <button
      onClick={() => setIsRunning(!isRunning)}
      className="group relative flex h-24 w-24 items-center justify-center transition-transform hover:scale-105"
      aria-label={isRunning ? "Pausar cronómetro" : "Iniciar cronómetro"}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 96 96">
        <circle
          cx="48"
          cy="48"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-muted-foreground"
        />
        <circle
          cx="48"
          cy="48"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * count) / 300}
          className="text-olive"
          style={{ transition: "stroke-dashoffset 0.3s linear" }}
        />
      </svg>
      <span
        className={`font-mono text-2xl font-bold transition-colors ${
          count <= 10 ? "text-red-500" : "text-foreground"
        }`}
      >
        {count <= 0 ? "!" : `${minutes}:${seconds.toString().padStart(2, "0")}`}
      </span>
    </button>
  );
}

export function LightningTalks() {
  return (
    <section
      id="lightning"
      className="relative overflow-hidden bg-background py-20 lg:py-28"
    >
      {/* Decorative dashed lines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 left-1/4 h-px w-32 border-t border-dashed border-olive/20" />
        <div className="absolute right-1/4 bottom-32 h-px w-48 border-t border-dashed border-navy/10" />
        <div className="absolute top-1/3 right-12 h-32 w-px border-l border-dashed border-olive/15" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-olive/20 bg-olive/5 px-4 py-2"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Zap className="h-4 w-4 text-olive" />
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-olive">
              Lightning Talks
            </span>
          </motion.div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Tienes 5 minutos?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            En Paralelo 37 no solo vienen expertos a dar charlas; el escenario
            tambien es tuyo. Si tienes algo que te apasiona, un truco que te
            salva la vida cada dia o una historia de terror en produccion, las
            Lightning Talks son tu momento.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Rules - Left side */}
          <div className="space-y-5 lg:col-span-3">
            <motion.p
              className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Las reglas del juego
            </motion.p>

            {rules.map((rule, i) => (
              <motion.div
                key={rule.title}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-olive/30 hover:shadow-lg"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 4 }}
              >
                {/* Left accent bar */}
                <div className="absolute top-0 left-0 h-full w-1 bg-olive/40 transition-all duration-300 group-hover:bg-olive group-hover:shadow-[0_0_8px_rgba(148,168,59,0.3)]" />

                <div className="flex items-start gap-4 pl-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-olive/10 transition-all duration-300 group-hover:bg-olive/20 group-hover:scale-110">
                    <rule.icon className="h-5 w-5 text-olive" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-bold text-foreground">
                      {rule.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {rule.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive countdown + CTA - Right side */}
          <motion.div
            className="flex flex-col items-center justify-center gap-8 lg:col-span-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 shadow-sm">
              <p className="font-mono text-xs text-muted-foreground">
                Prueba el cronometro
              </p>
              <CountdownTimer
                targetDate={new Date(Date.now() + 5 * 60 * 1000).toISOString()}
              />
              <p className="text-center text-xs text-muted-foreground">
                Haz click para iniciar
              </p>
            </div>

            {/* Sign up info */}
            <motion.div
              className="w-full rounded-xl border border-dashed border-olive/30 bg-olive/5 p-6 text-center"
              whileHover={{ borderColor: "rgba(148,168,59,0.6)" }}
            >
              <ClipboardList className="mx-auto mb-3 h-6 w-6 text-olive" />
              <h4 className="mb-2 text-sm font-bold text-foreground">
                Como me apunto?
              </h4>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Habra una pizarra fisica junto al mostrador de entrada el dia
                del evento. Solo tienes que escribir tu nombre y el titulo de tu
                charla. Las plazas vuelan!
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Ideas carousel */}
        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="mb-5 text-center font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Ideas para inspirarte
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ideas.map((idea, i) => (
              <motion.div
                key={idea}
                className="group flex cursor-default items-start gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:border-olive/30 hover:shadow-md"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.5 + i * 0.06,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -2, x: 2 }}
              >
                <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-olive/50 transition-colors group-hover:text-olive" />
                <p className="text-sm font-medium leading-snug text-foreground/80 group-hover:text-foreground">
                  &quot;{idea}&quot;
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
