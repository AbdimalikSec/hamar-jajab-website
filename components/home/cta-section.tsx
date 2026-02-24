"use client"

import Link from "next/link"
import { ArrowRight, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function CTASection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className={`relative overflow-hidden rounded-3xl bg-foreground p-10 text-center lg:p-16 ${
            isVisible ? "animate-scale-in" : "opacity-0"
          }`}
        >
          {/* Decorative blobs */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative">
            <h2 className="font-serif text-3xl font-bold text-background md:text-4xl lg:text-5xl">
              Ready to Give Your Child<br />the Best Education?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-background/70">
              Join thousands of families who trust Hamar Jajab School for their children&apos;s
              education. Enrollment is now open for all levels.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary px-8 text-primary-foreground font-semibold shadow-xl shadow-primary/40 hover:bg-primary/90"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Apply Now
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <a
                href="tel:+252616662540"
                className="flex items-center gap-2 rounded-full border border-background/30 px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background/10"
              >
                <Phone className="h-4 w-4" />
                Call Us: +252 616 662 540
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-background/60">
              <MapPin className="h-4 w-4" />
              28HH+WM4, Mogadishu, Somalia
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
