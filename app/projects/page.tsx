import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageControls } from "@/components/page-controls";
import { Projects } from "@/components/projects";

export const metadata = {
  title: "Selected Work | Luli-Tech",
  description: "A collection of software engineering projects by Olabode Micheal Ayomikun.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <PageControls />
      <main>
        <div className="pt-8 sm:pt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back home
          </Link>
        </div>
        <Projects showAll />
      </main>
    </div>
  );
}
