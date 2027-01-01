import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Writing & Research | Mohd Tauseef Ansari",
  description:
    "Notes, architecture essays, and research on AI/ML, RAG pipelines, cyber security, and full-stack software engineering.",
};

export default function BlogIndex() {
  const posts = [
    {
      slug: "ai-driven-anomaly-detection",
      title: "Exploring AI-Driven Anomaly Detection in Zero-Day Networks",
      date: "2025-10-15",
      excerpt:
        "How Isolation Forests detect unseen anomalies in network traffic more effectively than static signature-based rules.",
      tags: ["AI & ML", "Network Security"],
    },
    {
      slug: "modern-react-architecture",
      title: "Architecting Scalable React & Next.js Applications",
      date: "2025-08-02",
      excerpt:
        "Patterns for component-driven design, resilient state management, and fast API orchestration in production apps.",
      tags: ["React", "Next.js", "TypeScript"],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted hover:text-accent transition-colors mb-12"
      >
        <ArrowLeft size={14} /> Back to Portfolio
      </Link>

      <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-bone mb-5">
        Writing &amp;{" "}
        <span className="font-serif-accent text-accent font-normal text-[1.08em]">
          notes
        </span>
      </h1>
      <p className="text-muted text-base sm:text-lg mb-16 max-w-2xl leading-relaxed">
        Thoughts on Generative AI, RAG pipelines, cyber security research, and building dependable full-stack software.
      </p>

      <div className="border-t border-line">
        {posts.map((post) => (
          <article key={post.slug} className="border-b border-line py-9 group">
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="flex items-center justify-between gap-4 mb-3">
                <time className="font-mono text-xs text-accent">{post.date}</time>
                <ArrowUpRight
                  size={16}
                  className="text-dim group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-bone group-hover:text-accent transition-colors mb-3">
                {post.title}
              </h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed mb-4 max-w-2xl">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-sm bg-surface border border-line text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
