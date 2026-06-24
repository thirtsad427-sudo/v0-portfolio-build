import { Reveal } from "./reveal"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  serif?: boolean
  align?: "center" | "left"
}

export function SectionHeading({ eyebrow, title, serif = false, align = "center" }: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "text-center" : "text-left"}>
      <p className="mb-4 text-xs uppercase tracking-[0.4em] text-black/40">{eyebrow}</p>
      <h2
        className={`${
          serif ? "font-serif" : "font-sans"
        } text-4xl font-bold leading-[1.05] tracking-tight text-black md:text-6xl`}
      >
        {title}
      </h2>
    </Reveal>
  )
}
