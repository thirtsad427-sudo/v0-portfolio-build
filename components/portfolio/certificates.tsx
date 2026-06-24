import Image from "next/image"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const stack = [
  "/images/1_IT.jpg",
  "/images/2_DA.jpg",
  "/images/3_PY.png",
  "/images/4_DSA.jpg",
  "/images/vi.jpg",
]

const stats = [
  { value: "5+", label: "Certificates" },
  { value: "2", label: "Google Certs" },
  { value: "20+", label: "Skills Gained" },
]

export function Certificates() {
  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <SectionHeading eyebrow="What I've earned" title="Certificates & Achievements" />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        {/* Left: description + spotlight + stats */}
        <Reveal>
          <p className="max-w-md text-sm leading-relaxed text-black/55">
            Continuously upskilling through industry-recognized programs. Each certificate represents dedicated
            learning in areas ranging from data analytics and cloud computing to cybersecurity.
          </p>

          <div className="mt-8 border-l-2 border-amber-400 pl-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-amber-500">
              Spotlight Credential
            </p>
            <h3 className="mt-2 font-serif text-2xl text-black">IT Automation with Python</h3>
            <p className="mt-1 text-sm text-black/50">
              Issued by <span className="font-medium text-black/70">Google</span> · 2025
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Python", "Git", "Automation", "Debugging"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 flex gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-bold text-black">{stat.value}</p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-widest text-black/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Right: 3D certificate stack */}
        <Reveal delay={120}>
          <div className="relative mx-auto h-80 w-full max-w-md [perspective:1500px]">
            {stack.map((src, i) => (
              <div
                key={src}
                className="absolute left-1/2 top-1/2 h-56 w-80 overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_25px_50px_-20px_rgba(0,0,0,0.45)] transition-transform duration-500"
                style={{
                  transform: `translate(-50%, -50%) translateX(${i * 26}px) translateY(${i * -16}px) rotate(${
                    (i - 2) * 3
                  }deg)`,
                  zIndex: stack.length - i,
                }}
              >
                <Image src={src} alt={`Certificate ${i + 1}`} fill sizes="320px" className="object-cover" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
