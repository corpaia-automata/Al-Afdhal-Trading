"use client"

import { AnimatedSection } from "./animated-section"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const faqs = [
  {
    q: "How does this service work?",
    a: "We diagnose, quote transparently, and repair with genuine parts. Pickup and delivery available.",
  },
  { q: "What devices do you repair?", a: "Laptops, desktops, printers, and peripherals from leading brands." },
  { q: "How long does repair take?", a: "Most repairs complete within 24–72 hours depending on part availability." },
  { q: "Do you offer warranty?", a: "Yes, all repairs come with standard warranty on parts and labor." },
  { q: "Is on-site support available?", a: "On-site service is available for businesses and critical issues." },
]

export function FAQWithForm() {
  return (
    <AnimatedSection className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-3 h-2 w-16 rounded-full bg-blue-600/80" />
          <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            Frequently Asked <span className="text-blue-600">Question</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Get answers to common questions about our repair services and process.
          </p>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
          {/* FAQ list */}
          <div className="space-y-3">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="rounded-lg border bg-background">
                  <AccordionTrigger className="px-4">{item.q}</AccordionTrigger>
                  <AccordionContent className="px-4 pb-4 text-sm text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Contact form */}
          <form className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input aria-label="Your Name" placeholder="Your Name" />
            <Input aria-label="Your Email" type="email" placeholder="Your Email" />
            <Input aria-label="Phone" placeholder="Phone" />
            <Input aria-label="Location" placeholder="Location" />
            <Textarea aria-label="Message" placeholder="Your message..." className="sm:col-span-2 min-h-28" />
            <div className="sm:col-span-2">
              <Button className="bg-blue-600 hover:bg-blue-700">Submit</Button>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  )
}
