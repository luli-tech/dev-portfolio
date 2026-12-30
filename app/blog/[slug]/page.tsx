import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { PageControls } from "@/components/page-controls";
import { blogPosts } from "@/components/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  return post
    ? { title: `${post.title} | Luli-Tech`, description: post.excerpt }
    : { title: "Article not found | Luli-Tech" };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <div className="min-h-screen">
      <PageControls />
      <main className="pt-8 sm:pt-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to blog
        </Link>

        <article className="mt-10 max-w-2xl">
          <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded border border-dashed border-border px-2 py-1">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-5 text-4xl font-bold leading-tight font-bebas tracking-wide sm:text-6xl">{post.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{post.excerpt}</p>

          <div className="mt-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-semibold">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-muted-foreground sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
