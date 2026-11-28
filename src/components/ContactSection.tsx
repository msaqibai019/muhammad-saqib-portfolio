import { Mail, ExternalLink, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const { personal } = portfolioData;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <span className="section-chip mb-3 inline-flex">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Contact
            </span>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
            >
              Get in Touch
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Available for discussions regarding software engineering, web development opportunities, and project collaboration. Reach out directly via email or connect on LinkedIn.
            </p>
          </div>

          {/* Right Column: Contact Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Email Card */}
            <div className="card p-6 shadow-sm flex flex-col justify-between gap-5">
              <div>
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1.5">
                  Public Email
                </span>
                <p className="text-sm sm:text-base font-mono font-medium text-[var(--text-primary)] break-all select-all">
                  {personal.email}
                </p>
              </div>
              <a
                href={`mailto:${personal.email}`}
                className="btn-primary w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email me</span>
              </a>
            </div>

            {/* LinkedIn Card */}
            <div className="card p-6 shadow-sm flex flex-col justify-between gap-5">
              <div>
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1.5">
                  Professional Profile
                </span>
                <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                  {personal.name} on LinkedIn
                </p>
              </div>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <span>Open LinkedIn</span>
                <ExternalLink className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
