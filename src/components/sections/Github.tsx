import { ArrowUpRight, GitCommit, GitFork, Github as GithubIcon, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export default async function Github() {
  let repos: Repo[] = [];
  let totalCommits = 200;
  let totalRepos = 10;

  try {
    const res = await fetch(
      "https://api.github.com/users/Mohdtsf/repos?sort=updated&per_page=8",
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const data: Repo[] = await res.json();
      repos = data
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 4);
    }

    const profileRes = await fetch("https://api.github.com/users/Mohdtsf", {
      next: { revalidate: 3600 },
    });
    if (profileRes.ok) {
      const profile = await profileRes.json();
      if (typeof profile.public_repos === "number") {
        totalRepos = profile.public_repos;
      }
    }

    const commitsRes = await fetch(
      "https://api.github.com/search/commits?q=author:Mohdtsf",
      { next: { revalidate: 3600 } }
    );
    if (commitsRes.ok) {
      const commitsData = await commitsRes.json();
      if (typeof commitsData.total_count === "number") {
        totalCommits = commitsData.total_count;
      }
    }
  } catch {
    // Graceful fallback below
  }

  if (!repos.length) {
    repos = [
      {
        id: 1,
        name: "netwatch-ai",
        description:
          "Self-hosted network security platform with device fingerprinting, DNS blocking, VPN routing & ML anomaly detection.",
        html_url: "https://github.com/Mohdtsf/netwatch-ai",
        stargazers_count: 1,
        forks_count: 0,
        language: "Python",
        updated_at: new Date().toISOString(),
      },
      {
        id: 2,
        name: "resumatch",
        description:
          "AI-powered resume analyzer and ATS compatibility checker built with Next.js, TypeScript & LLM APIs.",
        html_url: "https://github.com/Mohdtsf/resumatch",
        stargazers_count: 1,
        forks_count: 0,
        language: "TypeScript",
        updated_at: new Date().toISOString(),
      },
    ];
  }

  return (
    <section
      id="github"
      className="relative py-24 lg:py-32 border-t border-line overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 md:mb-16">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted mb-5">
            <span className="text-accent">06</span>
            <span className="w-6 h-px bg-line-strong" />
            <span>Open Source Activity</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02] text-bone">
              Code in the{" "}
              <span className="font-serif-accent text-accent font-normal text-[1.08em]">
                open
              </span>
            </h2>
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-bone hover:text-accent transition-colors self-start lg:self-auto"
            >
              github.com/Mohdtsf
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="mt-8 h-px w-full bg-line relative">
            <div className="absolute left-0 top-0 h-px w-24 bg-accent" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Summary Panel */}
          <div className="lg:col-span-4 surface-card rounded-sm p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full border border-line-strong flex items-center justify-center text-accent mb-6">
                <GithubIcon size={22} />
              </div>
              <h3 className="text-2xl font-semibold text-bone mb-2">@Mohdtsf</h3>
              <p className="text-sm text-muted leading-relaxed mb-8">
                Public experiments across AI/ML pipelines, network security, cryptography, and full-stack web apps.
              </p>

              <div className="grid grid-cols-2 gap-4 py-6 border-y border-line mb-8">
                <div>
                  <div className="text-3xl font-semibold text-bone tabular-nums">
                    {totalCommits}
                    {totalCommits === 200 ? "+" : ""}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mt-1 flex items-center gap-1">
                    <GitCommit size={12} className="text-accent" /> Commits
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-bone tabular-nums">
                    {totalRepos}
                    {totalRepos === 10 ? "+" : ""}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mt-1 flex items-center gap-1">
                    <GithubIcon size={12} className="text-accent" /> Public Repos
                  </div>
                </div>
              </div>
            </div>

            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-line-strong text-bone hover:bg-accent hover:text-obsidian hover:border-accent transition-all text-sm font-medium"
            >
              Follow on GitHub
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Repositories */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                data-cursor="REPO"
                className="group surface-card rounded-sm p-6 flex flex-col justify-between hover:border-accent/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h4 className="font-mono text-sm font-semibold text-bone group-hover:text-accent transition-colors break-all">
                      {repo.name}
                    </h4>
                    <ArrowUpRight
                      size={15}
                      className="text-dim group-hover:text-accent shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-6 line-clamp-3">
                    {repo.description ||
                      "Open-source engineering project exploring AI, security, or full-stack web systems."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-line font-mono text-[11px] text-muted">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    {repo.language || "Code"}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
