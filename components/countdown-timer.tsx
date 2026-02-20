"use client"

import { useEffect, useState } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [time, setTime] = useState<TimeLeft>(calculateTimeLeft(targetDate))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setTime(calculateTimeLeft(targetDate))
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  if (!mounted) {
    return (
      <div className="flex items-center justify-center gap-3 md:gap-6">
        {["Dias", "Horas", "Min", "Seg"].map((label) => (
          <div key={label} className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-card shadow-sm md:h-20 md:w-20">
              <span className="font-mono text-2xl font-bold text-foreground md:text-3xl">
                --
              </span>
            </div>
            <span className="mt-2 font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              {label}
            </span>
          </div>
        ))}
      </div>
    )
  }

  const blocks = [
    { value: time.days, label: "Dias" },
    { value: time.hours, label: "Horas" },
    { value: time.minutes, label: "Min" },
    { value: time.seconds, label: "Seg" },
  ]

  return (
    <div className="flex items-center justify-center gap-3 md:gap-6">
      {blocks.map((block) => (
        <div key={block.label} className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-card shadow-sm transition-transform hover:scale-105 md:h-20 md:w-20">
            <span className="font-mono text-2xl font-bold text-foreground tabular-nums md:text-3xl">
              {String(block.value).padStart(2, "0")}
            </span>
          </div>
          <span className="mt-2 font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  )
}
