import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center px-6 bg-ink-50">
      <div className="text-center max-w-md">
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-brand-600">
          Error · 404
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink-900">
          Page not found
        </h1>
        <p className="mt-3 text-ink-700">
          The page you are looking for has moved or no longer exists.
        </p>
        <Link
          href="/"
          className="inline-flex mt-6 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 transition cursor-pointer shadow-glow-brand"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
