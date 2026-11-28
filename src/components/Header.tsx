"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { portfolioData } from "@/data/portfolio";

const SECTION_IDS = ["projects", "about", "writing", "contact"];

export function Header({ activeOverride }: { activeOverride?: string }) {
  const { personal, navigation } = portfolioData;
  const primaryLinks = navigation.filter((item) => item.label !== "Contact");

  const pathname = usePathname();
  const isHome = pathname === "/";

  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const updateActiveOnScroll = useCallback(() => {
    if (!isHome) return;

    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // If scrolled near the very bottom of the page, highlight Contact
    if (scrollY + viewportHeight >= docHeight - 48) {
      setActiveSection("#contact");
      return;
    }

    // Find the section closest to the upper-middle of the viewport
    const triggerOffset = 140;
    let current = "";

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerOffset) {
        current = `#${id}`;
      }
    }

    setActiveSection(current);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return;
    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("resize", updateActiveOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("resize", updateActiveOnScroll);
    };
  }, [isHome, updateActiveOnScroll]);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    function handleClick(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  // Close menu on Escape key and return focus to trigger
  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  function isActive(href: string) {
    if (activeOverride) return href === activeOverride;
    if (!isHome) return false;
    const hash = href.includes("#") ? `#${href.split("#")[1]}` : "";
    return activeSection === hash;
  }

  function handleNavClick(href: string) {
    if (isHome && href.includes("#")) {
      setActiveSection(`#${href.split("#")[1]}`);
    }
    setMenuOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-40 w-full border-b transition-colors duration-200"
      style={{
        backgroundColor: "var(--header-bg)",
        borderColor: "var(--header-border)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[var(--header-text)] hover:text-[var(--header-active)] transition-colors rounded-md shrink-0 group"
          onClick={() => {
            setMenuOpen(false);
            if (isHome) setActiveSection("");
          }}
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="w-8 h-8 shrink-0 rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-105"
          >
            <defs>
              <linearGradient
                id="header-brand-bg"
                x1="0"
                y1="0"
                x2="32"
                y2="32"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <rect
              x="0.5"
              y="0.5"
              width="31"
              height="31"
              rx="8"
              fill="url(#header-brand-bg)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />
            <path
              d="M6.5 22V10L11 16L15.5 10V22"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M25 11.6C24.4 10.4 23.2 10 21.8 10C19.8 10 18.6 11.2 18.6 12.8C18.6 14.5 20 15.3 22 15.9C24.2 16.5 25.4 17.4 25.4 19.2C25.4 20.9 24 22 21.8 22C20.2 22 19 21.4 18.4 20.3"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{personal.name}</span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {primaryLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative px-3 py-1.5 rounded-md text-sm transition-colors",
                  active
                    ? "nav-active text-[var(--header-active)] font-semibold"
                    : "font-medium text-[var(--header-muted)] hover:text-[var(--header-text)] hover:bg-[var(--header-hover-bg)]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Contact button — prominent */}
          <Link
            href="/#contact"
            onClick={() => handleNavClick("/#contact")}
            aria-current={isActive("/#contact") ? "page" : undefined}
            className={[
              "ml-3 px-4 py-1.5 rounded-lg text-sm font-semibold border transition-colors",
              isActive("/#contact")
                ? "bg-[var(--header-active)] border-[var(--header-active)] text-[#0F172A]"
                : "bg-[var(--btn-primary-bg)] border-[var(--btn-primary-bg)] text-white hover:bg-[var(--btn-primary-hover)] hover:border-[var(--btn-primary-hover)]",
            ].join(" ")}
          >
            Contact
          </Link>
        </nav>

        {/* Right side: Theme toggle + mobile burger */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Mobile burger */}
          <button
            ref={triggerRef}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--header-border)] bg-[var(--header-hover-bg)] text-[var(--header-text)] hover:bg-white/10 transition-colors"
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          ref={menuRef}
          className="md:hidden border-t"
          style={{
            backgroundColor: "var(--header-bg)",
            borderColor: "var(--header-border)",
          }}
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1"
          >
            {primaryLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between",
                    active
                      ? "text-[var(--header-active)] bg-[var(--header-hover-bg)] font-semibold border-l-2 border-[var(--header-active)]"
                      : "font-medium text-[var(--header-muted)] hover:text-[var(--header-text)] hover:bg-[var(--header-hover-bg)]",
                  ].join(" ")}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/#contact"
              onClick={() => handleNavClick("/#contact")}
              aria-current={isActive("/#contact") ? "page" : undefined}
              className={[
                "mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors",
                isActive("/#contact")
                  ? "bg-[var(--header-active)] text-[#0F172A]"
                  : "bg-[var(--btn-primary-bg)] text-white hover:bg-[var(--btn-primary-hover)]",
              ].join(" ")}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
