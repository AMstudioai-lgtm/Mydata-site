import Reveal from "@/lib/Reveal";
import { RELEASES_URL } from "@/lib/links";

const STEPS = [
  {
    n: "01",
    title: "Téléchargez l'APK",
    body: (
      <>
        Un seul fichier, servi par les &nbsp;
        <a
          href={RELEASES_URL}
          className="text-accent underline decoration-ink3 underline-offset-4 transition-colors hover:text-ink"
        >
          Versions GitHub
        </a>
        &nbsp;du dépôt officiel.
      </>
    ),
  },
  {
    n: "02",
    title: "Autorisez l'installation",
    body: (
      <>
        Android bloque les apps hors Play Store : acceptez les sources
        inconnues pour votre navigateur dans{" "}
        <kbd>Paramètres</kbd> → <kbd>Applications</kbd>, puis confirmez.
      </>
    ),
  },
  {
    n: "03",
    title: "Ouvrez Mydata",
    body: (
      <>
        Depuis la version 1.2.0, chaque mise à jour s&apos;installe
        par-dessus, sans désinstallation. Pas de compte à créer.
      </>
    ),
  },
];

export default function Download() {
  return (
    <section
      id="installation"
      aria-label="Téléchargement"
      className="bg-void"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tighter text-ink md:text-5xl">
          Installez Mydata en une minute.
        </h2>

        <div className="mt-8">
          <Reveal>
            <a
              href={RELEASES_URL}
              className="inline-block rounded-none bg-accent px-8 py-4 text-base font-bold text-void transition-opacity hover:opacity-90 active:translate-y-px"
            >
              Télécharger la dernière version
            </a>
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.n} className="rounded-none bg-panel">
              <Reveal index={i}>
                <article className="h-full p-6 md:p-8">
                  <span className="font-mono text-sm font-bold tabular-nums text-accent">
                    {s.n}
                  </span>
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-ink2">
                    {s.body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-[65ch] text-xs leading-relaxed text-ink3">
          La désinstallation complète efface les données locales : exportez un
          ZIP ou synchronisez votre compte avant toute réinstallation. Si vous
          veniez de la 1.1.1 ou plus ancienne, une unique désinstallation est
          nécessaire (la clé de signature a changé), puis les mises à jour
          suivantes s&apos;enchaînent normalement.
        </p>

        <Reveal className="mt-10 rounded-none bg-panel p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink3">
                Bientôt disponible
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-ink">
                Application web Mydata
              </h3>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink2">
                La version web est en cours de développement et sera bientôt
                déployée sur GitHub Pages. Elle réunit les tableaux hors-ligne
                dans le navigateur, l&apos;export/import ZIP compatible avec
                Android, la synchronisation cloud optionnelle et un agent
                d&apos;analyse IA de vos databases.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center self-start rounded-none bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink2 md:self-center">
              En cours de développement
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
