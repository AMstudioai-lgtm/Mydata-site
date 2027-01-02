import Reveal from "@/lib/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Créez une database",
    body: "Menu latéral, bouton +, ou « Créer une database » depuis l'écran vide.",
  },
  {
    n: "02",
    title: "Définissez vos colonnes",
    body: "Texte, nombre (libre, $, %), date ou sélection colorée. Réorganisez-les ou triez-les à tout moment.",
  },
  {
    n: "03",
    title: "Remplissez et explorez",
    body: "Bouton « + Ligne », sélecteur de date, recherche plein-texte et fiches détaillées avec images et notes.",
  },
];

export default function GettingStarted() {
  return (
    <section
      id="prise-en-main"
      aria-label="Prise en main"
      className="bg-panel"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <h2 className="max-w-xl text-3xl font-bold tracking-tighter text-ink md:text-5xl">
            En route en trois gestes.
          </h2>
        </Reveal>
        <ol className="mt-10 space-y-2">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className={`rounded-none p-6 ${
                i % 2 === 0 ? "bg-surface" : "bg-void"
              }`}
            >
              <Reveal className="grid grid-cols-12 gap-4" index={i}>
                <span className="col-span-3 font-mono font-bold tabular-nums text-accent md:col-span-2 md:text-lg">
                  {s.n}
                </span>
                <div className="col-span-9 md:col-span-10">
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-ink2">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
