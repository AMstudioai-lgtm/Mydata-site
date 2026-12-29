"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  BookOpen,
  Calculator,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Columns3,
  Diamond,
  FileText,
  Menu,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Star,
  Trash2,
  UserCircle,
  X,
} from "lucide-react";
import { SITE_BASE } from "@/lib/links";

type ColType = "PRI" | "TXT" | "NUM" | "DATE" | "SEL";
type NumFormat = "dollar" | "percent";

interface ColumnDef {
  key: string;
  label: string;
  type: ColType;
  numFormat?: NumFormat;
  sortDir?: "desc";
  width: number;
  options?: string[];
}

interface TableRowData {
  id: string;
  values: Record<string, string>;
}

interface DatabaseDef {
  id: string;
  name: string;
  columns: ColumnDef[];
  rows: TableRowData[];
}

const INITIAL_DATABASES: DatabaseDef[] = [
  {
    id: "trading",
    name: "Journal de Trading",
    columns: [
      { key: "actif", label: "Actif", type: "PRI", width: 180 },
      {
        key: "direction",
        label: "Direction",
        type: "SEL",
        width: 150,
        options: ["Long", "Short"],
      },
      {
        key: "resultat",
        label: "Résultat",
        type: "SEL",
        width: 150,
        options: ["Gain", "Perte", "Break-Even"],
      },
      {
        key: "pnl",
        label: "P&L",
        type: "NUM",
        numFormat: "dollar",
        width: 150,
      },
      {
        key: "risque",
        label: "Risque",
        type: "NUM",
        numFormat: "percent",
        width: 150,
      },
      {
        key: "date",
        label: "Date",
        type: "DATE",
        sortDir: "desc",
        width: 150,
      },
    ],
    rows: [
      {
        id: "t1",
        values: {
          actif: "BTC / USDT",
          direction: "Long",
          resultat: "Gain",
          pnl: "640",
          risque: "1.5",
          date: "2026-12-02",
        },
      },
      {
        id: "t2",
        values: {
          actif: "EUR / USD",
          direction: "Short",
          resultat: "Gain",
          pnl: "310",
          risque: "1",
          date: "2026-12-04",
        },
      },
      {
        id: "t3",
        values: {
          actif: "NVDA",
          direction: "Long",
          resultat: "Perte",
          pnl: "-180",
          risque: "1",
          date: "2026-12-06",
        },
      },
      {
        id: "t4",
        values: {
          actif: "XAU / USD",
          direction: "Long",
          resultat: "Gain",
          pnl: "520",
          risque: "1.5",
          date: "2026-12-08",
        },
      },
      {
        id: "t5",
        values: {
          actif: "ETH / USDT",
          direction: "Short",
          resultat: "Break-Even",
          pnl: "0",
          risque: "0.5",
          date: "2026-12-10",
        },
      },
      {
        id: "t6",
        values: {
          actif: "SPX500",
          direction: "Long",
          resultat: "Gain",
          pnl: "430",
          risque: "1",
          date: "2026-12-12",
        },
      },
    ],
  },
  {
    id: "budget",
    name: "Budget Mensuel",
    columns: [
      { key: "poste", label: "Poste", type: "PRI", width: 180 },
      {
        key: "categorie",
        label: "Catégorie",
        type: "SEL",
        width: 150,
        options: ["Fixe", "Variable", "Épargne"],
      },
      {
        key: "montant",
        label: "Montant",
        type: "NUM",
        numFormat: "dollar",
        width: 150,
      },
      {
        key: "part",
        label: "Part",
        type: "NUM",
        numFormat: "percent",
        width: 150,
      },
      { key: "echeance", label: "Échéance", type: "DATE", width: 150 },
    ],
    rows: [
      {
        id: "b1",
        values: {
          poste: "Loyer Studio",
          categorie: "Fixe",
          montant: "950",
          part: "47.5",
          echeance: "2026-12-01",
        },
      },
      {
        id: "b2",
        values: {
          poste: "Courses & Repas",
          categorie: "Variable",
          montant: "380",
          part: "19",
          echeance: "2026-12-07",
        },
      },
      {
        id: "b3",
        values: {
          poste: "ETF S&P 500",
          categorie: "Épargne",
          montant: "450",
          part: "22.5",
          echeance: "2026-12-05",
        },
      },
      {
        id: "b4",
        values: {
          poste: "Abonnements Cloud",
          categorie: "Fixe",
          montant: "70",
          part: "3.5",
          echeance: "2026-12-09",
        },
      },
      {
        id: "b5",
        values: {
          poste: "Transport",
          categorie: "Variable",
          montant: "150",
          part: "7.5",
          echeance: "2026-12-11",
        },
      },
    ],
  },
  {
    id: "pipeline",
    name: "Pipeline Clients",
    columns: [
      { key: "client", label: "Client", type: "PRI", width: 180 },
      {
        key: "statut",
        label: "Statut",
        type: "SEL",
        width: 150,
        options: ["Signé", "Proposition", "Audit"],
      },
      {
        key: "budget",
        label: "Budget",
        type: "NUM",
        numFormat: "dollar",
        width: 150,
      },
      {
        key: "probabilite",
        label: "Probabilité",
        type: "NUM",
        numFormat: "percent",
        width: 150,
      },
      { key: "relance", label: "Relance", type: "DATE", width: 150 },
    ],
    rows: [
      {
        id: "p1",
        values: {
          client: "Studio Horizon",
          statut: "Signé",
          budget: "4200",
          probabilite: "100",
          relance: "2026-12-03",
        },
      },
      {
        id: "p2",
        values: {
          client: "Atelier Nord",
          statut: "Proposition",
          budget: "2800",
          probabilite: "65",
          relance: "2026-12-09",
        },
      },
      {
        id: "p3",
        values: {
          client: "Maison Kora",
          statut: "Audit",
          budget: "1900",
          probabilite: "40",
          relance: "2026-12-14",
        },
      },
      {
        id: "p4",
        values: {
          client: "Veloce Labs",
          statut: "Signé",
          budget: "3500",
          probabilite: "100",
          relance: "2026-12-11",
        },
      },
    ],
  },
];

