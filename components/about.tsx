import { Badge } from "@/components/ui/badge"

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Git",
  "Docker",
  "AWS",
]

export function About() {
  return (
    <section id="about" className="min-h-screen px-6 py-20 lg:px-24">
      <div className="max-w-3xl">
        <h3 className="mb-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">About</h3>
        <div className="space-y-6 text-pretty leading-relaxed text-muted-foreground">
          <p>
            I'm a passionate software developer with a love for creating elegant solutions to complex problems. My
            journey in tech started with a curiosity about how things work, which evolved into a career building
            products that people love to use.
          </p>
          <p>
            I specialize in full-stack development, with a particular focus on modern web technologies. I believe in
            writing clean, maintainable code and creating user experiences that are both beautiful and functional.
          </p>
          <p>
            When I'm not coding, you can find me contributing to open-source projects, writing technical articles, or
            exploring new technologies and frameworks.
          </p>
        </div>

        <div className="mt-12">
          <h4 className="mb-4 text-sm font-semibold text-foreground">Technologies I work with:</h4>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
