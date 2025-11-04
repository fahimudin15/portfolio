"use client"

import { useState, useEffect } from "react"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="fixed left-0 top-0 hidden h-screen w-80 flex-col justify-between border-r border-border bg-background p-12 lg:flex">
      <div>
        <div className="mb-12">
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-foreground">Muhammad Muhammad Yusuf</h1>
          <p className="text-lg font-medium text-muted-foreground">Software Developer</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            I build accessible, pixel-perfect digital experiences for the web.
          </p>
        </div>

        <ul className="space-y-1">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollToSection(id)}
                className="group flex items-center gap-3 py-2 text-sm font-medium transition-colors"
              >
                <span
                  className={`h-px transition-all ${
                    activeSection === id
                      ? "w-16 bg-foreground"
                      : "w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground"
                  }`}
                />
                <span
                  className={`transition-colors ${
                    activeSection === id ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-4">
        <Button variant="ghost" size="icon" asChild>
          <a href="https://github.com/fahimudin15" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <a href="https://www.linkedin.com/in/muhammad-muhammad-yusuf-142174362" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <a href="https://x.com/Profess27654597" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <Twitter className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <a href="mailto:fahimudin15@gmail.com" aria-label="Email">
            <Mail className="h-5 w-5" />
          </a>
        </Button>
      </div>
    </nav>
  )
}
