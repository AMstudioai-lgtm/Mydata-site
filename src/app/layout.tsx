import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { OG_LOGO_URL } from "@/lib/links";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mydata — Bases de données locales (Android & Web)",
  description:
    "Mydata crée des tableaux personnalisés qui fonctionnent sans internet. Application Android disponible, version web en cours de développement (bientôt disponible) avec sauvegarde ZIP et agent d'analyse.",
  keywords: [
    "Mydata",
    "base de données locale",
    "tableaux personnalisés",
    "application hors-ligne",
    "offline-first",
    "Android",
    "application web",
    "APK Android",
  ],
  authors: [{ name: "Mydata" }],
  openGraph: {
    title: "Mydata — Bases de données locales (Android & Web)",
    description:
      "Des tableaux personnalisés qui fonctionnent sans internet. Android disponible, application web en cours de développement et bientôt disponible.",
    type: "website",
    locale: "fr_FR",
    images: [{ url: OG_LOGO_URL, width: 512, height: 512, alt: "Logo Mydata" }],
  },
  twitter: {
    card: "summary",
    title: "Mydata — Bases de données locales (Android & Web)",
    description:
      "Des tableaux personnalisés qui fonctionnent sans internet. Android disponible, application web en cours de développement et bientôt disponible.",
    images: [OG_LOGO_URL],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://amstudioai-lgtm.github.io/Mydata-site/",
  },
};

export const viewport: Viewport = {
  themeColor: "#22282B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.className} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full bg-void text-ink antialiased">
        <noscript>
          <style>{".reveal{opacity:1 !important;transform:none !important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
