"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  HardDrive,
  UserCheck,
  Maximize2,
  X,
  Layers,
  Database,
  Monitor,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function FeaturedProject() {
  const project = portfolioData.projects.find((p) => p.featured)!;
  const [imgError, setImgError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => { triggerRef.current?.focus(); }, 10);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  return (
    <section
      id="projects"
      aria-labelledby="featured-heading"
      className="py-16 sm:py-20 border-b border-[var(--divider)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label + heading */}
        <div className="mb-10">
          <span className="section-chip mb-3 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)]" aria-hidden="true" />
            Featured Project
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="featured-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {project.title}
            </h2>
            <Link
              href={project.storyUrl || "/writing/building-my-pharmacy-management-system"}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-blue)] hover:text-[var(--accent-blue-hover)] transition-colors group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-sm"
            >
              Read full story
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Wide screenshot-led layout */}
        <div className="card overflow-hidden shadow-sm">

          {/* ── Screenshot first (largest visual on the card) ── */}
          <div className="relative bg-[var(--bg-elevated)] border-b border-[var(--border-color)]">
            {!imgError && project.image ? (
              <div className="relative group">
                <button
                  type="button"
                  onClick={openModal}
                  aria-label="Enlarge Pharmacy Management System dashboard screenshot"
                  className="w-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)]"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt || "Pharmacy Management System screenshot"}
                    width={1600}
                    height={857}
                    priority
                    className="w-full h-auto object-cover aspect-[1600/857]"
                    onError={() => setImgError(true)}
                  />
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-black/75 hover:bg-black/90 backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 motion-safe:transition-opacity pointer-events-none shadow">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Enlarge screenshot
                  </div>
                </button>
              </div>
            ) : (
              /* Architecture fallback when screenshot not yet present */
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-blue)] uppercase tracking-widest mb-5">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  Architecture
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    ["Frontend UI", "Next.js & TypeScript"],
                    ["Desktop Shell", "Tauri Runtime"],
                    ["Local Database", "SQLite + Auto-Backup"],
                    ["Security", "License-Based"],
                  ].map(([label, val]) => (
                    <div key={label} className="p-4 rounded-xl bg-[var(--bg-page)] border border-[var(--border-color)]">
                      <span className="font-semibold text-[var(--text-primary)] text-xs block mb-1">{label}</span>
                      <span className="text-[var(--text-muted)] text-xs">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Description + Feature pillars ── */}
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-3xl">
              {project.tagline}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                {
                  Icon: Monitor,
                  title: "Everyday Shop Records",
                  body: "Point-of-sale, customer ledger, supplier bills, and counter expenses — all offline.",
                },
                {
                  Icon: Database,
                  title: "Medicine & Inventory",
                  body: "Tracks medicines, purchases, suppliers, and pricing in an embedded SQLite database.",
                },
                {
                  Icon: HardDrive,
                  title: "Reports & Backups",
                  body: "Dashboard analytics, business reports, and automated local data backups.",
                },
              ].map(({ Icon, title, body }) => (
                <div
                  key={title}
                  className="p-5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)]"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-badge-bg)] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{title}</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>

            {/* Role + outcome + stack */}
            <div className="pt-6 border-t border-[var(--border-color)] flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-[var(--text-primary)]">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent-blue)] shrink-0" aria-hidden="true" />
                  <span className="font-medium">{project.role}</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{project.outcome}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-6 pt-5 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-muted)]">
                License-based · Private source repository
              </span>
              <Link
                href={project.storyUrl || "/writing/building-my-pharmacy-management-system"}
                className="btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2"
              >
                Read project story
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Lightbox Modal ── */}
      {isModalOpen && project.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged screenshot of Pharmacy Management System"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative max-w-5xl w-full bg-[var(--bg-surface)] rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <span className="font-semibold text-sm text-[var(--text-primary)]">
                {project.title} — Dashboard Screenshot
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                autoFocus
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-2 sm:p-4 max-h-[80vh] overflow-y-auto">
              <Image
                src={project.image}
                alt={project.imageAlt || "Screenshot"}
                width={1600}
                height={857}
                className="w-full h-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
