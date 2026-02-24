import Image from "next/image"
import Link from "next/link"
import { Calendar, User, ArrowRight, Clock } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "News & Blog | Hamar Jajab School",
  description:
    "Stay up to date with the latest news, events, and stories from Hamar Jajab School in Mogadishu, Somalia.",
}

const featuredPost = {
  title: "Class of 2025 Graduation: Celebrating Excellence and New Beginnings",
  excerpt:
    "Over 150 students graduated from Hamar Jajab School this year, with many receiving offers from top universities across East Africa. The ceremony was a proud moment for students, parents, and faculty.",
  image: "/images/blog-1.jpg",
  date: "February 15, 2026",
  author: "Administration",
  readTime: "5 min read",
  slug: "#",
}

const posts = [
  {
    title: "New STEM Laboratory Opens for Secondary and High School Students",
    excerpt:
      "Our state-of-the-art STEM lab is now fully operational, equipped with modern tools for physics, chemistry, and computer science experiments.",
    image: "/images/blog-2.jpg",
    date: "February 8, 2026",
    author: "Science Department",
    readTime: "4 min read",
    category: "Academics",
    slug: "#",
  },
  {
    title: "Annual Sports Day 2026: Highlights and Winners",
    excerpt:
      "Students showcased their athletic talents during our Annual Sports Day. From track events to team sports, the day was filled with excitement and sportsmanship.",
    image: "/images/blog-3.jpg",
    date: "January 28, 2026",
    author: "Sports Department",
    readTime: "3 min read",
    category: "Events",
    slug: "#",
  },
  {
    title: "Parent-Teacher Conference: Building Partnerships for Success",
    excerpt:
      "Our quarterly parent-teacher conference brought together families and educators to discuss student progress and strategies for continued growth.",
    image: "/images/students-classroom.jpg",
    date: "January 15, 2026",
    author: "Administration",
    readTime: "3 min read",
    category: "Community",
    slug: "#",
  },
  {
    title: "Hamar Jajab Students Win Regional Math Olympiad",
    excerpt:
      "Three of our high school students took top honors at the East African Mathematics Olympiad, competing against 200 students from across the region.",
    image: "/images/programs-science.jpg",
    date: "December 20, 2025",
    author: "Mathematics Department",
    readTime: "4 min read",
    category: "Achievements",
    slug: "#",
  },
  {
    title: "Introducing Our New Digital Library System",
    excerpt:
      "Students and teachers now have access to thousands of digital books, journals, and academic resources through our new e-library platform.",
    image: "/images/about-school.jpg",
    date: "December 10, 2025",
    author: "IT Department",
    readTime: "3 min read",
    category: "Technology",
    slug: "#",
  },
  {
    title: "Community Service Week: Students Give Back to Mogadishu",
    excerpt:
      "During our annual Community Service Week, students volunteered at local organizations, cleaned public spaces, and organized a charity drive.",
    image: "/images/hero-school.jpg",
    date: "November 25, 2025",
    author: "Student Council",
    readTime: "4 min read",
    category: "Community",
    slug: "#",
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-semibold tracking-widest text-accent uppercase">
            News & Blog
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl text-balance">
            Latest from Hamar Jajab
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            Stay updated with school news, student achievements, upcoming events, and stories from
            our vibrant community.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            href={featuredPost.slug}
            className="group grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <span className="mb-4 inline-block w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                Featured
              </span>
              <h2 className="font-serif text-2xl font-bold text-foreground transition-colors group-hover:text-primary lg:text-3xl text-balance">
                {featuredPost.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {featuredPost.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {featuredPost.readTime}
                </span>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                Read full story
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="mt-16">
            <h2 className="mb-10 font-serif text-2xl font-bold text-foreground">Recent Posts</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.title}
                  href={post.slug}
                  className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary text-balance line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
