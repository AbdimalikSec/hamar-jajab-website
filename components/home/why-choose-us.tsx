"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const features = [
  "Qualified & experienced teaching staff",
  "Modern classrooms and learning resources",
  "Holistic approach to student development",
  "Safe and nurturing environment",
  "Strong community and parent involvement",
  "Extracurricular activities and sports",
]

export function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className={`flex flex-col items-center gap-12 lg:flex-row lg:gap-16 ${
            isVisible ? "" : "opacity-0"
          }`}
        >
          {/* Image Side */}
          <div className={`flex-1 ${isVisible ? "animate-slide-in-left" : ""}`}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/classroom.jpg"
                  alt="Hamar Jajab School classroom"
                  width={600}
                  height={450}
                  className="h-auto w-full object-cover"
                />
              </div>
              {/* Experience badge */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-primary p-5 text-center text-primary-foreground shadow-xl lg:-right-8">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-xs font-medium">Years of<br />Excellence</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className={`flex-1 ${isVisible ? "animate-slide-in-right" : ""}`}>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
              Shaping Tomorrow&apos;s Leaders Today
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              At Hamar Jajab School, we believe every child deserves access to quality
              education. Our comprehensive curriculum combined with dedicated teachers
              creates an environment where students thrive.
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-center gap-3"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent">
                    <CheckCircle className="h-4 w-4 text-accent-foreground" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              size="lg"
              className="mt-8 rounded-full px-8 font-semibold shadow-lg shadow-primary/25"
            >
              <Link href="/about" className="flex items-center gap-2">
                Discover More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
