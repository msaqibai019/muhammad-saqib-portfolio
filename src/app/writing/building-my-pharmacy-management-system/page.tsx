import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Layers } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleImage } from "@/components/ArticleImage";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "How I Built My Offline Pharmacy Management System — Muhammad Saqib",
  description:
    "A first-person case study by Muhammad Saqib on developing an offline desktop pharmacy management application with Next.js, Tauri, and SQLite.",
};

export default function PharmacyArticlePage() {
  const { personal, article } = portfolioData;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200">
      <Header activeOverride="/#writing" />

      <main className="flex-1 py-10 sm:py-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Prominent Back Navigation Link */}
          <div className="mb-8">
            <Link
              href={article.backHref}
              className="btn-secondary text-xs sm:text-sm py-2 px-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <ArrowLeft
                className="w-4 h-4 text-[var(--accent-blue)] transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Back to projects</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-10 pb-8 border-b border-[var(--divider)]">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="section-chip">Case Study</span>
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Offline Desktop Software
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15] mb-6">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-primary)]">
                {personal.name}
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                3 min read
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Next.js · Tauri · SQLite
              </span>
            </div>
          </header>

          {/* Article Body */}
          <div className="max-w-none text-base sm:text-lg leading-[1.75] text-[var(--text-secondary)] space-y-8">
            {/* Opening Intro */}
            <p className="text-lg sm:text-xl text-[var(--text-primary)] font-normal leading-relaxed">
              {article.sections[0].content}
            </p>

            {/* Section 1: Building the application */}
            <section aria-labelledby="section-building" className="pt-2 space-y-5">
              <h2
                id="section-building"
                className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight"
              >
                {article.sections[1].heading}
              </h2>
              <p>{article.sections[1].content}</p>

              {/* Technical Summary Highlight */}
              <div className="card p-5 sm:p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-blue)] block mb-3">
                  Technical Architecture
                </span>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[var(--text-primary)]">Frontend:</strong>{" "}
                      Next.js and TypeScript providing a clean counter interface.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[var(--text-primary)]">Desktop Layer:</strong>{" "}
                      Tauri desktop shell for offline native execution.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[var(--text-primary)]">Data Storage:</strong>{" "}
                      Embedded SQLite database with automatic local backups.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[var(--text-primary)]">Access Control:</strong>{" "}
                      License-based system for shop operations.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Product Screenshot Slot (Graceful fallback to text-only if missing) */}
            <ArticleImage
              src="/images/pharmacy-dashboard.png"
              alt="Pharmacy Management System Dashboard"
              caption="Pharmacy Management System interface: managing inventory and sales records offline"
            />

            {/* Section 2: A look inside the software */}
            <section aria-labelledby="section-inside" className="pt-2 space-y-4">
              <h2
                id="section-inside"
                className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight"
              >
                {article.sections[2].heading}
              </h2>
              <p>{article.sections[2].content}</p>
            </section>

            {/* Section 3: Testing it with a pharmacy owner */}
            <section aria-labelledby="section-testing" className="pt-2 space-y-4">
              <h2
                id="section-testing"
                className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight"
              >
                {article.sections[3].heading}
              </h2>
              <p>{article.sections[3].content}</p>
            </section>
          </div>

          {/* Article Footer / Back to Projects Action */}
          <div className="mt-14 pt-8 border-t border-[var(--divider)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              href={article.backHref}
              className="btn-primary text-xs sm:text-sm py-2.5 px-5 self-start sm:self-auto group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Back to projects</span>
            </Link>

            <span className="text-xs text-[var(--text-muted)]">
              Written by {personal.name} · {personal.location}
            </span>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
