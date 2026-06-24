"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus } from "lucide-react"
import { SectionHeading } from "./section-heading"

interface Project {
  name: string
  category: string
  tagline: string
  description: string
  images: string[]
  liveUrl?: string
  repoUrl?: string
}

const projects: Project[] = [
  {
    name: "GoTrip",
    category: "AI Travel Tech",
    tagline: "AI-powered travel companion and itinerary planner.",
    description:
      "AI-powered travel companion and itinerary planner that builds personalized, budget-aware trips and lets travelers collaborate, export, and share plans in seconds.",
    images: ["/images/gotrip1.png", "/images/gotrip2.png"],
    liveUrl: "https://mygotrip.vercel.app/",
    repoUrl: "https://github.com/Kushagrawal1903",
  },
  {
    name: "Blinkit Dashboard",
    category: "Data Analytics",
    tagline: "Business intelligence for quick-commerce metrics.",
    description:
      "A comprehensive Business Intelligence dashboard designed to visualize and track key quick-commerce metrics. It enables operational teams to identify bottlenecks in delivery times and inventory turnover.",
    images: ["/images/blinkit1.jpg", "/images/blinkit2.jpg"],
    repoUrl: "https://github.com/Kushagrawal1903",
  },
  {
    name: "HR Analytics",
    category: "Data Analytics",
    tagline: "Strategic workforce and attrition analytics.",
    description:
      "A sophisticated analytics solution focused on human resource metrics. It provides leadership with a strategic overview of employee satisfaction, attrition risks, and diversity metrics through interactive visualizations.",
    images: ["/images/hr1.png", "/images/hr2.png"],
    repoUrl: "https://github.com/Kushagrawal1903",
  },
  {
    name: "SnapVerse",
    category: "React & Node.js",
    tagline: "A real-time, community-driven social platform.",
    description:
      "A real-time, community-driven social platform built with React and Node.js, featuring AI-powered content moderation and an immersive social feed.",
    images: ["/images/snap1.png", "/images/snap2.png"],
    liveUrl: "https://snapverse-ai.vercel.app",
    repoUrl: "https://github.com/Kushagrawal1903",
  },
]

export function Projects() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="projects" className="bg-white py-16 md:py-24">
      <SectionHeading eyebrow="What I've built" title="Featured Projects" />

      <div className="mx-auto mt-14 max-w-5xl px-6">
        {projects.map((project, i) => {
          const isOpen = open === i
          return (
            <div key={project.name} className="border-t border-black/10 last:border-b">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-4 py-7 text-left"
              >
                <span className="text-3xl font-normal tracking-tight text-black transition-opacity group-hover:opacity-60 md:text-5xl">
                  {project.name}
                </span>
                <span className="flex items-center gap-5">
                  <span className="hidden text-sm text-black/50 sm:inline">{project.category}</span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border border-black/15 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4 text-black" />
                  </span>
                </span>
              </button>

              <div
                className={`grid overflow-hidden transition-all duration-500 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0">
                  <div className="pb-10">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="font-serif text-2xl text-black md:text-3xl">{project.name}</h3>
                        <p className="mt-1 max-w-md text-sm text-black/55">{project.tagline}</p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-black px-5 py-2 text-xs font-medium uppercase tracking-wide text-white transition-opacity hover:opacity-80"
                          >
                            Live Demo
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md border border-black/20 px-5 py-2 text-xs font-medium uppercase tracking-wide text-black transition-colors hover:bg-black hover:text-white"
                          >
                            GitHub Repo
                          </a>
                        )}
                        <span className="cursor-default rounded-md border border-black/20 px-5 py-2 text-xs font-medium uppercase tracking-wide text-black/50">
                          More Details
                        </span>
                      </div>
                    </div>

                    <p className="mt-6 max-w-3xl text-sm leading-relaxed text-black/60">
                      {project.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {project.images.map((src, idx) => (
                        <div
                          key={src}
                          className="overflow-hidden rounded-xl border border-black/10 bg-neutral-100"
                        >
                          <Image
                            src={src}
                            alt={`${project.name} screenshot ${idx + 1}`}
                            width={1200}
                            height={750}
                            className="h-auto w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/Kushagrawal1903"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/15 px-7 py-3 text-sm text-black transition-colors hover:bg-black hover:text-white"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}
