"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Hamar Jajab School transformed my child's academic journey. The teachers are dedicated and the learning environment is exceptional.",
    name: "Halima Abdi",
    role: "Parent of Grade 8 Student",
  },
  {
    quote: "I graduated from Hamar Jajab with top marks. The school prepared me well for university and gave me confidence to pursue my dreams.",
    name: "Ahmed Farah",
    role: "Alumni, Class of 2023",
  },
  {
    quote: "The holistic approach to education at Hamar Jajab is what sets it apart. My children are not just learning - they are growing as individuals.",
    name: "Sahra Mohamed",
    role: "Parent of Two Students",
  },
]

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="bg-primary py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-primary-foreground/20 px-4 py-1.5 text-sm font-semibold text-primary-foreground">
            Testimonials
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            What Parents & Students Say
          </h2>
        </div>

        <div
          className={`grid gap-8 md:grid-cols-3 ${
            isVisible ? "animate-slide-up" : "opacity-0"
          }`}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="rounded-2xl bg-primary-foreground/10 p-8 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <Quote className="mb-4 h-8 w-8 text-primary-foreground/40" />
              <p className="text-sm leading-relaxed text-primary-foreground/90">
                {testimonial.quote}
              </p>
              <div className="mt-6 border-t border-primary-foreground/20 pt-4">
                <p className="font-semibold text-primary-foreground">{testimonial.name}</p>
                <p className="text-xs text-primary-foreground/70">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
