import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  preview?: "smartbuilder" | "therapady" | "prymal" | "websitebuilder" | "taskpadi" | "rexq" | "acktors" | "aura";
};

const projects: Project[] = [
  {
    title: "Real-Time Task Manager & Chat",
    description: "A full-stack task and chat platform with WebRTC video calls, backend signaling, and type-safe PostgreSQL access. Built with async Rust, client-side caching and background sync, and deployed to AWS.",
    technologies: ["Rust", "Axum", "SQLx", "React", "TanStack Query", "PostgreSQL", "WebSockets", "WebRTC", "AWS"],
    preview: "taskpadi",
  },
  {
    title: "Distributed Notification System",
    description: "An event-driven microservices system for processing asynchronous email, push, and in-app notifications using NestJS and RabbitMQ.",
    technologies: ["NestJS", "RabbitMQ", "PostgreSQL", "Redis", "Railway"],
  },
  {
    title: "EasyCaller & Callio",
    description: "Telephony platforms with custom communication backends that route internet calls to local phone networks, combining programmable APIs with open-source telephony infrastructure.",
    technologies: ["Rust", "Go", "React", "Telephony"],
  },
  {
    title: "Therapady",
    description: "A telehealth platform connecting users with licensed therapists through real-time data exchange and audio and video sessions.",
    technologies: ["Next.js", "React", "Go", "WebSockets", "WebRTC"],
    link: "https://therapady.vercel.app/",
    preview: "therapady",
  },
  {
    title: "SmartBuilder",
    description: "A mobile CI/CD platform for building, testing, and shipping Flutter and React Native apps through GitHub Actions, with workspace management, build logs, artifacts, previews, signing, and store publishing workflows.",
    technologies: ["Next.js", "React", "TypeScript", "Go", "MongoDB", "Redis", "GitHub Actions", "Docker"],
    link: "https://smartbuilderx.vercel.app/",
    preview: "smartbuilder",
  },
  {
    title: "Prymal Livestock",
    description: "A full-stack livestock e-commerce platform for animal health products, equipment, and farm services, with product discovery, cart and checkout flows, real-time updates, and a GraphQL-powered backend.",
    technologies: ["React", "Next.js", "GraphQL", "Apollo Client", "Redux Toolkit", "Tailwind CSS", "Socket.IO"],
    link: "https://www.prymallivestock.com/",
    preview: "prymal",
  },
  {
    title: "REXQ",
    description: "Backend engineering for a digital safety and emergency-response platform, wiring QR-code identity scanning, payment flows, a wallet system, multi-user access levels, and complex authentication and authorization workflows.",
    technologies: ["Backend Engineering", "QR Codes", "Payments", "Wallets", "Authentication", "Authorization", "RBAC"],
    link: "https://www.rexq.africa/",
    preview: "rexq",
  },
  {
    title: "Acktors",
    description: "End-to-end mobile and backend engineering for a platform connecting actors with producers and casting teams, including the Flutter mobile experience, backend APIs, authentication, media workflows, messaging, and production-ready infrastructure.",
    technologies: ["Flutter", "Dart", "Node.js", "Express", "MongoDB", "Firebase", "Socket.IO"],
    link: "https://acktors.com/",
    preview: "acktors",
  },
  {
    title: "Aura by Antroph",
    description: "Full-stack engineering for an AI companion platform spanning Flutter mobile, web experiences, and a Python backend, with conversational AI, voice and multimodal interactions, personalized stories, and real-time companion experiences.",
    technologies: ["Flutter", "Python", "FastAPI", "OpenAI", "WebSockets", "Firebase", "AI/LLM"],
    link: "https://www.antroph.com/",
    preview: "aura",
  },
  {
    title: "Website Builder & Code Editor",
    description: "A visual drag-and-drop website builder with live code editing, real-time component rendering, and an optimized canvas interface.",
    technologies: ["React", "Redux Toolkit", "DnD Kit", "Monaco Editor"],
    link: "https://test-two-beige-83.vercel.app/",
    preview: "websitebuilder",
  },
];

function SmartBuilderPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open SmartBuilder live preview"
      className="group block overflow-hidden rounded-lg border border-border/70 bg-[#0d1115] shadow-sm transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="border-b border-white/10 bg-[#0d1115] p-2">
        <img
          src="/smartbuilder-dashboard.png"
          alt="SmartBuilder mobile CI/CD dashboard"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>

      <div className="flex items-center justify-between border-t border-white/10 bg-[#151a20] px-3 py-2 text-[9px] font-mono text-white/45 transition-colors group-hover:text-white/75">
        <span>SmartBuilder dashboard</span>
        <span className="inline-flex items-center gap-1 text-[#8be5bc]">Open live preview <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

function TherapadyPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Therapady live preview"
      className="group block overflow-hidden rounded-lg border border-cyan-900/15 bg-[#f4fbfc] shadow-sm transition-colors hover:border-cyan-700/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="border-b border-cyan-900/10 bg-white p-2">
        <img
          src="/therapady-homepage.png"
          alt="TheraPadi mental health care homepage"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>

      <div className="flex items-center justify-between border-t border-cyan-900/10 bg-white px-3 py-2 text-[9px] font-mono text-slate-400 transition-colors group-hover:text-cyan-700">
        <span>TheraPadi homepage</span>
        <span className="inline-flex items-center gap-1 text-cyan-700">Open live preview <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

function PrymalPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Prymal Livestock live preview"
      className="group block overflow-hidden rounded-lg border border-emerald-900/20 bg-[#f7faf7] shadow-sm transition-colors hover:border-emerald-800/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="grid gap-2 border-b border-emerald-900/10 bg-[#f7faf7] p-2 sm:grid-cols-2">
        <img
          src="/prymal-livestock-home.png"
          alt="Prymal Livestock homepage"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
        <img
          src="/prymal-livestock-store.png"
          alt="Prymal Livestock online store"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>
      <div className="flex items-center justify-between border-t border-emerald-900/10 bg-white px-3 py-2 text-[9px] font-mono text-slate-400 transition-colors group-hover:text-emerald-800">
        <span>Livestock commerce platform</span>
        <span className="inline-flex items-center gap-1 text-emerald-800">Open live site <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

function WebsiteBuilderPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Website Builder and Code Editor live preview"
      className="group block overflow-hidden rounded-lg border border-slate-900/20 bg-[#202020] shadow-sm transition-colors hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="border-b border-white/10 bg-[#202020] p-2">
        <img
          src="/website-builder-editor.png"
          alt="Skye Studio website builder and code editor"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 bg-[#202020] px-3 py-2 text-[9px] font-mono text-white/50 transition-colors group-hover:text-white/80">
        <span>Visual website builder</span>
        <span className="inline-flex items-center gap-1 text-white/80">Open live preview <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

function TaskPadiPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-emerald-900/20 bg-[#111418] shadow-sm">
      <div className="border-b border-white/10 bg-[#111418] p-2">
        <img
          src="/taskpadi-dashboard.png"
          alt="TaskPadi task management dashboard"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 bg-[#111418] px-3 py-2 text-[9px] font-mono text-white/50">
        <span>Task management &amp; team chat</span>
        <span className="text-emerald-300">Real-time collaboration</span>
      </div>
    </div>
  );
}

function RexqPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open REXQ live preview"
      className="group block overflow-hidden rounded-lg border border-[#17345d]/30 bg-[#081528] shadow-sm transition-colors hover:border-[#e32135]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="grid gap-2 border-b border-white/10 bg-[#081528] p-2 sm:grid-cols-2">
        <img
          src="/rexq-home.png"
          alt="REXQ digital safety homepage"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
        <img
          src="/rexq-app.png"
          alt="REXQ app and emergency response section"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 bg-[#081528] px-3 py-2 text-[9px] font-mono text-white/50 transition-colors group-hover:text-white/80">
        <span>Digital safety &amp; emergency response</span>
        <span className="inline-flex items-center gap-1 text-[#ff6675]">Open live site <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

function AcktorsPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Acktors live preview"
      className="group block overflow-hidden rounded-lg border border-yellow-900/20 bg-[#0d0d0f] shadow-sm transition-colors hover:border-yellow-400/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="border-b border-white/10 bg-[#0d0d0f] p-2">
        <img
          src="/acktors-home.png"
          alt="Acktors casting and talent platform homepage"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 bg-[#0d0d0f] px-3 py-2 text-[9px] font-mono text-white/50 transition-colors group-hover:text-white/80">
        <span>Mobile casting platform</span>
        <span className="inline-flex items-center gap-1 text-yellow-300">Open live site <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

function AuraPreview({ link }: { link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Antroph Aura live preview"
      className="group block overflow-hidden rounded-lg border border-white/15 bg-[#080808] shadow-sm transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="grid gap-2 border-b border-white/10 bg-[#080808] p-2 sm:grid-cols-2">
        <img
          src="/aura-antroph-home.png"
          alt="Antroph Aura AI companion website"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
        <img
          src="/aura-antroph-mobile.png"
          alt="Aura mobile AI companion experience"
          className="aspect-[16/8] w-full rounded-md object-cover object-top shadow-sm"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 bg-[#080808] px-3 py-2 text-[9px] font-mono text-white/50 transition-colors group-hover:text-white/80">
        <span>AI companions across mobile &amp; web</span>
        <span className="inline-flex items-center gap-1 text-white/80">Open Antroph site <ArrowUpRight className="h-3 w-3" /></span>
      </div>
    </a>
  );
}

export function Projects({ showAll = false }: { showAll?: boolean }) {
  const orderedProjects = [
    ...projects.filter((project) => project.preview),
    ...projects.filter((project) => !project.preview),
  ];
  const visibleProjects = showAll ? orderedProjects : orderedProjects.slice(0, 4);

  const renderProject = (project: Project) => (
    <article
      key={project.title}
      className={showAll
        ? "flex flex-col gap-3 rounded-xl border border-border/60 bg-card/20 p-4 transition-colors hover:border-border"
        : "grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6 py-6 border-b border-border/50 last:border-0"}
    >
      <div>
        <h3 className="text-base font-semibold">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 rounded-sm hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {project.title}
              <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
            </a>
          ) : project.title}
        </h3>
      </div>

      <div className="min-w-0 space-y-3">
        {project.preview === "smartbuilder" && project.link && <SmartBuilderPreview link={project.link} />}
        {project.preview === "therapady" && project.link && <TherapadyPreview link={project.link} />}
        {project.preview === "prymal" && project.link && <PrymalPreview link={project.link} />}
        {project.preview === "websitebuilder" && project.link && <WebsiteBuilderPreview link={project.link} />}
        {project.preview === "taskpadi" && <TaskPadiPreview />}
        {project.preview === "rexq" && project.link && <RexqPreview link={project.link} />}
        {project.preview === "acktors" && project.link && <AcktorsPreview link={project.link} />}
        {project.preview === "aura" && project.link && <AuraPreview link={project.link} />}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-dashed border-border text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );

  return (
    <section id="projects" className="scroll-mt-24 py-8 border-t border-border/50">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold font-bebas tracking-wide">Selected Work</h2>
        <span className="text-xs font-mono text-muted-foreground">{projects.length} projects</span>
      </div>

      <div className={showAll ? "grid gap-5 sm:grid-cols-2" : "flex flex-col"}>
        {visibleProjects.map(renderProject)}
      </div>

      {!showAll && (
        <Link
          href="/projects"
          className="mx-auto mt-4 flex w-fit items-center gap-2 rounded border border-border px-4 py-2 text-xs font-mono text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span>See more</span>
          <ArrowUpRight className="h-3.5 w-3.5 rotate-90" />
        </Link>
      )}
    </section>
  );
}
