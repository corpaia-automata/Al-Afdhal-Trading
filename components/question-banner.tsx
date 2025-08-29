"use client"

import { AnimatedSection } from "./animated-section"
import { Button } from "@/components/ui/button"

export function QuestionBanner() {
  return (
    <AnimatedSection className="px-4">
      <div className="container mx-auto">
        <div className="rounded-xl bg-blue-600 px-6 py-6 text-white shadow-sm">
          <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_auto]">
            <div>
              <p className="text-sm">Have question?</p>
              <p className="text-lg font-semibold">If you’re still confused, book your free consultation now.</p>
            </div>
            <Button variant="secondary" className="justify-self-start md:justify-self-center">
              +974 5016 4440
            </Button>
            <Button variant="secondary" className="justify-self-start md:justify-self-end">
              Explore more
            </Button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
