import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <article className="mx-auto max-w-3xl px-6 pt-36 pb-24">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted hover:text-accent transition-colors mb-12"
      >
        <ArrowLeft size={14} /> Back to Notes
      </Link>

      <header className="mb-12 border-b border-line pb-10">
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-bone mb-6 leading-[1.08]">
          {title}
        </h1>

        <div className="flex items-center gap-6 font-mono text-xs text-muted">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-accent" />
            <time>October 24, 2025</time>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-accent" />
            <span>5 min read</span>
          </div>
        </div>
      </header>

      <div className="space-y-6 text-muted leading-relaxed">
        <p className="text-lg text-bone/90">
          This article is a placeholder entry. In a full CMS or MDX setup, rich technical write-ups and benchmarks render directly here.
        </p>

        <h2 className="text-2xl font-semibold text-bone pt-4">Overview</h2>
        <p>
          Full write-up coming soon covering architectural trade-offs, benchmarks, implementation snippets, and lessons learned in production.
        </p>

        <pre className="p-5 rounded-sm bg-surface border border-line overflow-x-auto">
          <code className="font-mono text-xs text-accent">
{`// Placeholder architecture sketch
export async function retrieveContext(query: string) {
  return vectorStore.similaritySearch(query, 5);
}`}
          </code>
        </pre>
      </div>
    </article>
  );
}
