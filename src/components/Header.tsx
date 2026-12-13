"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { RELEASES_URL, SITE_BASE } from "@/lib/links";

const LINKS = [
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#prise-en-main", label: "Prise en main" },
  { href: "#synchronisation", label: "Synchronisation" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-panel shadow-lg shadow-black/20">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8">
        <Link href="#haut" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-[10px] bg-void">
            <Image
              src={`${SITE_BASE}/logo.png`}
              alt="Logo Mydata"
              width={26}
              height={26}
              priority
            />
          </span>
          <span className="text-lg font-bold tracking-tight text-ink">
            Mydata
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-8 md:flex"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink2 transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={RELEASES_URL}
            className="rounded-none bg-accent px-5 py-2.5 text-sm font-bold text-void transition-opacity hover:opacity-90 active:translate-y-px"
          >
            Télécharger
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="p-3 md:hidden">
          <nav
            aria-label="Navigation mobile"
            className="flex flex-col gap-1 rounded-[24px] bg-drawer p-3 shadow-2xl"
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-[12px] px-3.5 py-3 text-base font-medium text-ink2 transition-colors hover:bg-active hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={RELEASES_URL}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-none bg-accent px-5 py-3 text-center text-base font-bold text-void transition-opacity hover:opacity-90"
            >
              Télécharger
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
