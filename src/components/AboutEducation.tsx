import { GraduationCap, BookOpen, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function AboutEducation() {
  const { personal, education } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 border-b border-[var(--divider)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <span className="section-chip mb-3 inline-flex">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              About &amp; Education
            </span>
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-5"
            >
              Background &amp; Academic Journey
            </h2>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              {personal.about}
            </p>

            <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
              <MapPin className="w-4 h-4 text-[var(--accent-blue)] shrink-0" aria-hidden="true" />
              <span>Based in {personal.location}</span>
            </div>
          </div>

          {/* Education Credential Card */}
          <div className="lg:col-span-5">
            <div className="card p-6 sm:p-8 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-bold text-[var(--accent-blue)] uppercase tracking-wider">
                    Degree Program
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1 leading-snug">
                    {education.degree}
                  </h3>
                </div>
                <span className="inline-flex items-center shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {education.status}
                </span>
              </div>

              <div className="flex items-start gap-2.5 text-sm font-medium text-[var(--text-secondary)] mb-5 pb-5 border-b border-[var(--border-color)]">
                <BookOpen className="w-4 h-4 text-[var(--accent-blue)] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{education.institution}</span>
              </div>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {education.details}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
