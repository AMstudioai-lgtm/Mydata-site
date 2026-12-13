import Reveal from "@/lib/Reveal";

const POINTS = [
  "Créez un compte depuis les paramètres de l'application.",
  "Appuyez sur « Synchroniser maintenant » pour envoyer vos tables en ligne.",
  "Reconnectez-vous sur un autre appareil pour tout récupérer, images comprises.",
];

export default function Sync() {
  return (
    <section
      id="synchronisation"
      aria-label="Synchronisation"
      className="bg-panel"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <div className="md:col-span-7">
          <Reveal>
            <h2 className="max-w-xl text-3xl font-bold tracking-tighter text-ink md:text-5xl">
              Vos données vous suivent, si vous le décidez.
            </h2>
          </Reveal>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink2">
            La synchronisation n&apos;envoie que les modifications. En cas de
            conflit, la version la plus récente gagne. Chaque compte reste
            isolé des autres.
          </p>
        </div>
        <ol className="space-y-2 md:col-span-5">
          {POINTS.map((p, i) => (
            <li
              key={p}
              className={`rounded-none p-4 text-sm leading-relaxed text-ink2 ${
                i % 2 === 0 ? "bg-surface" : "bg-void"
              }`}
            >
              <Reveal className="flex" index={i}>
                <span className="mr-3 font-mono font-bold tabular-nums text-accent">
                  {i + 1}.
                </span>
                <span className="max-w-[52ch]">{p}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
