"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useEffect, useState, useRef } from "react"

const stats = [
  { value: 15, suffix: "+", label: "Years of Educational Excellence" },
  { value: 2500, suffix: "+", label: "Students Enrolled in All Programs" },
  { value: 120, suffix: "+", label: "Experienced & Certified Teachers" },
  { value: 98, suffix: "%", label: "Student Success & Graduation Rate" },
]

function CountUpNumber({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return
    hasAnimated.current = true

    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <span className="text-4xl font-bold text-primary md:text-5xl">
      {isVisible ? count.toLocaleString() : "0"}{suffix}
    </span>
  )
}

export function StatsSection() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section ref={ref} className="bg-card py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            About Us
          </span>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-xl leading-relaxed text-foreground md:text-2xl">
            We are passionate about empowering learners across{" "}
            <span className="font-bold">Mogadishu and beyond</span> with high-quality,
            accessible & engaging education. Our mission is nurturing the next generation
            of leaders.
          </p>
        </div>

        <div
          className={`grid grid-cols-2 gap-8 lg:grid-cols-4 ${
            isVisible ? "animate-slide-up" : "opacity-0"
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CountUpNumber target={stat.value} suffix={stat.suffix} isVisible={isVisible} />
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
