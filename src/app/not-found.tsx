import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-[var(--accent-blue)]">404</h1>
        <h2 className="text-xl font-bold">Page Not Found</h2>
        <p className="text-sm text-[var(--text-secondary)]">
          The requested page could not be found. Please check the URL or return to the home page.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

