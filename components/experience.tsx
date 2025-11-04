import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"

const experiences = [
  {
    period: "2023 — Present",
    title: "Senior Software Engineer",
    company: "Tech Company",
    url: "https://example.com",
    description:
      "Lead development of core platform features, mentor junior developers, and collaborate with cross-functional teams to deliver high-quality products. Implemented new architecture that improved performance by 40%.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    period: "2021 — 2023",
    title: "Full Stack Developer",
    company: "Startup Inc",
    url: "https://example.com",
    description:
      "Built and maintained multiple client-facing applications. Worked closely with designers to implement pixel-perfect UIs and collaborated with backend team to design RESTful APIs.",
    technologies: ["Next.js", "Python", "MongoDB", "Docker"],
  },
  {
    period: "2019 — 2021",
    title: "Frontend Developer",
    company: "Digital Agency",
    url: "https://example.com",
    description:
      "Developed responsive websites and web applications for various clients. Focused on performance optimization and accessibility standards.",
    technologies: ["JavaScript", "React", "Tailwind CSS", "Git"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="min-h-screen px-6 py-20 lg:px-24">
      <div className="max-w-3xl">
        <h3 className="mb-12 text-sm font-bold uppercase tracking-wider text-muted-foreground">Experience</h3>
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <Card key={index} className="group relative border-border bg-card p-6 transition-all hover:bg-accent/5">
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-8">
                <div className="min-w-[140px]">
                  <p className="text-sm font-medium text-muted-foreground">{exp.period}</p>
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 flex items-center gap-2 text-lg font-semibold text-foreground">
                    {exp.title} · {exp.company}
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex opacity-0 transition-opacity group-hover:opacity-100"
                      aria-label={`Visit ${exp.company}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </h4>
                  <p className="mb-4 text-pretty leading-relaxed text-muted-foreground">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
