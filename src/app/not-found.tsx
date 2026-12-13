import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-void px-4 text-center">
      <p className="font-mono text-sm tabular-nums text-ink3">
        404 — page introuvable
      </p>
      <h1 className="mt-4 max-w-md text-3xl font-bold tracking-tighter text-ink md:text-5xl">
        Cette page n&apos;existe pas.
      </h1>
      <Link
        href="/"
        className="mt-8 rounded-none bg-accent px-6 py-3 text-sm font-bold text-void transition-opacity hover:opacity-90 active:translate-y-px"
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
