"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, Mail, ExternalLink, GraduationCap, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const CANDIDATE_PORTRAITS = [
  "/images/profile.jpg",
  "/images/profile.jfif",
  "/images/profile.png",
  "/images/profile.jpeg",
  "/images/profile.webp",
  "/images/profile.JPG",
  "/images/profile.PNG",
  "/images/profile.JPEG",
];

export function Introduction() {
  const { personal, experience } = portfolioData;
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (candidateIndex < CANDIDATE_PORTRAITS.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setImageError(true);
    }
  };

  return (
    <section
      id="intro"
      aria-label="Introduction"
      className="relative overflow-hidden"
    >
      {/* Subtle warm gradient background for the hero — sets it apart clearly from the dark header */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(29,78,216,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-16">

          {/* ── Text side ── */}
          <div className="flex-1 min-w-0">
            {/* Context badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)]">
                <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" aria-hidden="true" />
                UCSIT Swat · BS AI — Semester 5
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] border border-blue-200/40 dark:border-blue-900/40">
                <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {experience[0].company} · {experience[0].role}
              </span>
            </div>

            {/* Name — largest heading on the page */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.1] mb-3">
              {personal.name}
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl font-medium text-[var(--accent-blue)] mb-5 leading-snug">
              BS Artificial Intelligence student in Swat
            </p>

            {/* Intro paragraph */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl">
              {personal.intro}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="btn-primary focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                View my projects
                <ArrowDown className="w-4 h-4 motion-safe:animate-bounce" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <Mail className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                Email me
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                LinkedIn
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ── Portrait side ── */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end shrink-0">
            {!imageError ? (
              <div className="relative rounded-full overflow-hidden border-2 border-[var(--border-color)] shadow-xl aspect-square w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] xl:w-[360px] xl:h-[360px] shrink-0 bg-white">
                <Image
                  src={CANDIDATE_PORTRAITS[candidateIndex]}
                  alt={personal.portraitAlt}
                  width={1200}
                  height={1200}
                  priority
                  unoptimized
                  className="w-full h-full object-cover object-[50%_25%]"
                  onError={handleImageError}
                />
              </div>
            ) : (
              /* Polished fallback when portrait hasn't loaded */
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] xl:w-[360px] xl:h-[360px] rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 flex flex-col items-center justify-center text-center shadow-sm aspect-square">
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-badge-bg)] flex items-center justify-center font-bold text-xl text-[var(--accent-blue)] mb-2">
                  MS
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--accent-blue)] uppercase tracking-wider mb-0.5">Portfolio</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">{personal.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">Swat, Pakistan</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="border-b border-[var(--divider)]" />
    </section>
  );
}
