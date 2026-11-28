"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ExternalLink, Maximize2, X, Globe } from "lucide-react";
import { portfolioData, Project } from "@/data/portfolio";

export function OtherProjects() {
  const otherProjects = portfolioData.projects.filter((p) => !p.featured);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (project: Project, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setActiveProject(project);
  };

  const closeModal = () => {
    setActiveProject(null);
    setTimeout(() => { triggerRef.current?.focus(); }, 10);
  };

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  return (
    <section
      aria-labelledby="other-projects-heading"
      className="py-16 sm:py-20 border-b border-[var(--divider)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="section-chip mb-3 inline-flex">Web &amp; AI Deployments</span>
          <h2
            id="other-projects-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            More Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherProjects.map((project) => (
            <div
              key={project.id}
              className="card flex flex-col shadow-sm hover:border-[var(--accent-blue)]/50 transition-colors duration-200"
            >
              {/* Screenshot or clean preview frame */}
              {project.image ? (
                <div className="relative group shrink-0 overflow-hidden rounded-t-2xl bg-[var(--bg-elevated)] border-b border-[var(--border-color)]">
                  <button
                    type="button"
                    onClick={(e) => openModal(project, e)}
                    aria-label={`Enlarge screenshot of ${project.title}`}
                    className="w-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt || `${project.title} screenshot`}
                      width={1600}
                      height={800}
                      className="w-full h-auto object-cover aspect-[2/1]"
                    />
                    <div className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-white bg-black/75 hover:bg-black/90 backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 motion-safe:transition-opacity pointer-events-none">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      Enlarge
                    </div>
                  </button>
                </div>
              ) : (
                <div className="shrink-0 overflow-hidden rounded-t-2xl bg-[var(--bg-elevated)] border-b border-[var(--border-color)] aspect-[2/1] flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-11 h-11 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-center justify-center mb-2.5 shadow-sm">
                    <Globe className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {project.title}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    Static Web Project · Vercel
                  </span>
                </div>
              )}

              {/* Card body */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-blue)]">
                    {project.stack[0]}
                  </span>
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      Live Demo
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-[var(--text-primary)] mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Stack tags */}
                <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-[var(--border-color)]">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-xs py-2.5 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    Open live demo
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="py-2.5 px-3 rounded-lg text-xs font-medium text-[var(--text-muted)] bg-[var(--bg-elevated)] text-center border border-[var(--border-color)]">
                    Deployed on Vercel · URL coming soon
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Lightbox Modal ── */}
      {activeProject?.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged screenshot of ${activeProject.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative max-w-5xl w-full bg-[var(--bg-surface)] rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <span className="font-semibold text-sm text-[var(--text-primary)]">
                {activeProject.title}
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
                src={activeProject.image}
                alt={activeProject.imageAlt || `${activeProject.title} screenshot`}
                width={1600}
                height={800}
                className="w-full h-auto rounded-lg object-contain"
              />
            </div>
            {activeProject.liveUrl && (
              <div className="p-3 bg-[var(--bg-elevated)] border-t border-[var(--border-color)] flex justify-end">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)] hover:text-[var(--accent-blue-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-sm"
                >
                  Visit demo on Hugging Face
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
