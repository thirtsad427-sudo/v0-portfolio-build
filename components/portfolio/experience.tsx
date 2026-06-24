import Image from "next/image"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

interface Job {
  role: string
  company: string
  period: string
  description: string
  tags?: string[]
  logo: string
  logoBg?: string
}

const jobs: Job[] = [
  {
    role: "Event Scape",
    company: "Google For Developers On Campus",
    period: "Sept 2024 - Oct 2025",
    description:
      "Organized and managed large-scale technical events and workshops at GDG on Campus. Coordinated cross-functional teams, secured logistics, and facilitated speaker sessions to deliver impactful, hands-on learning experiences for over 500 engineering students in the local developer community, focusing on AI and full-stack development.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg",
  },
  {
    role: "Author",
    company: "Guru Shishya Publication",
    period: "Sept 2024 - Nov 2025",
    description:
      "Authored and published four comprehensive technical textbooks covering IoT, Computer Architecture, C Programming, and Object-Oriented Programming using Java. Handled end-to-end manuscript creation, technical diagram design, and structural formatting to break down complex computer science concepts into accessible, student-friendly curriculum materials used in university courses.",
    tags: ["Computer Architecture", "Java", "IOT", "C Programming"],
    logo: "/images/author-logo.jpeg",
  },
  {
    role: "Cyber Security intern",
    company: "Edunet Foundation (VI)",
    period: "Mar 2026 – Apr 2026",
    description:
      "Gained practical, hands-on exposure to advanced Cyber Security concepts and offensive security techniques. Conducted ethical hacking exercises, network vulnerability scanning, and forensic packet analysis using industry-standard tools like Kali Linux, Wireshark, and Nmap. Documented phishing simulation attacks and compiled comprehensive vulnerability assessment reports for internal review.",
    tags: ["Kali Linux", "Wireshark", "Nmap", "Network Security"],
    logo: "/images/vi.png",
  },
]

export function Experience() {
  return (
    <section className="bg-white py-16 md:py-24">
      <SectionHeading eyebrow="Where I've worked" title="Work Experience" />

      <div className="mx-auto mt-16 max-w-4xl px-6">
        <div className="relative border-l border-black/10 pl-0">
          {jobs.map((job, i) => (
            <Reveal key={job.role} delay={i * 80} className="relative mb-10 pl-12 last:mb-0">
              <span className="absolute -left-[21px] top-0 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white shadow-sm">
                <Image src={job.logo} alt={job.company} width={24} height={24} className="object-contain" />
              </span>

              <div className="rounded-2xl border border-black/5 bg-neutral-50/80 p-6 transition-shadow hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-lg font-semibold text-black">{job.role}</h3>
                    <span className="text-sm font-medium text-blue-600">· {job.company}</span>
                  </div>
                  <span className="text-xs text-black/50">{job.period}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-black/60">{job.description}</p>

                {job.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-black/5 px-3 py-1 text-xs text-black/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
