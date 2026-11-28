import { Briefcase, Code2, Monitor, BrainCircuit } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function SkillsExperience() {
  const { experience, skills } = portfolioData;

  const skillIcons = [
    <Code2 key="code" className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />,
    <Monitor key="desktop" className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />,
    <BrainCircuit key="ai" className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />,
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-20 border-b border-[var(--divider)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <span className="section-chip mb-3 inline-flex">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            Skills &amp; Experience
          </span>
          <h2
            id="skills-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
          >
            Practical Capabilities &amp; Current Role
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Skills backed strictly by completed software implementations, alongside active professional internship experience.
          </p>
        </div>

        {/* Current Internship Highlight */}
        <div className="card p-6 sm:p-8 mb-10 shadow-sm border-l-4 border-l-[var(--accent-blue)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-blue)]">
                {experience[0].type}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
                {experience[0].role} · {experience[0].company}
              </h3>
            </div>
            <span className="inline-flex items-center self-start px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] border border-blue-200/50 dark:border-blue-900/50 shrink-0">
              {experience[0].period}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {experience[0].description}
          </p>
        </div>

        {/* 3 Skill Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {skills.map((skill, index) => (
            <div
              key={skill.title}
              className="card flex flex-col justify-between p-6 shadow-sm"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-badge-bg)] flex items-center justify-center mb-4">
                  {skillIcons[index]}
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {skill.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-color)]">
                <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1">
                  Demonstrated by
                </span>
                <p className="text-xs font-medium text-[var(--text-primary)] leading-relaxed">
                  {skill.example}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
