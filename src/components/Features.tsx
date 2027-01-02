import Reveal from "@/lib/Reveal";

const CELLS = [
  {
    title: "Colonnes sur mesure",
    body: "Texte, nombre (format libre, dollars ou pourcentages), date et sélection avec options colorées (Gain/Long, Perte/Short). Vous définissez chaque table librement.",
    span: "md:col-span-7",
    tint: "bg-panel",
  },
  {
    title: "Totaux automatiques",
    body: "Somme (Σ) et moyenne (moy) calculées en bas de chaque colonne numérique, avec bascule en un clic.",
    span: "md:col-span-5",
    tint: "bg-surface",
  },
  {
    title: "Recherche, tri & réorganisation",
    body: "Recherche plein-texte instantanée, tri cyclique par colonne et déplacement rapide des colonnes (gauche, droite, tout devant ou tout derrière).",
    span: "md:col-span-5",
    tint: "bg-surface",
  },
  {
    title: "Fiches détaillées & corbeille",
    body: "Chaque ligne s'ouvre en pleine page avec images locales, légendes et notes libres. Les tables et lignes supprimées passent par la corbeille pour être restaurées.",
    span: "md:col-span-7",
    tint: "bg-panel",
  },
  {
    title: "Sauvegarde locale ZIP",
    body: "Exportez et importez vos bases au format ZIP (données et images) pour conserver une copie hors de l'appareil. Format compatible entre la version Android et le web.",
    span: "md:col-span-7",
    tint: "bg-panel",
  },
  {
    title: "Agent d'analyse IA",
    body: "Intégré à l'application web (en cours de développement) : interrogez la base de données choisie avec historique local des conversations et suivi de tokens. Connexion Google requise.",
    span: "md:col-span-5",
    tint: "bg-surface",
  },
];

export default function Features() {
  return (
    <section
      id="fonctionnalites"
      aria-label="Fonctionnalités"
      className="bg-void"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <h2 className="max-w-xl text-3xl font-bold tracking-tighter text-ink md:text-5xl">
            Un tableur simple, pensé pour durer.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-12">
          {CELLS.map((c, i) => (
            <Reveal
              key={c.title}
              className={`${c.span} ${c.tint} rounded-none`}
              index={i}
            >
              <article className="h-full p-6 md:p-8">
                <h3 className="text-xl font-bold tracking-tight text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-ink2">
                  {c.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
