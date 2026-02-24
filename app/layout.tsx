import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: 'Hamar Jajab School | Primary, Secondary & High School in Mogadishu',
  description: 'Hamar Jajab School is a leading educational institution in Mogadishu, Somalia offering primary, secondary and high school programs. Building bright futures through quality education.',
  keywords: ['Hamar Jajab School', 'school in Mogadishu', 'Somalia education', 'primary school', 'secondary school', 'high school'],
}

export const viewport: Viewport = {
  themeColor: '#E8572A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
