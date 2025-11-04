import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ArrowUpRight, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Personal Blog",
    description: "A modern blog built with Next.js featuring Markdown support, responsive design, and SEO optimization. Includes features like dark mode, search functionality, and a clean, content-focused layout.",
    image: "/placeholder.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    liveUrl: "https://muhammad-s-blog-flbm.vercel.app/",
    githubUrl: "https://github.com/fahimudin15/your-blog-repo"
  },
 

  {
    title: "Weather App",
    description:
      "A responsive weather application that provides current weather conditions and forecasts. Features include location-based weather data, temperature unit conversion, and a clean, intuitive interface.",
    image: "/weather-app-thumbnail.png",
    technologies: ["React", "OpenWeather API", "Tailwind CSS", "Geolocation API"],
    liveUrl: "https://weather-app-theta-five-79.vercel.app/",
    githubUrl: "https://github.com/fahimudin15/weather_app"
  },
  {
    title: "GitHub Repository Explorer",
    description:
      "A tool to explore GitHub repositories with features like searching, filtering, and viewing repository details. Built to help developers discover and analyze GitHub projects more efficiently.",
    image: "/github-explorer-preview.png",
    technologies: ["React", "GitHub API", "TypeScript", "Axios"],
    liveUrl: "https://github-repository-explorer-one.vercel.app/",
    githubUrl: "https://github.com/fahimudin15/github_repository_explorer"
  },
]

export function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20 lg:px-24">
      <div className="max-w-4xl">
        <h3 className="mb-12 text-sm font-bold uppercase tracking-wider text-muted-foreground">Projects</h3>
        <div className="space-y-16">
          {projects.map((project, index) => (
            <Card key={index} className="group overflow-hidden border-border bg-card transition-all hover:bg-accent/5">
              <div className="flex flex-col lg:flex-row">
                <div className="relative aspect-video overflow-hidden lg:w-2/5">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
                  <div>
                    <h4 className="mb-3 text-2xl font-bold text-foreground">{project.title}</h4>
                    <p className="mb-4 text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="default" size="sm" asChild>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        View Project
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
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
