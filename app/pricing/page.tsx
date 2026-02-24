import Link from "next/link"
import { CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tuition & Pricing | Hamar Jajab School",
  description:
    "View tuition fees and pricing for primary, secondary, and high school programs at Hamar Jajab School in Mogadishu, Somalia.",
}

const plans = [
  {
    name: "Primary School",
    grades: "Grades 1 - 6",
    price: "$120",
    period: "per month",
    description: "A strong academic foundation in a nurturing environment for young learners.",
    features: [
      "Full academic curriculum",
      "English & Somali instruction",
      "Science & nature studies",
      "Arts, music & PE classes",
      "After-school care option",
      "School supplies included",
      "Parent-teacher meetings",
      "Annual report cards",
    ],
    popular: false,
  },
  {
    name: "Secondary School",
    grades: "Grades 7 - 9",
    price: "$180",
    period: "per month",
    description: "Rigorous academics with subject-specialist teachers and laboratory access.",
    features: [
      "Advanced academic curriculum",
      "Subject-specialist teachers",
      "Science laboratory access",
      "Computer & ICT classes",
      "Extracurricular activities",
      "Career guidance counseling",
      "Inter-school competitions",
      "Semester assessments",
    ],
    popular: true,
  },
  {
    name: "High School",
    grades: "Grades 10 - 12",
    price: "$250",
    period: "per month",
    description: "College-preparatory education with advanced coursework and university guidance.",
    features: [
      "College-prep curriculum",
      "Advanced coursework options",
      "University placement support",
      "SAT/exam preparation",
      "Leadership programs",
      "Internship opportunities",
      "Personal academic advisor",
      "Graduation ceremony",
    ],
    popular: false,
  },
]

const additionalFees = [
  { item: "Registration Fee (one-time)", price: "$50" },
  { item: "Uniform Set", price: "$35" },
  { item: "Textbook Package", price: "$25 / year" },
  { item: "Transportation (optional)", price: "$40 / month" },
  { item: "School Meals (optional)", price: "$30 / month" },
  { item: "After-School Activities", price: "$20 / month" },
]

export default function PricingPage() {
  return (
    <>
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-semibold tracking-widest text-accent uppercase">
            Tuition & Fees
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl text-balance">
            Affordable Quality Education
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            We believe every child deserves access to quality education. Our transparent pricing
            makes it easy for families to plan for their children&apos;s future.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl border bg-card p-8 transition-all hover:shadow-lg ${
                  plan.popular
                    ? "border-primary shadow-md ring-2 ring-primary/20"
                    : "border-border"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-accent-foreground">
                    Most Popular
                  </span>
                )}
                <div className="text-center">
                  <h3 className="font-serif text-2xl font-bold text-foreground">{plan.name}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{plan.grades}</p>
                  <div className="mt-6">
                    <span className="font-serif text-5xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground"> /{plan.period.split(" ")[1]}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-8 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`mt-8 w-full ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                >
                  <Link href="/contact">
                    Enroll Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              Additional Information
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground text-balance">
              Other Fees & Services
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card">
            {additionalFees.map((fee, i) => (
              <div
                key={fee.item}
                className={`flex items-center justify-between px-6 py-4 ${
                  i < additionalFees.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="text-sm text-foreground">{fee.item}</span>
                <span className="text-sm font-semibold text-foreground">{fee.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-accent/30 bg-accent/10 p-6">
            <h3 className="font-semibold text-foreground">Scholarship Opportunities</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Hamar Jajab School offers merit-based and need-based scholarships for qualifying
              students. Financial aid covers up to 75% of tuition fees. Contact our admissions
              office for eligibility details and application procedures.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground text-balance">
            Have Questions About Pricing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Our admissions team is happy to discuss payment plans and financial aid options.
          </p>
          <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90" asChild>
            <Link href="/contact">
              Contact Admissions
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
