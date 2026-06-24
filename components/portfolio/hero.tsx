import Image from "next/image"
import { PenLine } from "lucide-react"

export function Hero() {
  const marquee = Array.from({ length: 6 })

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Profile photo behind the giant name, blended into the black background */}
      <div className="absolute inset-0 flex items-end justify-center">
        <div className="relative h-[92%] w-full max-w-2xl">
          <Image
            src="/images/kusha.png"
            alt="Kush Agrawal"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-contain object-bottom opacity-80 brightness-[0.55] contrast-110"
          />
        </div>
      </div>

      {/* Blend the photo's grey backdrop into pure black on all edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black" />

      {/* Giant name in front */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <h1 className="select-none text-center text-[27vw] font-black leading-none tracking-tighter text-white md:text-[24vw]">
          KUSH
        </h1>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-24 left-0 right-0 z-10 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {marquee.map((_, i) => (
            <span
              key={i}
              className="px-6 text-5xl font-extrabold uppercase tracking-tight md:text-7xl"
              style={{
                WebkitTextStroke: "1px rgba(255,255,255,0.22)",
                color: "transparent",
              }}
            >
              Kush Agrawal&nbsp;&nbsp;-
            </span>
          ))}
        </div>
      </div>

      {/* Floating engineering notes pill */}
      <a
        href="#blog"
        className="absolute bottom-6 right-6 z-20 flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md transition-colors hover:bg-white/20"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/90">
          <PenLine className="h-4 w-4 text-white" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[0.6rem] uppercase tracking-widest text-white/50">Engineering Notes</span>
          <span className="text-sm font-medium text-white">Read Articles →</span>
        </span>
      </a>
    </section>
  )
}
