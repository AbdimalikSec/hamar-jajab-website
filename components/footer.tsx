import Link from "next/link"
import { GraduationCap, MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react"

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/teachers", label: "Our Teachers" },
  { href: "/pricing", label: "Fees & Pricing" },
  { href: "/blog", label: "News & Blog" },
  { href: "/contact", label: "Contact Us" },
]

const programs = [
  { href: "/programs", label: "Primary School" },
  { href: "/programs", label: "Secondary School" },
  { href: "/programs", label: "High School" },
  { href: "/programs", label: "After-School Activities" },
  { href: "/programs", label: "Summer Programs" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foreground text-background">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-accent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold text-background">
                  Hamar Jajab
                </span>
                <span className="block text-[10px] tracking-[0.2em] text-background/60 uppercase">
                  School
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-background/70">
              Nurturing minds, building futures. Hamar Jajab School has been providing quality
              education to students in Mogadishu, creating leaders for tomorrow.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-widest text-primary uppercase">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-1 text-sm text-background/70 transition-colors hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-widest text-primary uppercase">
              Programs
            </h3>
            <ul className="flex flex-col gap-3">
              {programs.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-1 text-sm text-background/70 transition-colors hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold tracking-widest text-primary uppercase">
              Contact Info
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-background/70">
                  28HH+WM4, Mogadishu, Somalia
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <a
                  href="tel:+252616662540"
                  className="text-sm text-background/70 transition-colors hover:text-primary"
                >
                  +252 616 662 540
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <a
                  href="mailto:info@hamarjajab.edu.so"
                  className="text-sm text-background/70 transition-colors hover:text-primary"
                >
                  info@hamarjajab.edu.so
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-background/70">
                  Sat - Thu: 7:00 AM - 3:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Hamar Jajab School. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/about"
              className="text-sm text-background/50 transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/about"
              className="text-sm text-background/50 transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
