"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

interface ArticleImageProps {
  src: string;
  alt: string;
  caption: string;
}

export function ArticleImage({ src, alt, caption }: ArticleImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 10);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (hasError) {
    return null; // Work cleanly as text alone if image is not yet available
  }

  return (
    <figure className="my-8">
      <div className="relative group rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-elevated)]">
        <button
          type="button"
          onClick={openModal}
          aria-label={`Enlarge image: ${caption}`}
          className="w-full block text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-xl"
        >
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={857}
            className="w-full h-auto object-cover aspect-[1600/857]"
            onError={() => setHasError(true)}
          />
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-black/75 hover:bg-black/90 backdrop-blur-sm transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100 group-focus-within:opacity-100 motion-safe:transition-opacity pointer-events-none shadow">
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Enlarge screenshot</span>
          </div>
        </button>
      </div>
      <figcaption className="mt-3 text-center text-xs text-[var(--text-muted)] italic">
        {caption}
      </figcaption>

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged screenshot: ${caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative max-w-5xl w-full bg-[var(--bg-surface)] rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <span className="font-semibold text-sm text-[var(--text-primary)]">
                {caption}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                autoFocus
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-2 sm:p-4 max-h-[80vh] overflow-y-auto">
              <Image
                src={src}
                alt={alt}
                width={1600}
                height={857}
                className="w-full h-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
