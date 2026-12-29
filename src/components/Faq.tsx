const QA: Array<[string, string]> = [
  [
    "L'application web est-elle déjà disponible ?",
    "Pas encore. Elle est actuellement en cours de développement et sera bientôt disponible sur GitHub Pages. Elle proposera le stockage local hors-ligne dans le navigateur, l'export/import ZIP compatible avec Android, la synchronisation optionnelle et un agent d'analyse IA.",
  ],
  [
    "L'APK Android est-il sûr ?",
    "L'application est signée et distribuée uniquement via la page Releases officielle du dépôt GitHub. Le code source est public.",
  ],
  [
    "Je peux mettre à jour sans perdre mes données ?",
    "Oui. Depuis la version 1.2.0, chaque nouvelle version s'installe par-dessus l'ancienne. Antérieures à la 1.1.1, désinstallez une fois (la clé de signature a changé) puis installez la 1.2.0 ou plus récente.",
  ],
  [
    "Mes données partent-elles sur internet ?",
    "Non, tant que vous ne vous connectez pas avec Google. La synchronisation est optionnelle et l'agent d'analyse IA n'est accessible que connecté. En mode hors-ligne, tout reste strictement local.",
  ],
  [
    "Comment sauvegarder mes photos et mes tables ?",
    "La synchronisation cloud sauvegarde vos tables, colonnes et lignes entre vos appareils. Pour une copie complète incluant vos photos locales (ou pour passer entre Android et le web), utilisez l'export/import ZIP dans les Paramètres.",
  ],
  [
    "Une version iPhone ?",
    "Pas d'application native iOS pour le moment. L'application Android est disponible en APK, et la version web bientôt disponible fonctionnera depuis un navigateur.",
  ],
  [
    "Et si je désinstalle l'application ou efface les données du navigateur ?",
    "Les données locales sont effacées. Exportez une sauvegarde ZIP ou synchronisez votre compte au préalable pour pouvoir restaurer vos bases de données.",
  ],
];

export default function Faq() {
  return (
    <section id="faq" aria-label="FAQ" className="bg-panel">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h2 className="max-w-xl text-3xl font-bold tracking-tighter text-ink md:text-5xl">
          Questions fréquentes.
        </h2>
        <div className="mt-10 max-w-4xl space-y-2">
          {QA.map(([q, a], i) => (
            <details
              key={q}
              className={`group rounded-none px-5 ${
                i % 2 === 0 ? "bg-surface" : "bg-void"
              }`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5">
                <span className="text-base font-bold text-ink md:text-lg">
                  {q}
                </span>
                <span
                  aria-hidden
                  className="font-mono text-xl text-ink2 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[65ch] pb-5 text-sm leading-relaxed text-ink2">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
