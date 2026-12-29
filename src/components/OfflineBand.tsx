const STATS: Array<[string, string]> = [
  ["100 %", "hors-ligne"],
  ["4", "types de colonnes"],
  ["ZIP", "export / import local"],
  ["0", "compte obligatoire"],
];

export default function OfflineBand() {
  return (
    <section aria-label="Hors-ligne" className="bg-panel">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <p className="max-w-4xl text-2xl font-bold leading-snug tracking-tight text-ink md:text-4xl">
          Tout est enregistré localement sur votre appareil. Aucune donnée ne
          part sur internet sans que vous ne vous connectiez.
        </p>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink2">
          Mydata s&apos;ouvre et fonctionne entièrement hors connexion, sur
          téléphone comme dans le navigateur. La synchronisation et l&apos;agent
          d&apos;analyse ne s&apos;activent qu&apos;une fois connecté avec
          Google.
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {STATS.map(([v, l]) => (
            <div key={l} className="flex flex-col rounded-none bg-surface p-6">
              <dd className="font-mono text-3xl font-bold tabular-nums tracking-tight text-ink">
                {v}
              </dd>
              <dt className="mt-1 text-sm text-ink2">{l}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
