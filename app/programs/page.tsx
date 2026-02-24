import Image from "next/image"
import Link from "next/link"
import {
  BookOpen,
  Beaker,
  Calculator,
  Globe,
  Palette,
  Monitor,
  Users,
  Trophy,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Education Programs | Hamar Jajab School",
  description:
    "Explore our comprehensive education programs: Primary, Secondary, and High School at Hamar Jajab School in Mogadishu, Somalia.",
}

const levels = [
  {
    title: "Primary School",
    grades: "Grades 1 - 6",
    ages: "Ages 6 - 12",
    description:
      "Our primary program builds a strong academic foundation through a balanced curriculum that develops literacy, numeracy, critical thinking, and social skills in a nurturing environment.",
    subjects: [
      "English Language & Literature",
      "Mathematics & Mental Math",
      "Science & Nature Studies",
      "Somali Language & Culture",
      "Islamic Studies",
      "Art, Music & Physical Education",
    ],
    highlights: [
      "Small class sizes for personalized attention",
      "Experienced primary school specialists",
      "After-school enrichment activities",
      "Regular parent-teacher conferences",
    ],
    color: "bg-accent",
  },
  {
    title: "Secondary School",
    grades: "Grades 7 - 9",
    ages: "Ages 13 - 15",
    description:
      "Our secondary program challenges students with rigorous academics while encouraging exploration of diverse subjects, developing analytical skills, and building self-confidence.",
    subjects: [
      "Advanced English & Composition",
      "Algebra & Geometry",
      "Physics, Chemistry & Biology",
      "History & Geography",
      "Computer Science & ICT",
      "Arabic & Foreign Languages",
    ],
    highlights: [
      "Subject-specialist teachers for each discipline",
      "Science laboratory practicals",
      "Inter-school academic competitions",
      "Career guidance counseling",
    ],
    color: "bg-primary",
  },
  {
    title: "High School",
    grades: "Grades 10 - 12",
    ages: "Ages 16 - 18",
    description:
      "Our high school program prepares students for university and professional life with advanced coursework, leadership development, and comprehensive college preparation.",
    subjects: [
      "Advanced Mathematics & Statistics",
      "Physics, Chemistry & Biology (Advanced)",
      "English Literature & Creative Writing",
      "Economics & Business Studies",
      "Computer Science & Programming",
      "University Preparation & SAT Prep",
    ],
    highlights: [
      "University placement support program",
      "Advanced coursework and electives",
      "Leadership and community service programs",
      "Internship and mentorship opportunities",
    ],
    color: "bg-foreground",
  },
]

const extracurriculars = [
  { icon: Beaker, title: "Science Club", desc: "Hands-on experiments and science fairs" },
  { icon: Calculator, title: "Math Olympiad", desc: "Competitive mathematics training" },
  { icon: Globe, title: "Model UN", desc: "Debate, diplomacy, and global awareness" },
  { icon: Palette, title: "Art Studio", desc: "Visual arts, painting, and design" },
  { icon: Monitor, title: "Coding Club", desc: "Programming and technology projects" },
  { icon: Trophy, title: "Sports Teams", desc: "Football, basketball, and athletics" },
  { icon: BookOpen, title: "Literary Society", desc: "Creative writing and poetry" },
  { icon: Users, title: "Community Service", desc: "Volunteer and outreach programs" },
]

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-semibold tracking-widest text-accent uppercase">
            Education Programs
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl text-balance">
            Comprehensive Education for Every Stage
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            From primary through high school, our carefully designed programs prepare students for
            academic success and lifelong learning.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-20">
            {levels.map((level, i) => (
              <div
                key={level.title}
                className={`grid items-start gap-12 lg:grid-cols-2 lg:gap-20 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${level.color}`} />
                    <span className="text-sm font-semibold text-muted-foreground">
                      {level.grades} &middot; {level.ages}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-foreground">{level.title}</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{level.description}</p>

                  <div className="mt-8">
                    <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
                      Key Highlights
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {level.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                          <span className="text-sm text-muted-foreground">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-8">
                  <h3 className="mb-6 font-serif text-xl font-bold text-foreground">
                    Curriculum Subjects
                  </h3>
                  <ul className="flex flex-col gap-4">
                    {level.subjects.map((s) => (
                      <li
                        key={s}
                        className="flex items-center gap-3 border-b border-border pb-4 last:border-0 last:pb-0"
                      >
                        <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm text-foreground">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              Beyond the Classroom
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
              Extracurricular Activities
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-pretty">
              We believe education extends beyond textbooks. Our wide range of activities help
              students discover their passions and develop new skills.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {extracurriculars.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-6 text-center transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
            Ready to Enroll Your Child?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            Admissions are open for all levels. Contact us today to learn more about our programs
            and start the enrollment process.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link href="/contact">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
