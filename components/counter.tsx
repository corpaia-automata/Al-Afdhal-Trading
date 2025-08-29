"use client"

import { useRef, useState } from "react"
import { animate, motion, useInView, useIsomorphicLayoutEffect } from "framer-motion"

type CounterProps = {
  to: number
  from?: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function Counter({
  to,
  from = 0,
  duration = 1.1,
  prefix = "",
  suffix = "",
  className = "text-3xl font-bold text-blue-600",
}: CounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(containerRef, { once: true, amount: 0.5 })
  const [played, setPlayed] = useState(false)

  useIsomorphicLayoutEffect(() => {
    if (!inView || played || !spanRef.current) return
    setPlayed(true)
    const controls = animate(from, to, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        if (spanRef.current) {
          spanRef.current.textContent = Math.round(v).toLocaleString()
        }
      },
    })
    return () => controls.stop()
  }, [from, to, duration, inView, played])

  return (
    <div ref={containerRef} className="inline-flex items-baseline gap-1">
      {prefix ? <span className={className}>{prefix}</span> : null}
      <motion.span
        ref={spanRef}
        className={className}
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        aria-live="polite"
      />
      {suffix ? <span className={className}>{suffix}</span> : null}
      <span className="sr-only">
        {prefix}
        {to}
        {suffix}
      </span>
    </div>
  )
}
