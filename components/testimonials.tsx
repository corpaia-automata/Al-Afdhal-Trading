"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const reviews = [
  { name: "Name", text: "Great service and quick turnaround.", stars: 5 },
  { name: "Name", text: "Transparent pricing and helpful staff.", stars: 5 },
  { name: "Name", text: "Reliable parts and warranty support.", stars: 5 },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const next = () => setIndex((i) => (i + 1) % reviews.length)
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length)

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="relative overflow-hidden">
        <motion.div
          key={index}
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-3 gap-4"
        >
          {Array.from({ length: 3 }).map((_, i) => {
            const r = reviews[(index + i) % reviews.length]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="rounded-md border p-4 bg-background"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-muted" />
                  <div className="font-medium">{r.name}</div>
                  <div className="ml-auto text-amber-500 text-sm" aria-label={`${r.stars} star rating`}>
                    {"★".repeat(r.stars)}
                  </div>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">{r.text}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials pagination">
            {reviews.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={index === i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  index === i ? "bg-blue-600" : "bg-foreground/20 hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <button onClick={prev} className="rounded border px-3 py-1 hover:bg-muted" aria-label="Previous">
              Prev
            </button>
            <button
              onClick={next}
              className="rounded bg-blue-600 text-white px-3 py-1 hover:bg-blue-700"
              aria-label="Next"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
