import { Reveal } from "./reveal"

const socials = [
  { label: "GitHub", href: "https://github.com/Kushagrawal1903" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
]

export function Contact() {
  return (
    <section id="contact" className="bg-white pt-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-serif leading-[0.9] tracking-tight">
            <span className="block text-5xl font-light text-black/40 md:text-7xl">Let's work</span>
            <span className="block text-7xl font-extrabold text-black md:text-9xl">together</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-black/10 pt-12 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Email</p>
            <a
              href="mailto:kushagrawal1905@gmail.com"
              className="mt-3 block text-lg text-black transition-colors hover:text-blue-600"
            >
              kushagrawal1905@gmail.com
            </a>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Phone</p>
            <a
              href="tel:+918668360688"
              className="mt-3 block text-lg text-black transition-colors hover:text-blue-600"
            >
              +91 8668360688
            </a>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Socials</p>
            <ul className="mt-3 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center text-black transition-colors hover:text-blue-600"
                  >
                    {s.label}
                    <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
