"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Counter } from "@/components/counter"
import FAQ from "@/components/faq"
import Testimonials from "@/components/testimonials"
import { FacilityCTA, BrochureDownload, QuestionBanner } from "@/components/ctas"

function SectionTitle(props: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <h2 className="text-balance text-2xl md:text-3xl font-semibold">{props.title}</h2>
      {props.subtitle ? <p className="mt-2 text-gray-600">{props.subtitle}</p> : null}
    </div>
  )
}

export default function Home() {
  // Product cards with hard-coded placeholder URLs per guidelines
  const products = [
    {
      name: "Printing consumables",
      img: "/placeholder-xitht.png",
    },
    {
      name: "Computers",
      img: "/placeholder-dqxno.png",
    },
    {
      name: "Hard Disk",
      img: "/placeholder-ohhay.png",
    },
    {
      name: "Processor Fan",
      img: "/placeholder-k9ob0.png",
    },
    {
      name: "Keyboard",
      img: "/mechanical-keyboard.png",
    },
    {
      name: "Charging Connector",
      img: "/placeholder-d64iy.png",
    },
    {
      name: "Printer Parts",
      img: "/placeholder-3r3ku.png",
    },
    {
      name: "Battery",
      img: "/placeholder-6y87k.png",
    },
  ]

  const industries = [
    { name: "Information Technology", img: "/placeholder-3ur1m.png" },
    { name: "Financial Services", img: "/placeholder-x6iam.png" },
    { name: "Travel & Hospitality", img: "/placeholder-rhk1g.png" },
    { name: "Healthcare", img: "/healthcare-concept.png" },
    { name: "Education", img: "/placeholder-z007b.png" },
    { name: "Manufacturing", img: "/placeholder-cg6pj.png" },
    { name: "Retail", img: "/retail-storefront.png" },
    { name: "Government", img: "/placeholder-jy95i.png" },
  ]

  return (
    <main className="min-h-dvh bg-white text-gray-900">
      <Navbar />

      {/* Hero */}
      <section className="bg-blue-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-pretty text-3xl md:text-4xl font-bold">Premier IT Products wholesaler in Qatar</h1>
            <p className="mt-4 text-blue-50 leading-relaxed">
              With over 3 decades of expertise, Al Afadhal is Qatar&apos;s trusted wholesale supplier of high‑quality IT
              hardware. We provide top‑brand computers, printers, servers, and accessories at the most competitive
              prices, with guaranteed on‑time delivery.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="tel:+97450184440"
                className="rounded-md bg-blue-800 px-4 py-2 text-sm font-medium hover:bg-blue-900"
              >
                Call us
              </a>
              <a
                href="https://wa.me/97450184440"
                className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
              >
                WhatsApp us
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            {/* Using provided reference image as hero-side visual */}
            <img
              src="/images/reference-1.png"
              alt="Reference hero layout with hardware collage"
              className="w-full rounded-lg shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Brand logos */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid grid-cols-3 md:grid-cols-8 gap-6 items-center">
            {[
              "/ricoh-logo.png",
              "/placeholder.svg?height=28&width=100",
              "/placeholder.svg?height=28&width=100",
              "/placeholder.svg?height=28&width=100",
              "/placeholder.svg?height=28&width=100",
              "/placeholder.svg?height=28&width=100",
              "/placeholder.svg?height=28&width=100",
              "/placeholder.svg?height=28&width=100",
            ].map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt="Brand logo"
                className="mx-auto h-7 w-auto opacity-80"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Repair service intro */}
      <section id="repair">
        <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="/images/reference-2.png"
              alt="Reference section with testimonial, vision/mission and achievements"
              className="w-full rounded-lg border"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl md:text-2xl font-semibold">We are here to manage Quality Repair Service</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              We formed to take away all the hassles of laptop repair services with transparent pocket‑friendly rates
              and state‑of‑the‑art lab stations. We pick‑repair‑drop your laptop, supply you with a reliable and prompt
              repair service and facilitate you with reduced costs and efforts.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="tel:+97450184440"
                className="rounded-md bg-red-600 px-4 py-2 text-white text-sm font-medium hover:bg-red-700"
              >
                Call us
              </a>
              <a
                href="https://wa.me/97450184440"
                className="rounded-md bg-emerald-500 px-4 py-2 text-white text-sm font-medium hover:bg-emerald-600"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats with counter animation */}
      <section className="border-y bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <Counter to={2000} suffix="+" />
            <p className="mt-2 text-sm text-gray-600">Projects Completed</p>
          </div>
          <div>
            <Counter to={400} suffix="+" />
            <p className="mt-2 text-sm text-gray-600">Laptop Serviced</p>
          </div>
          <div>
            <Counter to={30} />
            <p className="mt-2 text-sm text-gray-600">Years Experience</p>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section id="products">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle
            title="Wholesale & Retail IT Products"
            subtitle="Supplier in Qatar — genuine IT components and accessories for all your technology needs"
          />
          <motion.div
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            {products.map((p, i) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="rounded-lg border p-4 hover:shadow-md bg-white"
              >
                <img src={p.img || "/placeholder.svg"} alt={`${p.name} image`} className="w-full rounded-md" />
                <h4 className="mt-3 font-medium">{p.name}</h4>
                <div className="mt-3 flex justify-between items-center text-sm">
                  <a href="#details" className="text-blue-600 hover:underline">
                    Details
                  </a>
                  <a href="#contact" className="rounded-md border px-2.5 py-1.5 hover:bg-gray-50">
                    Contact
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Services pills + feature block */}
      <section id="services" className="bg-blue-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle
            title="Our Services"
            subtitle="Professional repair services for electronic devices with expert technicians and quality assurance"
          />
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-white border px-3 py-1.5 text-xs md:text-sm text-gray-700">
              Computer Repairs
            </span>
            <span className="rounded-full bg-white border px-3 py-1.5 text-xs md:text-sm text-gray-700">
              Desktop Repairs
            </span>
            <span className="rounded-full bg-white border px-3 py-1.5 text-xs md:text-sm text-gray-700">
              Printer Repairs
            </span>
            <span className="rounded-full bg-white border px-3 py-1.5 text-xs md:text-sm text-gray-700">
              Laptop Repairs
            </span>
            <span className="rounded-full bg-white border px-3 py-1.5 text-xs md:text-sm text-gray-700">
              Quality Support
            </span>
          </div>

          <motion.div
            className="mt-8 grid md:grid-cols-2 gap-8 items-start"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="/placeholder.svg?height=340&width=560"
              alt="Technician repairing a PC"
              className="w-full rounded-lg border"
            />
            <div>
              <h3 className="text-center md:text-left font-semibold">PC Computer gone down?</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                From hardware failures to software issues, we provide complete computer repair services to restore
                performance and reliability. Our experts handle upgrades, troubleshooting, and maintenance to ensure
                your computers run smoothly at home or at work.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#start"
                  className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm font-medium hover:bg-blue-700"
                >
                  Start Now
                </a>
                <a
                  href="tel:+97450184440"
                  className="rounded-md bg-red-600 px-4 py-2 text-white text-sm font-medium hover:bg-red-700"
                >
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Industries */}
      <section id="industries" className="bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h3 className="text-center text-white font-semibold">Client Industries</h3>
          <motion.div
            className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            {industries.map((it, i) => (
              <motion.figure
                key={it.name}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="relative overflow-hidden rounded-lg"
              >
                <img
                  src={it.img || "/placeholder.svg"}
                  alt={`${it.name} background`}
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute inset-0 bg-black/40 text-white flex items-end p-3 text-sm">
                  {it.name}
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="text-center">
            <h2 className="text-balance text-2xl md:text-3xl font-semibold">
              Frequently Asked <span className="text-blue-600">Question</span>
            </h2>
            <p className="mt-2 text-gray-600">Get answers to common questions about our repair services and process</p>
          </div>
          <div className="mt-8">
            <FAQ />
          </div>
        </div>
      </section>

      {/* Facilities CTA */}
      <section id="facilities">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <FacilityCTA />
        </div>
      </section>

      {/* Brochure Download */}
      <section id="brochure">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <BrochureDownload />
        </div>
      </section>

      {/* Question Banner */}
      <section id="question-banner">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <QuestionBanner />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle title="What Our Clients Say" />
          <Testimonials />
        </div>
      </section>

      {/* Footer stays last */}
      <Footer />
    </main>
  )
}
