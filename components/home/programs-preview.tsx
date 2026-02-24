"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, GraduationCap, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const programs = [
  {
    title: "Primary School",
    grades: "Grade 1 - 8",
    description:
      "Building strong foundations in literacy, numeracy, and critical thinking. Our primary curriculum nurtures curiosity and a love for learning.",
    image: "/images/primary-school.jpg",
    icon: BookOpen,
    color: "bg-primary",
  },
  {
    title: "Secondary School",
    grades: "Grade 9 - 10",
    description:
      "Expanding knowledge horizons with advanced academic programs, STEM education, and character development for well-rounded students.",
    image: "/images/secondary-school.jpg",
    icon: GraduationCap,
    color: "bg-accent",
  },
  {
    title: "High School",
    grades: "Grade 11 - 12",
    description:
      "Preparing students for university and beyond with rigorous academic programs, career guidance, and leadership opportunities.",
    image: "/images/high-school.jpg",
    icon: Award,
    color: "bg-primary",
  },
]

export function ProgramsPreview() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Our Programs
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Education for Every Stage
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            From primary through high school, we provide comprehensive programs designed
            to unlock every student&apos;s potential.
          </p>
        </div>

        <div
          className={`grid gap-8 md:grid-cols-3 ${
            isVisible ? "animate-slide-up" : "opacity-0"
          }`}
        >
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="group overflow-hidden rounded-2xl bg-card shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className={`absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl ${program.color} text-primary-foreground shadow-lg`}>
                  <program.icon className="h-6 w-6" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
                    {program.grades}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground">{program.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
                <Link
                  href="/programs"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 font-semibold"
          >
            <Link href="/programs" className="flex items-center gap-2">
              View All Programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
