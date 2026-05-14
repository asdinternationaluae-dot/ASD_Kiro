import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center px-6">
      <div className="text-center max-w-md">
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/70">
          Error · 404
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-slate-300/80">
          The page you are looking for has moved or no longer exists.
        </p>
        <Link
          href="/"
          className="inline-flex mt-6 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-gradient-to-r from-cyan-300 to-mint-300 text-ink-900 hover:brightness-110 transition cursor-pointer"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
