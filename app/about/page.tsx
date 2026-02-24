"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  Target,
  Eye,
  Heart,
  Users,
  BookOpen,
  Trophy,
  GraduationCap,
  ArrowRight,
  Globe,
  Award,
  MapPin,
  CheckCircle,
} from "lucide-react"

const values = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description: "We maintain the highest academic standards, ensuring every student reaches their full potential.",
  },
  {
    icon: Heart,
    title: "Character Building",
    description: "We instill strong moral values, respect, and responsibility to shape well-rounded individuals.",
  },
  {
    icon: Globe,
    title: "Cultural Awareness",
    description: "We celebrate Somali heritage while embracing global perspectives for an interconnected world.",
  },
  {
    icon: Award,
    title: "Innovation",
    description: "We integrate modern teaching methods and technology to equip students with 21st-century skills.",
  },
]

const milestones = [
  { year: "2009", event: "Hamar Jajab School founded with 50 primary students" },
  { year: "2012", event: "Expanded to include secondary school programs" },
  { year: "2015", event: "Launched high school division with science labs" },
  { year: "2018", event: "Reached 1,000 student enrollment milestone" },
  { year: "2021", event: "Opened new modern campus facilities" },
  { year: "2024", event: "Surpassed 2,500 students with 120+ teachers" },
]

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-hero-bg py-20 lg:py-28">
      <div className="absolute right-[10%] top-10 h-16 w-16 animate-float rounded-2xl bg-primary/15" />
      <div className="absolute left-[8%] top-[50%] h-10 w-10 animate-float-slow rounded-full bg-accent/20" />
      <div className="mx-auto max-w-7xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          About Us
        </span>
        <h1 className="mt-6 font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
          Our Story &{" "}
          <span className="text-primary">Mission</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Since 2009, Hamar Jajab School has been dedicated to providing exceptional education
          in Mogadishu, nurturing the next generation of Somali leaders.
        </p>
      </div>
    </section>
  )
}

function MissionVision() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className={`grid gap-8 md:grid-cols-2 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <div className="rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:shadow-xl lg:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
              <Target className="h-7 w-7 text-primary-foreground" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              To provide high-quality, accessible education that empowers students with
              knowledge, skills, and values needed to succeed. We create an inclusive learning
              environment where every student can discover their potential and become a positive
              force in their community.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {["Rigorous, internationally benchmarked curricula", "Foster critical thinking and creativity", "Promote ethical leadership"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:shadow-xl lg:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
              <Eye className="h-7 w-7 text-accent-foreground" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              To be the leading educational institution in Somalia, recognized for academic
              excellence, innovative teaching, and producing graduates who are confident,
              compassionate leaders ready to shape a better future for their communities.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {["Become a model school in East Africa", "Achieve 100% university placement", "Expand access across Somalia"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutDetails() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className={`flex flex-col items-center gap-12 lg:flex-row lg:gap-16 ${isVisible ? "" : "opacity-0"}`}>
          <div className={`flex-1 ${isVisible ? "animate-slide-in-left" : ""}`}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image src="/images/school-building.jpg" alt="Hamar Jajab School building" width={600} height={450} className="h-auto w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-primary p-6 text-center text-primary-foreground shadow-xl lg:-right-8">
                <p className="text-4xl font-bold">15+</p>
                <p className="text-xs font-medium">Years Serving<br />Mogadishu</p>
              </div>
            </div>
          </div>
          <div className={`flex-1 ${isVisible ? "animate-slide-in-right" : ""}`}>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              A Legacy of Excellence in Education
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Founded in 2009, Hamar Jajab School began with a powerful vision: to provide quality education to the children of Mogadishu. What started with just 50 students has grown into one of the city&apos;s most respected institutions.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Today, with over 2,500 students and 120+ dedicated teachers, we offer comprehensive programs spanning primary, secondary, and high school levels. Our modern facilities and commitment to every student&apos;s success make us a trusted choice for families across Mogadishu.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              28HH+WM4, Mogadishu, Somalia
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ValuesSection() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">Our Values</span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">What We Stand For</h2>
        </div>
        <div className={`grid gap-8 sm:grid-cols-2 lg:grid-cols-4 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          {values.map((value, index) => (
            <div key={value.title} className="group rounded-2xl border border-border bg-background p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                <value.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineSection() {
  const { ref, isVisible } = useScrollAnimation()
  return (
    <section ref={ref} className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">Our Journey</span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">Milestones Through the Years</h2>
        </div>
        <div className={`relative ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="absolute left-8 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />
          <div className="flex flex-col gap-8">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className={`relative flex items-start gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="ml-16 rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-lg md:ml-0">
                    <span className="text-sm font-bold text-primary">{milestone.year}</span>
                    <p className="mt-1 text-sm text-muted-foreground">{milestone.event}</p>
                  </div>
                </div>
                <div className="absolute left-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-card md:static md:shrink-0">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="hidden flex-1 md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SchoolStats() {
  const { ref, isVisible } = useScrollAnimation()
  const stats = [
    { icon: Users, value: "2,500+", label: "Students" },
    { icon: GraduationCap, value: "120+", label: "Teachers" },
    { icon: Trophy, value: "98%", label: "Graduation Rate" },
    { icon: BookOpen, value: "3", label: "School Levels" },
  ]
  return (
    <section ref={ref} className="bg-primary py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className={`grid grid-cols-2 gap-8 lg:grid-cols-4 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-foreground/15">
                <stat.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <p className="text-3xl font-bold text-primary-foreground">{stat.value}</p>
              <p className="mt-1 text-sm text-primary-foreground/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <MissionVision />
      <AboutDetails />
      <ValuesSection />
      <TimelineSection />
      <SchoolStats />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Want to Be Part of Our Story?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Join the Hamar Jajab family and give your child access to world-class education in Mogadishu.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/25">
              <Link href="/contact" className="flex items-center gap-2">Contact Us <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 font-semibold">
              <Link href="/programs">View Programs</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
