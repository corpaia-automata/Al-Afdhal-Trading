"use client"

import { AnimatedSection } from "./animated-section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function FacilitiesCTA() {
  return (
    <AnimatedSection className="bg-blue-600 py-14 text-white">
      <div className="container mx-auto grid items-center gap-8 px-4 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase/relaxed opacity-90">Why choose our facilities</p>
          <h3 className="mt-2 text-pretty text-2xl font-semibold md:text-3xl">
            Technology Made Simple. Expert Service. Genuine Parts, Trusted Delivery
          </h3>
          <Button variant="secondary" className="mt-6">
            Contact Us
          </Button>
        </div>
        <div className="grid gap-3">
          <Input readOnly value="24x7 support service" className="bg-white/95 text-black" />
          <Input readOnly value="Good performance" className="bg-white/95 text-black" />
          <Input readOnly value="Repair process" className="bg-white/95 text-black" />
        </div>
      </div>
    </AnimatedSection>
  )
}