type PopupState =
  | { kind: "select"; rowId: string; colKey: string }
  | { kind: "date"; rowId: string; colKey: string }
  | null;

function getSelectColorClass(val: string): string {
  if (val === "Gain" || val === "Long") return "text-[#22C55E]";
  if (val === "Perte" || val === "Short") return "text-[#EF4444]";
  if (!val) return "text-[#6F7B81]";
  return "text-[#EAEFF1]";
}

function formatFooterNumber(val: number, fmt?: NumFormat): string {
  const rounded = Number.isInteger(val)
    ? String(val)
    : Number(val.toFixed(2)).toString();
  if (fmt === "dollar") return `$${rounded}`;
  if (fmt === "percent") return `${rounded} %`;
  return rounded;
}

const DEC_2026_DAYS: Array<{ day: number | null; iso?: string }> = [
  { day: null },
  { day: 1, iso: "2026-12-01" },
  { day: 2, iso: "2026-12-02" },
  { day: 3, iso: "2026-12-03" },
  { day: 4, iso: "2026-12-04" },
  { day: 5, iso: "2026-12-05" },
  { day: 6, iso: "2026-12-06" },
  { day: 7, iso: "2026-12-07" },
  { day: 8, iso: "2026-12-08" },
  { day: 9, iso: "2026-12-09" },
  { day: 10, iso: "2026-12-10" },
  { day: 11, iso: "2026-12-11" },
  { day: 12, iso: "2026-12-12" },
  { day: 13, iso: "2026-12-13" },
  { day: 14, iso: "2026-12-14" },
  { day: 15, iso: "2026-12-15" },
  { day: 16, iso: "2026-12-16" },
  { day: 17, iso: "2026-12-17" },
  { day: 18, iso: "2026-12-18" },
  { day: 19, iso: "2026-12-19" },
  { day: 20, iso: "2026-12-20" },
  { day: 21, iso: "2026-12-21" },
  { day: 22, iso: "2026-12-22" },
  { day: 23, iso: "2026-12-23" },
  { day: 24, iso: "2026-12-24" },
  { day: 25, iso: "2026-12-25" },
  { day: 26, iso: "2026-12-26" },
  { day: 27, iso: "2026-12-27" },
  { day: 28, iso: "2026-12-28" },
  { day: 29, iso: "2026-12-29" },
  { day: 30, iso: "2026-12-30" },
  { day: 31, iso: "2026-12-31" },
];

