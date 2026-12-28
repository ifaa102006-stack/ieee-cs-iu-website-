import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-navy bg-tech-grid-dark text-white flex flex-col items-center justify-center px-6 text-center">
      <img
        src="/brand/ieee-cs-iu-logo-navy.png"
        alt="IEEE Computer Society — Isra University"
        width={220}
        height={90}
        className="h-16 w-auto object-contain mb-8"
      />
      <span className="rounded-full bg-yellow px-3.5 py-1 text-xs font-bold text-navy uppercase tracking-wider mb-4">
        404
      </span>
      <h1 className="font-display text-3xl sm:text-4xl text-white">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-white/80 max-w-md">
        The requested page could not be found. Return to the IEEE Computer Society — Al-Isra University portal in English or Arabic.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/en/"
          className="rounded-lg bg-yellow px-5 py-2.5 text-sm font-bold text-navy hover:bg-yellow-hover transition-colors"
        >
          Go to English Home
        </Link>
        <Link
          href="/ar/"
          className="rounded-lg border border-sky/50 bg-navy-deep px-5 py-2.5 text-sm font-bold text-white hover:border-yellow hover:text-yellow transition-colors"
        >
          الانتقال إلى الرئيسية
        </Link>
      </div>
    </main>
  );
}
