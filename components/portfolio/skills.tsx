import Image from "next/image"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const D = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"

interface Skill {
  name: string
  icon: string
}

const groups: { title: string; items: Skill[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Java", icon: `${D}/java/java-original.svg` },
      { name: "Python", icon: `${D}/python/python-original.svg` },
      { name: "C", icon: `${D}/c/c-original.svg` },
      { name: "C++", icon: `${D}/cplusplus/cplusplus-original.svg` },
      { name: "JavaScript", icon: `${D}/javascript/javascript-original.svg` },
      { name: "SQL", icon: `${D}/postgresql/postgresql-original.svg` },
      { name: "R", icon: `${D}/r/r-original.svg` },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: `${D}/react/react-original.svg` },
      { name: "Next.js", icon: `${D}/nextjs/nextjs-original.svg` },
      { name: "HTML/CSS", icon: `${D}/html5/html5-original.svg` },
      { name: "Tailwind", icon: `${D}/tailwindcss/tailwindcss-original.svg` },
      { name: "Material UI", icon: `${D}/materialui/materialui-original.svg` },
      { name: "Framer Motion", icon: `${D}/framermotion/framermotion-original.svg` },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: `${D}/nodejs/nodejs-original.svg` },
      { name: "Flask", icon: `${D}/flask/flask-original.svg` },
      { name: "FastAPI", icon: `${D}/fastapi/fastapi-original.svg` },
      { name: "MongoDB", icon: `${D}/mongodb/mongodb-original.svg` },
      { name: "PostgreSQL", icon: `${D}/postgresql/postgresql-original.svg` },
    ],
  },
  {
    title: "Tools & Others",
    items: [
      { name: "Git", icon: `${D}/git/git-original.svg` },
      { name: "Docker", icon: `${D}/docker/docker-original.svg` },
      { name: "AWS", icon: `${D}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
      { name: "GCP", icon: `${D}/googlecloud/googlecloud-original.svg` },
      { name: "Power BI", icon: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" },
      { name: "Tableau", icon: "https://cdn.worldvectorlogo.com/logos/tableau-software.svg" },
      { name: "VS Code", icon: `${D}/vscode/vscode-original.svg` },
    ],
  },
]

export function Skills() {
  return (
    <section className="bg-white py-16 md:py-24">
      <SectionHeading eyebrow="What I work with" title="Skills & Technologies" />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 80}>
            <p className="mb-1 text-sm text-black/30">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mb-6 border-b border-black/10 pb-3 text-lg font-semibold text-black">
              {group.title}
            </h3>
            <ul className="space-y-4">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center">
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain"
                    />
                  </span>
                  <span className="text-[0.95rem] text-black/70">{item.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
