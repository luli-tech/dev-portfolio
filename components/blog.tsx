import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  sections: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "building-real-time-products",
    title: "Building real-time products that feel reliable",
    excerpt: "The practical choices behind WebSockets, WebRTC, background sync, and graceful recovery in collaborative applications.",
    tags: ["Real-time", "WebSockets", "WebRTC"],
    sections: [
      {
        heading: "Real-time is a product behavior",
        paragraphs: [
          "A real-time feature is more than keeping a socket open. Users need clear feedback when an update is pending, delivered, delayed, or lost. Designing those states first makes the product feel dependable even when the network is not.",
          "I prefer a small event model with explicit ownership: the server is authoritative, clients apply optimistic updates carefully, and every important mutation can be retried safely.",
        ],
      },
      {
        heading: "Recovery is part of the feature",
        paragraphs: [
          "Reconnect logic, idempotent commands, and a short resynchronization path matter as much as the happy path. They turn brief connectivity problems into recoverable moments instead of confusing data loss.",
        ],
      },
    ],
  },
  {
    slug: "ai-across-mobile-and-backend",
    title: "Designing AI experiences across mobile and backend",
    excerpt: "How to connect a mobile interface, Python services, and AI capabilities without making the user experience feel fragmented.",
    tags: ["AI", "Python", "Mobile"],
    sections: [
      {
        heading: "Keep the product in control",
        paragraphs: [
          "AI works best as a capability inside a well-designed product, not as a replacement for product structure. The app should own identity, permissions, state, and safety boundaries while the model handles the parts it is good at.",
          "A focused backend layer keeps prompts, provider integrations, streaming, and observability away from the mobile client. It also gives the team one place to evolve model behavior without forcing an app release for every change.",
        ],
      },
      {
        heading: "Make latency visible",
        paragraphs: [
          "Streaming responses, progressive states, and useful fallbacks make waiting feel intentional. The goal is not to hide latency completely; it is to make the system communicate what it is doing and remain useful while it works.",
        ],
      },
    ],
  },
  {
    slug: "backend-foundations-that-scale",
    title: "Backend foundations that scale with the product",
    excerpt: "A compact checklist for authentication, data boundaries, asynchronous work, and observability before a backend gets complicated.",
    tags: ["Backend", "Architecture", "Security"],
    sections: [
      {
        heading: "Start with clear boundaries",
        paragraphs: [
          "A maintainable backend makes ownership obvious. Authentication, business rules, persistence, and external integrations should have clear boundaries so new features do not turn every change into a cross-cutting rewrite.",
          "Typed contracts and small service interfaces help teams move quickly without relying on tribal knowledge. They also make it easier to test the important behavior at the edges.",
        ],
      },
      {
        heading: "Operational details are product details",
        paragraphs: [
          "Structured logs, useful metrics, safe retries, and meaningful error responses are not optional polish. They reduce the distance between a user reporting a problem and an engineer being able to understand and fix it.",
        ],
      },
    ],
  },
];

export function Blog() {
  return (
    <section id="blog" className="scroll-mt-24 border-t border-border/50 py-8">
      <div className="mb-8">
        <p className="mb-2 text-xs font-mono uppercase tracking-widest text-primary">Writing &amp; notes</p>
        <h1 className="text-3xl font-bold font-bebas tracking-wide sm:text-5xl">Engineering Blog</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Notes on building web, mobile, backend, real-time, and AI-driven products.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col rounded-xl border border-border/60 bg-card/20 p-5 transition-colors hover:border-border"
          >
            <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded border border-dashed border-border px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="mt-5 text-xl font-semibold leading-tight">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-6 inline-flex w-fit items-center gap-2 text-xs font-mono text-primary hover:underline underline-offset-4"
            >
              Read article <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
