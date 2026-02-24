import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Hamar Jajab School",
  description:
    "Get in touch with Hamar Jajab School. Contact us for admissions, programs, pricing, and more. Located in Mogadishu, Somalia.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