export default function Mockup() {
  const [databases, setDatabases] = useState<DatabaseDef[]>(INITIAL_DATABASES);
  const [activeDbId, setActiveDbId] = useState<string>("trading");
  const [calcMode, setCalcMode] = useState<"sum" | "avg">("sum");
  const [query, setQuery] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [popup, setPopup] = useState<PopupState>({
    kind: "select",
    rowId: "t4",
    colKey: "resultat",
  });

  const activeDb = useMemo(
    () => databases.find((db) => db.id === activeDbId) ?? databases[0],
    [databases, activeDbId],
  );

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeDb.rows;
    return activeDb.rows.filter((row) =>
      Object.values(row.values).some((v) => v.toLowerCase().includes(q)),
    );
  }, [activeDb, query]);

  const updateCell = (rowId: string, colKey: string, nextValue: string) => {
    setDatabases((prev) =>
      prev.map((db) =>
        db.id !== activeDb.id
          ? db
          : {
              ...db,
              rows: db.rows.map((r) =>
                r.id !== rowId
                  ? r
                  : { ...r, values: { ...r.values, [colKey]: nextValue } },
              ),
            },
      ),
    );
  };

  const selectDatabase = (id: string) => {
    setActiveDbId(id);
    setQuery("");
    setDrawerOpen(false);
    if (id === "trading") {
      setPopup({ kind: "select", rowId: "t4", colKey: "resultat" });
    } else if (id === "budget") {
      setPopup({ kind: "date", rowId: "b3", colKey: "echeance" });
    } else {
      setPopup({ kind: "select", rowId: "p2", colKey: "statut" });
    }
  };

  const popupRowIndex = popup
    ? visibleRows.findIndex((r) => r.id === popup.rowId)
    : -1;
  const popupColIndex = popup
    ? activeDb.columns.findIndex((c) => c.key === popup.colKey)
    : -1;
  const popupLeftOffset =
    popupColIndex >= 0
      ? activeDb.columns
          .slice(0, popupColIndex)
          .reduce((acc, col) => acc + col.width, 0)
      : 330;
  const popupCol = popupColIndex >= 0 ? activeDb.columns[popupColIndex] : null;
  const popupRow = popupRowIndex >= 0 ? visibleRows[popupRowIndex] : null;
  const popupTopOffset = 48 + (popupRowIndex >= 0 ? popupRowIndex + 1 : 4) * 44;

  const drawerContent = (
    <div className="flex h-full flex-col rounded-[24px] bg-[#283034] py-3">
      {/* En-tête du tiroir */}
      <div className="flex items-center gap-3 px-4 py-3.5">
        <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#2C3439]">
          <Image
            src={`${SITE_BASE}/logo.png`}
            alt="Logo Mydata"
            width={24}
            height={24}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[18px] font-bold leading-tight text-[#EAEFF1]">
            Mydata
          </div>
          <div className="truncate text-[11px] text-[#96A2A8]">
            Bases de données &amp; Tableaux offline
          </div>
        </div>
        {drawerOpen && (
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Fermer le menu"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#A0ABB1] hover:bg-[#3C464C] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Titre de section Databases */}
      <div className="mt-2 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-[18px] w-[18px] text-[#A0ABB1]" />
          <span className="text-[14px] font-semibold text-[#EAEFF1]">
            Databases
          </span>
          <ChevronUp className="h-[17px] w-[17px] text-[#A0ABB1]" />
        </div>
        <button
          type="button"
          aria-label="Nouvelle base"
          className="flex h-7 w-7 items-center justify-center rounded-lg text-[#A0ABB1] transition-colors hover:bg-[#3C464C]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Liste des bases avec rail vertical */}
      <div className="flex items-stretch pb-2 pl-3 pr-3">
        <div className="my-1 w-[1.5px] shrink-0 rounded-full bg-[#4B565C]" />
        <div className="ml-2.5 flex-1 space-y-1">
          {databases.map((db) => {
            const isActive = db.id === activeDb.id;
            return (
              <button
                key={db.id}
                type="button"
                onClick={() => selectDatabase(db.id)}
                className={`group flex w-full items-center justify-between rounded-[12px] px-2.5 py-2 text-left text-[13px] text-[#EAEFF1] transition-colors ${
                  isActive
                    ? "bg-[#3C464C] font-semibold"
                    : "bg-transparent font-normal hover:bg-[#3C464C]/50"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <FileText className="h-4 w-4 shrink-0 text-[#A0ABB1]" />
                  <span className="truncate">{db.name}</span>
                </span>
                <span className="ml-2 rounded-md p-0.5 text-[#A0ABB1] transition-colors group-hover:text-[#EF4444]">
                  <Trash2 className="h-[15px] w-[15px]" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Liens bas de menu */}
      <div className="mt-2 space-y-1 px-3">
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2 text-[14px] font-medium text-[#EAEFF1] transition-colors hover:bg-[#3C464C]/50"
        >
          <Diamond className="h-[18px] w-[18px] text-[#A0ABB1]" />
          <span>agent</span>
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2 text-[14px] font-medium text-[#EAEFF1] transition-colors hover:bg-[#3C464C]/50"
        >
          <Trash2 className="h-[18px] w-[18px] text-[#A0ABB1]" />
          <span>Corbeille</span>
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2 text-[14px] font-medium text-[#EAEFF1] transition-colors hover:bg-[#3C464C]/50"
        >
          <Settings className="h-[18px] w-[18px] text-[#A0ABB1]" />
          <span>Paramètres</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      aria-label="Aperçu interactif de l'application Mydata"
      className="mx-auto w-full max-w-[1120px]"
    >
      <div className="relative flex h-[620px] w-full overflow-hidden rounded-none bg-[#22282B] shadow-2xl">
        {/* Colonne gauche : Tiroir de navigation (Desktop >= lg) */}
        <aside className="hidden h-full w-[280px] shrink-0 flex-col p-3 lg:flex">
          {drawerContent}
        </aside>

        {/* Tiroir mobile / tablette (< lg) quand ouvert via le bouton burger */}
        {drawerOpen && (
          <div className="absolute inset-0 z-30 flex bg-black/50 lg:hidden">
            <aside className="flex h-full w-[280px] max-w-[85%] flex-col p-3">
              {drawerContent}
            </aside>
            <button
              type="button"
              aria-label="Fermer le tiroir"
              className="flex-1"
              onClick={() => setDrawerOpen(false)}
            />
          </div>
        )}

        {/* Colonne droite : Espace de travail */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* 1. Top Bar */}
          <div className="flex h-14 shrink-0 items-center justify-between rounded-none bg-[#2C3439] px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Ouvrir le menu des bases"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#EAEFF1] transition-colors hover:bg-[#364046] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <span className="truncate text-[15px] font-medium text-[#EAEFF1]">
                Database — {activeDb.name}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Synchroniser"
                className="flex h-8 w-8 items-center justify-center rounded-none text-[#EAEFF1] transition-colors hover:bg-[#364046]"
              >
                <RefreshCw className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                className="flex items-center gap-2 rounded-none bg-[#364046] px-3 py-1.5 text-[12px] font-medium text-[#EAEFF1] transition-colors hover:bg-[#3C464C]"
              >
                <UserCircle className="h-4 w-4 text-[#A0ABB1]" />
                <span>Michel</span>
              </button>
            </div>
          </div>

          {/* 2. Carte En-tête de la Database */}
          <div className="mx-3 mt-2 flex items-center justify-between rounded-none bg-[#2C3439] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <BookOpen className="h-[18px] w-[18px] shrink-0 text-[#A0ABB1]" />
              <span className="truncate text-[16px] font-semibold text-[#EAEFF1]">
                {activeDb.name}
              </span>
              <Pencil className="h-3.5 w-3.5 shrink-0 text-[#A0ABB1]" />
              <span className="font-mono text-[12px] tabular-nums text-[#96A2A8]">
                {visibleRows.length}
              </span>
            </div>
            <Trash2 className="h-[18px] w-[18px] shrink-0 text-[#A0ABB1]" />
          </div>

          {/* 3. Barre de recherche */}
          <div className="relative mx-3 mt-2 flex h-9 shrink-0 items-center gap-2.5 rounded-none bg-[#2C3439] px-3">
            <Search className="h-[18px] w-[18px] shrink-0 text-[#A0ABB1]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher…"
              aria-label="Rechercher dans la table"
              className="w-full bg-transparent text-[13px] text-[#EAEFF1] placeholder-[#6F7B81] focus:outline-none"
            />
          </div>

          {/* 4. Tableau principal */}
          <div className="relative mx-3 my-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-none bg-[#2C3439]">
            <div className="relative flex flex-1 flex-col overflow-x-auto">
              <div className="relative flex min-w-max flex-1 flex-col">
                {/* En-tête des colonnes */}
                <div className="flex h-12 shrink-0 items-center bg-[#2C3439]">
                  {activeDb.columns.map((col) => (
                    <div
                      key={col.key}
                      style={{ width: col.width }}
                      className="flex h-full shrink-0 items-center gap-1.5 px-2"
                    >
                      {col.type === "PRI" && (
                        <Star className="h-3 w-3 shrink-0 text-[#A0ABB1]" />
                      )}
                      <span
                        className={`truncate text-[13px] text-[#EAEFF1] ${
                          col.type === "PRI" ? "font-bold" : "font-semibold"
                        }`}
                      >
                        {col.label}
                        {col.sortDir === "desc" ? " ▼" : ""}
                      </span>
                      <span
                        className={`ml-auto font-mono text-[9px] tabular-nums ${
                          col.type === "PRI"
                            ? "text-[#96A2A8]"
                            : "text-[#6F7B81]"
                        }`}
                      >
                        {col.type}
                      </span>
                      <MoreVertical className="h-3.5 w-3.5 shrink-0 text-[#A0ABB1]" />
                    </div>
                  ))}
                  <div className="flex h-full w-[52px] shrink-0 items-center justify-center font-mono text-[11px] font-bold tabular-nums text-[#6F7B81]">
                    #
                  </div>
                </div>

                {/* Lignes de données */}
                <div className="flex-1">
                  {visibleRows.map((row, rowIdx) => {
                    const rowBg =
                      rowIdx % 2 === 0 ? "bg-[#2C3439]" : "bg-[#364046]";
                    return (
                      <div
                        key={row.id}
                        className={`group flex h-11 items-center ${rowBg}`}
                      >
                        {activeDb.columns.map((col) => {
                          const val = row.values[col.key] ?? "";

                          if (col.type === "PRI") {
                            return (
                              <div
                                key={col.key}
                                style={{ width: col.width }}
                                className="flex h-full shrink-0 items-center justify-between gap-2 px-2"
                              >
                                <span className="truncate text-[13px] text-[#EAEFF1]">
                                  {val}
                                </span>
                                <Pencil className="h-3.5 w-3.5 shrink-0 text-[#A0ABB1]" />
                              </div>
                            );
                          }

                          if (col.type === "NUM") {
                            return (
                              <div
                                key={col.key}
                                style={{ width: col.width }}
                                className="flex h-full shrink-0 items-center gap-1 px-2 font-mono text-[13px] font-medium tabular-nums"
                              >
                                {col.numFormat === "dollar" ? (
                                  <>
                                    <span className="text-[#96A2A8]">$</span>
                                    <span className="text-[#EAEFF1]">
                                      {val}
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <span className="text-[#EAEFF1]">
                                      {val}
                                    </span>
                                    <span className="text-[#96A2A8]">%</span>
                                  </>
                                )}
                              </div>
                            );
                          }

                          if (col.type === "DATE") {
                            const isOpen =
                              popup?.kind === "date" &&
                              popup.rowId === row.id &&
                              popup.colKey === col.key;
                            return (
                              <button
                                key={col.key}
                                type="button"
                                onClick={() =>
                                  setPopup(
                                    isOpen
                                      ? null
                                      : {
                                          kind: "date",
                                          rowId: row.id,
                                          colKey: col.key,
                                        },
                                  )
                                }
                                style={{ width: col.width }}
                                className="flex h-full shrink-0 items-center gap-1.5 px-2 text-left transition-colors hover:bg-[#3C464C]/50"
                              >
                                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#A0ABB1]" />
                                <span className="font-mono text-[12px] tabular-nums text-[#EAEFF1]">
                                  {val || "—"}
                                </span>
                              </button>
                            );
                          }

                          if (col.type === "SEL") {
                            const isOpen =
                              popup?.kind === "select" &&
                              popup.rowId === row.id &&
                              popup.colKey === col.key;
                            return (
                              <button
                                key={col.key}
                                type="button"
                                onClick={() =>
                                  setPopup(
                                    isOpen
                                      ? null
                                      : {
                                          kind: "select",
                                          rowId: row.id,
                                          colKey: col.key,
                                        },
                                  )
                                }
                                style={{ width: col.width }}
                                className="flex h-full shrink-0 items-center justify-between gap-1 px-2 text-left transition-colors hover:bg-[#3C464C]/50"
                              >
                                <span
                                  className={`truncate text-[12px] font-medium ${getSelectColorClass(
                                    val,
                                  )}`}
                                >
                                  {val || "Choisir"}
                                </span>
                                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#A0ABB1]" />
                              </button>
                            );
                          }

                          return (
                            <div
                              key={col.key}
                              style={{ width: col.width }}
                              className="flex h-full shrink-0 items-center px-2"
                            >
                              <span className="truncate text-[13px] text-[#EAEFF1]">
                                {val}
                              </span>
                            </div>
                          );
                        })}
                        <div className="flex h-full w-[52px] shrink-0 items-center justify-center">
                          <Trash2 className="h-4 w-4 text-[#A0ABB1] transition-colors group-hover:text-[#EF4444]" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Mini popup maison flottant (SelectCell ou DateCell) */}
                {popup && popupCol && popupRow && (
                  <div
                    style={{
                      top: Math.min(popupTopOffset, 224),
                      left:
                        popup.kind === "date"
                          ? Math.max(12, popupLeftOffset - 114)
                          : popupLeftOffset,
                    }}
                    className="absolute z-20 rounded-none bg-[#1E2427] shadow-2xl"
                  >
                    {popup.kind === "select" ? (
                      <div className="w-[160px] py-1">
                        {(popupCol.options ?? []).map((opt) => {
                          const currentVal =
                            popupRow.values[popupCol.key] ?? "";
                          const selected = currentVal === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                updateCell(popupRow.id, popupCol.key, opt);
                                setPopup(null);
                              }}
                              className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-[12px] font-medium transition-colors hover:bg-[#364046] ${
                                selected ? "bg-[#364046]/70" : ""
                              } ${getSelectColorClass(opt)}`}
                            >
                              <span>{opt}</span>
                              {selected && (
                                <Check className="h-3.5 w-3.5 text-[#EAEFF1]" />
                              )}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => {
                            updateCell(popupRow.id, popupCol.key, "");
                            setPopup(null);
                          }}
                          className="flex w-full items-center px-3 py-1.5 text-left text-[12px] text-[#96A2A8] transition-colors hover:bg-[#364046]"
                        >
                          Effacer
                        </button>
                      </div>
                    ) : (
                      <div className="w-[264px] p-3">
                        <div className="flex items-center justify-between pb-2.5">
                          <span className="flex h-6 w-6 items-center justify-center text-[#A0ABB1]">
                            <ChevronLeft className="h-4 w-4" />
                          </span>
                          <span className="text-[12px] font-semibold text-[#EAEFF1]">
                            Décembre 2026
                          </span>
                          <span className="flex h-6 w-6 items-center justify-center text-[#A0ABB1]">
                            <ChevronRight className="h-4 w-4" />
                          </span>
                        </div>
                        <div className="grid grid-cols-7 gap-1 pb-1.5 text-center font-mono text-[10px] text-[#6F7B81]">
                          {["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"].map(
                            (d) => (
                              <span key={d}>{d}</span>
                            ),
                          )}
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center font-mono text-[12px] tabular-nums">
                          {DEC_2026_DAYS.map((item, idx) => {
                            if (!item.day || !item.iso) {
                              return <span key={`empty-${idx}`} />;
                            }
                            const currentVal =
                              popupRow.values[popupCol.key] ?? "";
                            const isSelected = currentVal === item.iso;
                            const isToday = item.iso === "2026-12-12";
                            return (
                              <button
                                key={item.iso}
                                type="button"
                                onClick={() => {
                                  updateCell(
                                    popupRow.id,
                                    popupCol.key,
                                    item.iso!,
                                  );
                                  setPopup(null);
                                }}
                                className={`flex h-7 items-center justify-center rounded-none transition-colors ${
                                  isSelected
                                    ? "bg-[#E8EEF0] font-semibold text-[#22282B]"
                                    : isToday
                                      ? "bg-[#364046] text-[#EAEFF1]"
                                      : "text-[#EAEFF1] hover:bg-[#364046]"
                                }`}
                              >
                                {item.day}
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-2.5 flex items-center justify-between pt-1 text-[11px]">
                          <button
                            type="button"
                            onClick={() => {
                              updateCell(popupRow.id, popupCol.key, "");
                              setPopup(null);
                            }}
                            className="px-2 py-1 text-[#96A2A8] hover:bg-[#364046]"
                          >
                            Effacer
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateCell(
                                popupRow.id,
                                popupCol.key,
                                "2026-12-12",
                              );
                              setPopup(null);
                            }}
                            className="bg-[#364046] px-2 py-1 text-[#EAEFF1] hover:bg-[#3C464C]"
                          >
                            Aujourd&apos;hui
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Ligne de pied / Calculs */}
                <div className="mt-auto flex h-11 shrink-0 items-center bg-[#2C3439]">
                  {activeDb.columns.map((col) => {
                    if (col.type === "PRI") {
                      return (
                        <div
                          key={col.key}
                          style={{ width: col.width }}
                          className="flex h-full shrink-0 items-center px-2"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setCalcMode((m) => (m === "sum" ? "avg" : "sum"))
                            }
                            className="inline-flex items-center gap-1 rounded-none bg-[#364046] px-1.5 py-0.5 text-[10px] font-medium text-[#EAEFF1] transition-colors hover:bg-[#3C464C]"
                          >
                            <Calculator className="h-3 w-3 text-[#A0ABB1]" />
                            <span>
                              {calcMode === "sum"
                                ? "Mode: Somme"
                                : "Mode: Moyenne"}
                            </span>
                          </button>
                        </div>
                      );
                    }

                    if (col.type === "NUM") {
                      const numbers = visibleRows.map((r) =>
                        Number.parseFloat(r.values[col.key] || "0"),
                      );
                      const sum = numbers.reduce((acc, n) => acc + n, 0);
                      const avg = numbers.length > 0 ? sum / numbers.length : 0;
                      const displayed = calcMode === "sum" ? sum : avg;
                      return (
                        <div
                          key={col.key}
                          style={{ width: col.width }}
                          className="flex h-full shrink-0 items-center justify-between px-2"
                        >
                          <span className="font-mono text-[12px] font-bold tabular-nums text-[#EAEFF1]">
                            {calcMode === "sum" ? "Σ" : "moy"}{" "}
                            {formatFooterNumber(displayed, col.numFormat)}
                          </span>
                          <span className="font-mono text-[9px] tabular-nums text-[#96A2A8]">
                            {calcMode === "sum" ? "SUM" : "AVG"}
                          </span>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={col.key}
                        style={{ width: col.width }}
                        className="flex h-full shrink-0 items-center px-2"
                      >
                        <span className="text-[11px] text-[#6F7B81]">—</span>
                      </div>
                    );
                  })}
                  <div className="flex h-full w-[52px] shrink-0 items-center justify-center font-mono text-[11px] font-medium tabular-nums text-[#96A2A8]">
                    {visibleRows.length}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Barre de commandes du bas */}
          <div className="mx-3 mb-2.5 flex items-center justify-between rounded-none bg-[#2C3439] px-3.5 py-2.5">
            <button
              type="button"
              className="flex items-center gap-2 rounded-none bg-[#364046] px-3.5 py-2 text-[13px] font-medium text-[#EAEFF1] transition-colors hover:bg-[#3C464C]"
            >
              <Columns3 className="h-4 w-4 text-[#A0ABB1]" />
              <span>Propriété</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-none bg-[#E8EEF0] px-4 py-2 text-[13px] font-medium text-[#22282B] transition-opacity hover:opacity-90"
            >
              <Plus className="h-4 w-4 text-[#22282B]" />
              <span>Ligne</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
