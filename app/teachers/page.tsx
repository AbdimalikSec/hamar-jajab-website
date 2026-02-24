import Image from "next/image"
import { Mail, BookOpen } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Teachers | Hamar Jajab School",
  description:
    "Meet the dedicated and qualified teachers at Hamar Jajab School. Our faculty brings years of experience and passion for education.",
}

const teachers = [
  {
    name: "Mr. Abdullahi Mohamed",
    role: "Head of Science Department",
    subject: "Physics & Chemistry",
    image: "/images/teacher-1.jpg",
    bio: "With over 12 years of teaching experience, Mr. Abdullahi leads our science department with passion and innovation. He holds a Master's degree in Physics from Mogadishu University.",
  },
  {
    name: "Mrs. Halima Abdi",
    role: "Head of Languages Department",
    subject: "English & Literature",
    image: "/images/teacher-2.jpg",
    bio: "Mrs. Halima brings a love of literature and language to every classroom. She holds a degree in English Education and has been with Hamar Jajab School for 8 years.",
  },
  {
    name: "Mr. Hassan Omar",
    role: "Head of Mathematics Department",
    subject: "Mathematics & Statistics",
    image: "/images/teacher-3.jpg",
    bio: "Mr. Hassan makes mathematics accessible and exciting for all students. A graduate of the University of Nairobi, he brings 10 years of teaching excellence.",
  },
  {
    name: "Mrs. Asha Ibrahim",
    role: "Head of Arts & Culture",
    subject: "Arts, Music & Culture",
    image: "/images/teacher-4.jpg",
    bio: "Mrs. Asha is passionate about fostering creativity in students. She holds a degree in Fine Arts and leads our vibrant arts and cultural programs.",
  },
  {
    name: "Mr. Yusuf Ahmed",
    role: "Senior Teacher",
    subject: "History & Social Studies",
    image: "/images/teacher-1.jpg",
    bio: "Mr. Yusuf brings history alive for his students through engaging storytelling and critical analysis. He has been an educator for over 15 years.",
  },
  {
    name: "Mrs. Sahra Nur",
    role: "Senior Teacher",
    subject: "Biology & Environmental Science",
    image: "/images/teacher-2.jpg",
    bio: "Mrs. Sahra's dedication to environmental education inspires students to become stewards of the natural world. She holds a Master's in Biology.",
  },
  {
    name: "Mr. Ali Farah",
    role: "IT & Technology Teacher",
    subject: "Computer Science & ICT",
    image: "/images/teacher-3.jpg",
    bio: "Mr. Ali is passionate about preparing students for the digital age. He leads our computer science program and manages the school's technology initiatives.",
  },
  {
    name: "Mrs. Muna Hassan",
    role: "Primary School Lead",
    subject: "Primary Education",
    image: "/images/teacher-4.jpg",
    bio: "Mrs. Muna leads our primary division with warmth and expertise. She specializes in early childhood education and has a gift for connecting with young learners.",
  },
]

export default function TeachersPage() {
  return (
    <>
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-semibold tracking-widest text-accent uppercase">
            Our Faculty
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-primary-foreground md:text-5xl text-balance">
            Meet Our Dedicated Teachers
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            Our team of 85+ qualified educators are the heart of Hamar Jajab School. They bring
            expertise, passion, and dedication to every lesson.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teachers.map((teacher) => (
              <div
                key={teacher.name}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={teacher.image}
                    alt={`Portrait of ${teacher.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/20" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-foreground">{teacher.name}</h3>
                  <p className="text-sm font-medium text-accent">{teacher.role}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5" />
                    {teacher.subject}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {teacher.bio}
                  </p>
                  <a
                    href="mailto:info@hamarjajab.edu.so"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
                  >
                    <Mail className="h-4 w-4" />
                    Contact
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Join Our Teaching Team
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground text-pretty">
            Are you a passionate educator looking to make a difference? Hamar Jajab School is always
            seeking talented individuals to join our faculty. Send your resume and cover letter to{" "}
            <a
              href="mailto:careers@hamarjajab.edu.so"
              className="font-medium text-primary underline"
            >
              careers@hamarjajab.edu.so
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
