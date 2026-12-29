import { RELEASES_URL, REPO_URL } from "@/lib/links";
import Mockup from "./Mockup";

export default function Hero() {
  return (
    <section id="haut" className="bg-void pt-16 md:pt-[72px]">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-none bg-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink2 sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 bg-pos" aria-hidden />
            <span>Android disponible · App web bientôt</span>
          </p>
          <h1 className="text-balance text-4xl font-bold leading-none tracking-tighter text-ink md:text-6xl">
            Vos bases de données, en local.
          </h1>
          <p className="mx-auto mt-5 max-w-[58ch] text-balance text-base leading-relaxed text-ink2">
            Mydata crée des tableaux personnalisés qui fonctionnent sans
            internet. Vos données restent sur votre appareil — sur Android dès
            aujourd&apos;hui, et bientôt sur le web.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={RELEASES_URL}
              className="rounded-none bg-accent px-6 py-3 text-sm font-bold text-void transition-opacity hover:opacity-90 active:translate-y-px"
            >
              Télécharger l&apos;APK
            </a>
            <a
              href={REPO_URL}
              className="rounded-none bg-surface px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-active active:translate-y-px"
            >
              Code source
            </a>
          </div>
          <p className="mt-4 text-xs text-ink3">
            L&apos;application web est en cours de développement et sera bientôt
            disponible.
          </p>
        </div>

        <div className="mt-12 md:mt-14">
          <Mockup />
        </div>
      </div>
    </section>
  );
}
