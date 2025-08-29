"use client"

import { AnimatedSection } from "./animated-section"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function BrochureDownload() {
  return (
    <AnimatedSection className="bg-black py-16 text-white">
      <div className="container mx-auto grid items-center gap-8 px-4 md:grid-cols-2">
        <div className="flex items-center gap-4">
          <Image
            src="/images/footer-skyline.png"
            alt="Brand mark"
            width={120}
            height={60}
            className="h-16 w-auto rounded bg-white/10 p-2"
          />
          <div className="text-sm opacity-80">
            Since 1995 <span className="sr-only">brand</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-pretty text-white/90">
            All our products and services, simplified in one brochure. Download and keep it handy.
          </p>
          <Button className="mt-4 bg-white text-black hover:bg-white/90">Download</Button>
        </div>
      </div>
    </AnimatedSection>
  )
}
