import { RELEASES_URL, REPO_URL } from "@/lib/links";
import Mockup from "./Mockup";

export default function Hero() {
  return (
    <section id="haut" className="bg-void pt-16 md:pt-[72px]">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold leading-none tracking-tighter text-ink md:text-6xl">
            Vos bases de données, sur votre téléphone.
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-ink2">
            Mydata crée des tableaux personnalisés qui fonctionnent sans
            internet. Vos données restent sur votre appareil.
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
        </div>

        <div className="mt-12 md:mt-14">
          <Mockup />
        </div>
      </div>
    </section>
  );
}
