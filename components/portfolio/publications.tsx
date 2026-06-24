"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Quote } from "lucide-react"

interface Publication {
  title: string
  subtitle: string
  cover: string
}

const publications: Publication[] = [
  {
    title: "Fundamentals of Internet of Things",
    subtitle: "Understanding the building blocks of the connected world.",
    cover: "/images/books/iot.jpeg",
  },
  {
    title: "Computer Architecture by Guru-Shishya",
    subtitle: "Exploring the fundamentals of computing systems.",
    cover: "/images/books/computer-architecture.jpeg",
  },
  {
    title: "Basic Programming with C",
    subtitle: "A comprehensive guide to C programming fundamentals.",
    cover: "/images/books/c-programming.jpeg",
  },
  {
    title: "Concepts of Object Oriented Programming",
    subtitle: "Mastering the principles of OOP design and implementation.",
    cover: "/images/books/oopm.jpeg",
  },
]

export function Publications() {
  const [active, setActive] = useState(0)

  return (
    <section id="publications" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-10 text-xs uppercase tracking-[0.4em] text-black/40">Written Works +</p>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Left column */}
          <div>
            <h2 className="font-serif text-4xl font-bold leading-tight text-black md:text-5xl">
              Selected Publications
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-black/55">
              Exploring technology through writing, research, and education. My books are crafted to simplify
              complex ideas and share practical knowledge.
            </p>

            <div className="mt-8 inline-block rotate-[-4deg] rounded-sm bg-white p-2 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.4)]">
              <div className="relative h-44 w-36 overflow-hidden">
                <Image
                  src="/images/felicitation.jpg"
                  alt="Award ceremony"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-center text-[0.65rem] tracking-wide text-black/50">Award Ceremony '25</p>
            </div>
          </div>

          {/* Center book */}
          <div className="flex flex-col items-center justify-start">
            <div className="relative h-96 w-64 [perspective:1200px]">
              <div className="relative h-full w-full rounded-r-lg shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-transform duration-500 [transform:rotateY(-18deg)]">
                <Image
                  key={publications[active].cover}
                  src={publications[active].cover}
                  alt={publications[active].title}
                  fill
                  sizes="256px"
                  className="rounded-r-lg object-cover"
                />
                <span className="absolute inset-y-0 left-0 w-2 rounded-l-sm bg-black/30" />
              </div>
            </div>

            <figure className="mt-10 max-w-xs text-center">
              <p className="font-serif text-xl italic text-black">Kush Agrawal</p>
              <Quote className="mx-auto mt-3 h-5 w-5 text-black/20" />
              <blockquote className="mt-2 text-sm leading-relaxed text-black/55">
                Writing is the art of making complex ideas accessible. Every page is an invitation to learn,
                grow, and see the world differently.
              </blockquote>
            </figure>
          </div>

          {/* Right list */}
          <div className="space-y-7">
            {publications.map((pub, i) => (
              <button
                key={pub.title}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="block w-full border-b border-black/10 pb-6 text-left"
              >
                <span className="text-xs text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                <h3
                  className={`mt-1 text-lg font-semibold transition-colors ${
                    active === i ? "text-blue-700" : "text-black"
                  }`}
                >
                  {pub.title}
                </h3>
                <p className="mt-1 text-[0.7rem] uppercase tracking-wide text-black/40">{pub.subtitle}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-blue-600">
                  View Details <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
