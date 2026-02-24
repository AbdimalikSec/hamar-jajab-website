"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Location",
    details: ["28HH+WM4, Mogadishu, Somalia"],
  },
  {
    icon: Phone,
    title: "Phone Number",
    details: ["+252 616 662 540"],
    href: "tel:+252616662540",
  },
  {
    icon: Mail,
    title: "Email Address",
    details: ["info@hamarjajab.edu.so", "admissions@hamarjajab.edu.so"],
    href: "mailto:info@hamarjajab.edu.so",
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Saturday - Thursday: 7:00 AM - 3:00 PM", "Friday: Closed"],
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-semibold tracking-widest text-accent uppercase">
            Contact Us
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl text-balance">
            Get In Touch With Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            Have questions about admissions, programs, or anything else? We&apos;d love to hear from
            you. Reach out and our team will respond promptly.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-bold text-foreground">Contact Information</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Visit our campus or reach out through any of the channels below. We&apos;re here to help.
              </p>

              <div className="mt-8 flex flex-col gap-6">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{info.title}</h3>
                      {info.details.map((detail) =>
                        info.href ? (
                          <a
                            key={detail}
                            href={info.href}
                            className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                          >
                            {detail}
                          </a>
                        ) : (
                          <p key={detail} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 overflow-hidden rounded-xl border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.07!2d45.3!3d2.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMsKwMDMnMDAuMCJOIDQ1wrAxOCcwMC4wIkU!5e0!3m2!1sen!2s!4v1"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hamar Jajab School Location"
                  className="grayscale"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-xl border border-border bg-card p-8">
                {submitted ? (
                  <div className="flex flex-col items-center py-12 text-center">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                      <CheckCircle className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      Message Sent Successfully
                    </h3>
                    <p className="mt-4 max-w-md text-muted-foreground">
                      Thank you for reaching out to Hamar Jajab School. Our admissions team will review
                      your message and respond within 24-48 hours.
                    </p>
                    <Button className="mt-8" onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      Send Us a Message
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Fill out the form below and we&apos;ll get back to you as soon as possible.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
                      <div className="grid gap-6 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            placeholder="Enter your first name"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            placeholder="Enter your last name"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+252 XXX XXX XXX"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admissions">Admissions Inquiry</SelectItem>
                            <SelectItem value="programs">Programs Information</SelectItem>
                            <SelectItem value="fees">Fees & Financial Aid</SelectItem>
                            <SelectItem value="visit">Campus Visit Request</SelectItem>
                            <SelectItem value="general">General Question</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="childGrade">Intended Grade Level</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select grade level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="primary-lower">Primary (Grades 1-3)</SelectItem>
                            <SelectItem value="primary-upper">Primary (Grades 4-6)</SelectItem>
                            <SelectItem value="secondary">Secondary (Grades 7-9)</SelectItem>
                            <SelectItem value="highschool">High School (Grades 10-12)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your inquiry..."
                          rows={5}
                          required
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <h3 className="font-serif text-lg font-bold text-foreground">Admissions Office</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                For enrollment and registration inquiries
              </p>
              <a
                href="tel:+252616662540"
                className="mt-2 inline-block text-sm font-medium text-primary hover:text-accent"
              >
                +252 616 662 540
              </a>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-foreground">Academic Office</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                For curriculum and academic inquiries
              </p>
              <a
                href="mailto:academics@hamarjajab.edu.so"
                className="mt-2 inline-block text-sm font-medium text-primary hover:text-accent"
              >
                academics@hamarjajab.edu.so
              </a>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-foreground">General Inquiries</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                For all other questions and information
              </p>
              <a
                href="mailto:info@hamarjajab.edu.so"
                className="mt-2 inline-block text-sm font-medium text-primary hover:text-accent"
              >
                info@hamarjajab.edu.so
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
