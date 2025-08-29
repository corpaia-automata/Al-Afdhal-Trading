"use client"
import { motion } from "framer-motion"

const items = [
  "Information Technology",
  "Financial Services",
  "Travel & Hospitality",
  "Manufacturing",
  "Healthcare",
  "Education",
  "Retail",
  "Government",
]

export default function IndustriesGrid() {
  return (
    <section className="bg-slate-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h3 className="text-center text-2xl font-semibold mb-6">Client Industries</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="relative h-28 rounded-md bg-[url('/industry-background.png')] bg-cover bg-center"
            >
              <div className="absolute inset-0 rounded-md bg-black/40" />
              <div className="absolute inset-x-0 bottom-0 p-2 text-center text-sm">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
