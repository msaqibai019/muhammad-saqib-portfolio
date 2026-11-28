import Link from "next/link";
import { BookText, ArrowRight, Clock, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function WritingPreview() {
  const { article } = portfolioData;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="py-16 sm:py-20 border-b border-[var(--divider)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Header Column */}
          <div className="lg:col-span-4">
            <span className="section-chip mb-3 inline-flex">
              <BookText className="w-3.5 h-3.5" aria-hidden="true" />
              Writing
            </span>
            <h2
              id="writing-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
            >
              Technical Article &amp; Case Study
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Writing about the engineering decisions, technical stack, and first real-world trial behind my offline pharmacy software.
            </p>
          </div>

          {/* Right Editorial Card Column */}
          <div className="lg:col-span-8">
            <article className="card p-6 sm:p-8 shadow-sm hover:border-[var(--accent-blue)]/50 transition-colors">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] mb-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-blue)]">
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  Project Story
                </span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  3 min read
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-4 leading-snug">
                <Link
                  href={article.path}
                  className="hover:text-[var(--accent-blue)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-sm"
                >
                  {article.title}
                </Link>
              </h3>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                {article.sections[0].content}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["Next.js", "TypeScript", "Tauri", "SQLite", "Offline Architecture"].map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="pt-5 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[var(--text-muted)]">
                  Includes product screenshot &amp; architecture breakdown
                </span>

                <Link
                  href={article.path}
                  className="btn-primary text-xs sm:text-sm py-2.5 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
