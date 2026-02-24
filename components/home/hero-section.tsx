"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play, BookOpen, Star, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-bg">
      {/* Decorative elements */}
      <div className="absolute right-[15%] top-10 h-20 w-20 animate-float rounded-2xl bg-primary/20" />
      <div className="absolute left-[10%] top-[60%] h-14 w-14 animate-float-slow rounded-full bg-accent/20" />
      <div className="absolute right-[5%] top-[40%] h-8 w-8 animate-float-delay rounded-lg bg-primary/30" />
      <div className="absolute left-[5%] top-20 h-6 w-6 animate-pulse-glow rounded-full bg-accent/40" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 animate-slide-in-left text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Star className="h-4 w-4 fill-primary" />
              Leading Education in Mogadishu
            </div>
            
            <h1 className="font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">Smart Learning,{" "}</span>
              <span className="text-balance">Brighter{" "}</span>
              <span className="text-primary">Future</span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
              Hamar Jajab School provides world-class education from primary through 
              high school. We nurture curious minds and build confident leaders 
              for Somalia and beyond.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold shadow-xl shadow-primary/25 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Start Enrollment
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <button className="group flex items-center gap-3 rounded-full px-6 py-3 text-base font-medium text-foreground transition-colors hover:text-primary">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-card shadow-lg transition-transform group-hover:scale-110">
                  <Play className="h-5 w-5 fill-primary text-primary" />
                </div>
                Watch Our Story
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent" />
                Certified Teachers
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent" />
                Modern Facilities
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent" />
                Safe Environment
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex-1 animate-slide-in-right">
            <div className="relative">
              {/* Background shape */}
              <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 lg:-inset-6" />
              
              {/* Main image */}
              <div className="relative overflow-hidden rounded-[1.5rem] shadow-2xl">
                <Image
                  src="/images/hero-student.jpg"
                  alt="Student at Hamar Jajab School"
                  width={600}
                  height={700}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              {/* Floating card - Students count */}
              <div className="absolute -left-6 bottom-12 animate-float rounded-2xl bg-card p-4 shadow-xl lg:-left-12">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">2,500+</p>
                    <p className="text-xs text-muted-foreground">Students Enrolled</p>
                  </div>
                </div>
              </div>

              {/* Floating card - Rating */}
              <div className="absolute -right-4 top-8 animate-float-slow rounded-2xl bg-card p-4 shadow-xl lg:-right-10">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-foreground">4.9</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Top Rated School</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
