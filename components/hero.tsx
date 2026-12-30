import { Github, Linkedin, Mail, FileText, Twitter } from "lucide-react";
import Image from "next/image";
import portrait from "@/public/portrait.webp";
import { Button } from "@/components/ui/button";
import { Typewriter } from "./typewriter";

export function Hero() {
  const titles = [
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Mobile Developer",
    "Full-Stack Engineer",
    "System Designer",
    "Prospective Lawyer",
    "Building FinTech",
    "Platform Engineer"
  ];

  const skills = [
    "TypeScript", "JavaScript", "Rust", "Tauri", "Go", "Node.js", "NestJS", "Express",
    "React", "Next.js", "React Native", "Flutter", "TailwindCSS", "PostgreSQL", "MongoDB", "Redis",
    "AWS", "Docker", "Kubernetes", "Kong", "New Relic", "PostHog", "Customer.io",
    "Microservices", "GraphQL", "Socket.io", "BullMQ", "AI/LLM",
    "Mobile", "Microservice Applications", "AI-Driven", "System-Level",
    "Claude", "Codex"
  ];

  return (
    <section id="home" className="grid scroll-mt-24 gap-6 pt-8 pb-8 sm:flow-root sm:pt-12">
      <Image
        src={portrait}
        alt="Olabode Micheal Ayomikun"
        width={288}
        height={384}
        priority
        placeholder="blur"
        className="hidden h-auto rounded-2xl border border-border shadow-sm sm:block sm:float-right sm:mt-24 sm:mb-6 sm:ml-8 sm:w-56 xl:w-72"
      />
      <div className="contents sm:block sm:space-y-6">
        <div className="row-start-1 space-y-6">
          <p className="whitespace-nowrap text-muted-foreground font-mono text-sm">
            Hey it's me <span className="animate-wave inline-block origin-[70%_70%] text-xl" role="img" aria-label="Waving hand">👋</span>
          </p>

          <div className="space-y-1">
            <h1 className="text-4xl min-[400px]:text-5xl sm:text-7xl md:text-8xl font-bold font-bebas tracking-tight uppercase">
              Micheal
            </h1>
            <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono h-6 sm:text-sm">
              <span className="max-w-full text-primary font-medium">
                <Typewriter texts={titles} />
              </span>
            </div>
          </div>
        </div>

        {/* About Me section */}
        <div id="about" className="flow-root scroll-mt-24 text-sm md:text-base leading-relaxed text-muted-foreground sm:block">
          <Image
            src={portrait}
            alt="Olabode Micheal Ayomikun"
            width={288}
            height={384}
            priority
            placeholder="blur"
            className="float-right ml-4 block w-[48%] max-w-56 h-auto rounded-2xl border border-border shadow-sm sm:hidden"
          />
          <div className="space-y-4">
            <p>
              I'm Olabode Micheal Ayomikun, a Full-Stack Software Engineer who builds products end to end, from
              polished web and mobile experiences to secure, scalable backend services. I turn complex product
              ideas into clear interfaces and dependable systems that work together from the first interaction
              to the last API call.
            </p>
            <p>
              My experience spans <strong className="text-foreground">real-time collaboration, telehealth,
              e-commerce, CI/CD, digital safety, payments, FinTech, and AI-driven products</strong>. I work with
              TypeScript, Node.js, Go, Rust, Python, FastAPI, React, Next.js, Flutter, React Native, GraphQL,
              WebSockets, PostgreSQL, MongoDB, and Redis. I care about thoughtful user experiences, strong system
              boundaries, and software that remains reliable as the product grows.
            </p>
          </div>
        </div>

        {/* Core Technologies */}
        <div id="technologies" className="scroll-mt-24">
          <h3 className="text-sm font-semibold mb-3 text-foreground">Core Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-mono px-3 py-1.5 rounded-md border border-dashed border-border text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <span className="text-sm font-semibold mr-2">Curious? Let's go deeper</span>
          <Button variant="outline" className="rounded-full gap-2 px-6 shadow-sm hover:shadow-md transition-all border-dashed">
            <Mail className="h-4 w-4" />
            Email Me
          </Button>
          <Button asChild variant="outline" className="cursor-pointer rounded-full gap-2 px-6 shadow-sm hover:shadow-md transition-all border-dashed">
            <a href="/Olabode_Micheal_Ayomikun_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </Button>
        </div>

        <div id="connect" className="scroll-mt-24 pt-4">
          <h3 className="text-base font-bold mb-4">Connect</h3>
          <div className="flex flex-wrap gap-4">
            <a href="https://github.com/luli-tech" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href="https://twitter.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Twitter className="h-4 w-4" /> X
            </a>
            <a href="www.linkedin.com/in/micheal-olabode-3336341ba" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
