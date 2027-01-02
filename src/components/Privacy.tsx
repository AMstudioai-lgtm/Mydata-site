const CLAIMS = [
  {
    t: "Aucun tracker",
    d: "Pas d'analytique, pas de publicité, pas de pixels. Ce site ne pose aucun cookie.",
  },
  {
    t: "Sans compte obligatoire",
    d: "La création et la gestion de vos tables fonctionnent entièrement en local. La connexion Google sert uniquement à synchroniser et à utiliser l'agent d'analyse.",
  },
  {
    t: "Données isolées par compte",
    d: "Chaque compte retrouve uniquement ses propres données. Vous gardez le contrôle avec l'export ZIP et la synchronisation à la demande ou automatique.",
  },
];

export default function Privacy() {
  return (
    <section
      id="confidentialite"
      aria-label="Confidentialité"
      className="bg-void"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h2 className="max-w-xl text-3xl font-bold tracking-tighter text-ink md:text-5xl">
          Privé par construction.
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
          {CLAIMS.map((c) => (
            <article key={c.t} className="rounded-none bg-panel p-6 md:p-8">
              <h3 className="text-xl font-bold tracking-tight text-ink">
                {c.t}
              </h3>
              <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-ink2">
                {c.d}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
