"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const teachers = [
  {
    name: "Amina Hassan",
    role: "Primary School Lead",
    subject: "English & Social Studies",
    image: "/images/teacher-1.jpg",
  },
  {
    name: "Mohamed Ali",
    role: "Science Department Head",
    subject: "Physics & Chemistry",
    image: "/images/teacher-2.jpg",
  },
  {
    name: "Fatima Omar",
    role: "Islamic Studies Teacher",
    subject: "Arabic & Quran Studies",
    image: "/images/teacher-3.jpg",
  },
  {
    name: "Abdi Yusuf",
    role: "Mathematics Teacher",
    subject: "Mathematics & Statistics",
    image: "/images/teacher-4.jpg",
  },
]

export function TeachersPreview() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Our Teachers
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
            Meet Our Expert Educators
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Our dedicated teachers bring years of experience and passion for education.
            They are committed to helping every student succeed.
          </p>
        </div>

        <div
          className={`grid gap-8 sm:grid-cols-2 lg:grid-cols-4 ${
            isVisible ? "animate-slide-up" : "opacity-0"
          }`}
        >
          {teachers.map((teacher, index) => (
            <div
              key={teacher.name}
              className="group text-center"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative mx-auto mb-4 h-64 w-full overflow-hidden rounded-2xl">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{teacher.name}</h3>
              <p className="text-sm font-medium text-primary">{teacher.role}</p>
              <p className="mt-1 text-xs text-muted-foreground">{teacher.subject}</p>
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
            <Link href="/teachers" className="flex items-center gap-2">
              View All Teachers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
