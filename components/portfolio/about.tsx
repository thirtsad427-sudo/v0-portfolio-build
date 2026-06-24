import Image from "next/image"
import { ArrowDownRight, ArrowRight } from "lucide-react"
import { Reveal } from "./reveal"

const bio =
  "I'm a B.Tech Computer Science student passionate about building intelligent and immersive digital experiences. With a strong foundation in Data Analytics, ML, React, JavaScript, and IT Automation, I focus on creating scalable, performance-driven applications that solve real-world problems. Beyond development, I am a published author of four technical textbooks covering IoT, Computer Architecture, C Programming, and Object-Oriented Programming through Guru-Shishya Publication. This writing practice has deepened my ability to break down complex systems into structured, teachable concepts. I have also gained hands-on cybersecurity experience through an internship at Edunet Foundation, working with tools like Wireshark, Nmap, and Kali Linux to conduct vulnerability assessments. Additionally, I actively contribute to the developer community as an Event Scape lead at Google Developer Groups On Campus. I'm constantly learning and evolving currently diving deeper into AI Automation and exploring new ways to push the boundaries of technology."

export function About() {
  return (
    <section id="about" className="relative bg-white">
      {/* Photo + intro heading */}
      <div className="relative h-[90vh] w-full overflow-hidden bg-neutral-300">
        <Image
          src="/images/kusha.png"
          alt="Kush Agrawal portrait"
          fill
          sizes="100vw"
          className="object-contain object-bottom"
        />
        <div className="absolute right-6 top-1/2 z-10 max-w-xs -translate-y-1/2 md:right-16">
          <ArrowDownRight className="mb-6 h-6 w-6 text-black/40" />
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-black/50">B.Tech CS Student</p>
          <h2 className="text-3xl font-semibold leading-tight text-black md:text-4xl">
            Crafting Data-Driven Digital Experiences
          </h2>
        </div>

        {/* Floating résumé pill */}
        <a
          id="resume"
          href="#contact"
          className="absolute bottom-6 right-6 z-10 flex items-center gap-2 rounded-full border border-black/15 bg-white/80 px-5 py-2.5 text-sm font-medium uppercase tracking-wide text-black backdrop-blur transition-colors hover:bg-black hover:text-white"
        >
          Résumé
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      {/* Bio paragraph */}
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <Reveal>
          <p className="text-justify text-xl leading-relaxed text-black/80 md:text-2xl md:leading-relaxed">
            {bio}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
