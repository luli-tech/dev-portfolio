import { PageControls } from "@/components/page-controls";
import { Blog } from "@/components/blog";

export const metadata = {
  title: "Blog | Luli-Tech",
  description: "Engineering notes on web, mobile, backend, real-time, and AI-driven products.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <PageControls />
      <main>
        <Blog />
      </main>
    </div>
  );
}
