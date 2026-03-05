"use client";
import { motion } from "framer-motion";

const industries = [
  { img: "/industries/government.webp", label: "Government" },
  { img: "/industries/banking.webp", label: "Banking" },
  { img: "/industries/insurance.webp", label: "Insurance" },
  { img: "/industries/corporates.webp", label: "Corporates" },
  { img: "/industries/Healthcare.webp", label: "Healthcare" },
  { img: "/industries/education.webp", label: "Education" },
  { img: "/industries/oilandgas.webp", label: "Oil and Gas" },
  { img: "/industries/constructors.webp", label: "Constructors" },
];


export default function IndustriesGrid() {
  return (
    <section className="min-h-md   bg-white text-slate-900 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-5xl font-bold mb-4">
            Client Industries
          </h3>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            We partner with organizations across diverse sectors, delivering
            tailored solutions that align with the unique needs of each
            industry.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {industries.map(({ img, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 8, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="relative h-40 rounded-xl bg-cover bg-center overflow-hidden shadow-lg"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px] transition duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-center text-base font-semibold text-white">
                {label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
