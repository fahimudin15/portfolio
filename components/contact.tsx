import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="min-h-screen px-6 py-20 lg:px-24">
      <div className="max-w-3xl">
        <h3 className="mb-12 text-sm font-bold uppercase tracking-wider text-muted-foreground">Get In Touch</h3>
        <div className="space-y-8">
          <h4 className="text-balance text-4xl font-bold leading-tight text-foreground lg:text-5xl">
            Let's work together on your next project
          </h4>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just
            want to say hi, feel free to reach out!
          </p>
          <Button size="lg" asChild>
            <a href="mailto:fahimudin15@gmail.com" className="inline-flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Send me an email
            </a>
          </Button>
        </div>

        <footer className="mt-32 border-t border-border pt-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Your Name. Built with Next.js and Tailwind CSS.
          </p>
        </footer>
      </div>
    </section>
  )
}
