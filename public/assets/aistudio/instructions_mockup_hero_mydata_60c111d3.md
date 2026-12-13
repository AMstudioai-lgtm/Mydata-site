# Instructions de création du Mockup CSS — Hero Landing Page **Mydata**

Ce document fournit toutes les spécifications exactes extraites du code source de **Mydata** afin qu'un autre agent puisse reproduire fidèlement l'interface de l'application en **mockup HTML / CSS pur (ou Tailwind CSS statique)** dans la section **Hero** d'une landing page, avec des tables pré-remplies et réalistes.

---

## 1. Objectif du Mockup dans le Hero

- Représenter une fenêtre applicative **Mydata** crédible, immédiatement lisible au premier coup d'œil dans le Hero de la landing page (sans logique Firebase/IndexedDB ni appels API).
- Mettre en avant :
  1. Le **tiroir de navigation latéral** (liste des bases de données avec le rail vertical caractéristique).
  2. Une **table dynamique pré-remplie** avec types de colonnes (`PRI`, `TXT`, `NUM`, `DATE`, `SEL`), formatages (`$`, `%`), couleurs sémantiques (`Gain`/`Long` en vert, `Perte`/`Short` en rouge) et barre de calcul automatique en pied de tableau (`Σ` / `Mode: Somme`).
  3. Optionnellement, un **mini popup maison ouvert** (menu de sélection ou mini calendrier en français) pour montrer la richesse de l'interface sans popups natifs du navigateur.
  4. Un switch facultatif (purement CSS/état local UI) permettant de cliquer sur les bases du tiroir latéral (`Journal de Trading`, `Budget Mensuel`, `Pipeline Clients`) pour afficher différentes tables pré-remplies dans le Hero.

---

## 2. Identité Visuelle & Tokens Exactes (Code Source)

### 2.1 Palette de couleurs
Reproduire exactement ces codes hexadécimaux — aucune couleur fantaisie, aucun dégradé criard, esthétique monochrome bleu-ardoise sombre :

| Rôle | Code Hex | Usage exact dans l'interface |
|---|---|---|
| **Fond principal (Canvas)** | `#22282B` | Fond global de l'application et de la zone de contenu |
| **Surface primaire (Cartes / Table / Barres)** | `#2C3439` | Top Bar, carte d'en-tête DB, barre de recherche, conteneur du tableau, lignes paires, pied de tableau, barre de commandes du bas |
| **Surface secondaire (Alternance / Boutons)** | `#364046` | Lignes impaires du tableau (zebra striping), boutons secondaires (`Propriété`), badge `Mode: Somme`, bouton compte dans le header, survols |
| **Tiroir de navigation (Drawer)** | `#283034` | Fond du panneau latéral gauche |
| **Élément actif du Drawer** | `#3C464C` | Fond de la database sélectionnée ou page active dans le tiroir |
| **Rail vertical du Drawer** | `#4B565C` | Barre verticale (`1.5px` de large) longeant la liste des databases |
| **Surface des mini popups maison** | `#1E2427` | Fond des menus déroulants personnalisés, calendrier maison et menu d'options de colonne (avec `shadow-2xl`) |
| **Accent / Bouton primaire** | `#E8EEF0` | Fond des boutons principaux (`+ Ligne`, date sélectionnée dans le calendrier) |
| **Texte sur Accent** | `#22282B` | Couleur du texte et des icônes sur `#E8EEF0` |
| **Texte principal** | `#EAEFF1` | Titres, valeurs saisies, libellés actifs |
| **Texte secondaire** | `#96A2A8` | Sous-titres, labels, compteur de lignes, badge `PRI`, unités `$` / `%` dans les cellules |
| **Texte atténué / Placeholder** | `#6F7B81` | Placeholders (`Rechercher…`, `Choisir`, `0.0`, `—`), badges de type (`TXT`, `NUM`, `DATE`, `SEL`), tirets du footer |
| **Icônes neutres** | `#A0ABB1` | Couleur par défaut des icônes (`lucide-react` ou SVG équivalents) |
| **Sémantique Positif** | `#22C55E` | Valeurs `Gain`, `Long` (dans les cellules `SEL` et menus) |
| **Sémantique Négatif / Suppression** | `#EF4444` | Valeurs `Perte`, `Short`, icônes de suppression au survol |

### 2.2 Règles de bordures & d'arrondis (CRITIQUE)

1. **ZÉRO bordure et ZÉRO séparateur** :
   - Interdiction absolue d'utiliser `border`, `border-*`, `divide-*`, `ring-*`, `outline` visible ou `<hr>`.
   - Toute séparation visuelle se fait exclusivement par le contraste entre `#22282B`, `#283034`, `#2C3439`, `#364046` et `#1E2427`.
2. **Bords secs (`border-radius: 0px` / `rounded-none`) PARTOUT, SAUF le menu burger** :
   - **Angles droits à 90° (`rounded-none`)** sur : le cadre du mockup (si désiré) ou la zone principale, la Top Bar, la carte d'en-tête de la database, la barre de recherche, le tableau, toutes les cellules, les badges (`Mode: Somme`), les boutons (`Propriété`, `+ Ligne`, bouton compte, icônes d'action), et tous les mini popups maison.
   - **EXCEPTION UNIQUE — Le menu burger (tiroir de navigation + bouton burger)** :
     - Conteneur du tiroir (`#283034`) : `rounded-[24px]` (`24px`), avec marge extérieure `p-3` (`12px`).
     - Logo dans l'en-tête du tiroir : `rounded-[10px]` (`38px x 38px`).
     - Bouton `+` (créer database) : `rounded-lg` (`8px`).
     - Rail vertical de la liste des databases : `rounded-full`.
     - Éléments de la liste des databases et liens `Corbeille` / `Paramètres` : `rounded-[12px]` (`12px`).
     - Icône corbeille sur un item de database : `rounded-md` (`6px`).
     - Bouton burger dans la Top Bar (visible en mobile `< lg`) : `rounded-lg` (`8px`).

### 2.3 Typographie
- **Police principale UI** : `Plus Jakarta Sans` (sans-serif, lissage `antialiased`).
- **Police technique / chiffres** : `JetBrains Mono` avec `font-variant-numeric: tabular-nums` obligatoire sur :
  - Les compteurs de lignes (`6`)
  - Les valeurs des cellules `NUM` (`640`, `1.5`, `-180`)
  - Les dates `DATE` (`2026-12-08`)
  - Les badges de type de colonne (`PRI`, `TXT`, `NUM`, `DATE`, `SEL` en `9px`)
  - Les totaux du pied de tableau (`Σ $1720`, `SUM`)

---

## 3. Structure & Dimensions du Mockup

Dans le Hero de la landing page, encadrer le mockup dans un conteneur responsive (ex. `w-full max-w-[1120px]`, hauteur recommandée `580px` à `660px` en desktop, fond `#22282B`, ombre portée douce `shadow-2xl` pour le détacher du fond du Hero, sans aucune bordure).

### 3.1 Disposition globale (`flex h-full bg-[#22282B] overflow-hidden`)

#### A. Colonne gauche : Tiroir de navigation (`w-[270px]` à `w-[300px]`, masqué sur petit écran `< lg`)
- Wrapper : `p-3 h-full flex flex-col`.
- Panneau interne : `flex-1 rounded-[24px] bg-[#283034] py-3 flex flex-col`.
- **En-tête du tiroir** (`px-4 py-3.5 flex items-center gap-3`) :
  - Vignette logo `38px x 38px`, `rounded-[10px]`, fond `#2C3439`.
  - Titre `Mydata` (`18px font-bold text-[#EAEFF1]`).
  - Sous-titre `Bases de données & Tableaux offline` (`11px text-[#96A2A8] truncate`).
- **Titre de section** (`mt-2 px-4 py-2.5 flex items-center justify-between`) :
  - À gauche : icône livre ouvert (`18px`, `#A0ABB1`) + `Databases` (`14px font-semibold text-[#EAEFF1]`) + chevron haut (`17px`, `#A0ABB1`).
  - À droite : bouton `+` (`28px x 28px`, `rounded-lg`, `#A0ABB1`).
- **Liste des bases avec rail vertical** (`px-3 pb-2 flex items-stretch pl-3 pr-1`) :
  - Rail : `<div class="w-[1.5px] bg-[#4B565C] my-1 shrink-0 rounded-full" />`
  - Items (`ml-2.5 flex-1 space-y-1`) :
    - Item actif : `rounded-[12px] bg-[#3C464C] px-2.5 py-2 font-semibold text-[13px] text-[#EAEFF1]`, icône document `16px` `#A0ABB1` à gauche, icône corbeille `15px` `#A0ABB1` à droite.
    - Items inactifs : même padding, fond transparent, `font-normal`.
- **Liens bas de menu** (`mt-2 px-3 space-y-1`) :
  - `Corbeille` (icône `Trash2` `18px` + `14px font-medium`).
  - `Paramètres` (icône `Settings` `18px` + `14px font-medium`).

#### B. Colonne droite : Espace de travail (`flex-1 min-w-0 flex flex-col`)
Empiler verticalement les 5 blocs suivants (tous en `rounded-none`, zéro bordure) :

1. **Top Bar (`h-14 shrink-0 bg-[#2C3439] px-4 flex items-center justify-between`)**
   - Gauche : (en mobile `< lg` uniquement) bouton menu burger `36x36px rounded-lg` + titre `Database — Journal de Trading` (`15px font-medium text-[#EAEFF1]`).
   - Droite : icône synchro (`RefreshCw`, `18px`, `#EAEFF1`) + bouton compte (`bg-[#364046] px-3 py-1.5 rounded-none text-[12px] font-medium text-[#EAEFF1]` avec icône `UserCircle` + ex. `Michel`).

2. **Carte En-tête de la Database (`mx-3 mt-2 bg-[#2C3439] px-4 py-3 rounded-none flex items-center justify-between`)**
   - Gauche : icône `BookOpen` (`18px`, `#A0ABB1`) + nom `Journal de Trading` (`16px font-semibold text-[#EAEFF1]`) + icône `Pencil` (`14px`, `#A0ABB1`) + compteur `6` (`font-mono tabular-nums text-[12px] text-[#96A2A8]`).
   - Droite : icône `Trash2` (`18px`, `#A0ABB1`).

3. **Barre de recherche (`mx-3 mt-2 relative`)**
   - Fond `bg-[#2C3439] rounded-none`, hauteur ~`36px`.
   - Icône loupe `Search` (`18px`, `#A0ABB1`) à gauche + texte placeholder `Rechercher…` (`13px text-[#6F7B81]`).

4. **Tableau principal (`flex-1 min-h-0 mx-3 my-2 bg-[#2C3439] rounded-none flex flex-col overflow-hidden`)**
   Conteneur scrollable horizontalement (`overflow-x-auto`), structuré en flex rows (`min-w-max`) :
   - **En-tête des colonnes (`h-12 bg-[#2C3439] flex items-center`)** :
     - Colonne 1 (`w-[180px] px-2 flex items-center gap-1`) : icône étoile `Star` (`12px`, `#A0ABB1`) + nom `font-bold text-[13px] text-[#EAEFF1]` + badge `PRI` (`font-mono text-[9px] text-[#96A2A8]`) + icône `MoreVertical` (`14px`, `#A0ABB1`).
     - Colonnes suivantes (`w-[150px] px-2 flex items-center gap-1`) : nom `font-semibold text-[13px] text-[#EAEFF1]` + badge type `TXT` / `NUM` / `DATE` / `SEL` (`font-mono text-[9px] text-[#6F7B81]`) + icône `MoreVertical` (`14px`, `#A0ABB1`). On peut afficher un indicateur de tri `▼` après le nom sur une colonne (ex. `Date ▼`).
     - Colonne finale (`w-[52px] flex items-center justify-center font-mono text-[11px] font-bold text-[#6F7B81]`) : `#`.
   - **Lignes de données (`h-11 flex items-center`, alternance `#2C3439` pour index pair, `#364046` pour index impair)** :
     - **Cellule `PRI` (`w-[180px]`)** : texte `13px text-[#EAEFF1] px-2` à gauche + bouton icône `Pencil` (`14px text-[#A0ABB1]`) collé à droite avant la colonne suivante.
     - **Cellule `TXT` (`w-[150px]`)** : texte `13px text-[#EAEFF1] px-2 truncate`.
     - **Cellule `NUM` (`w-[150px]`)** : `px-2 flex items-center gap-1 font-mono tabular-nums text-[13px] font-medium` :
       - Format Dollar : préfixe `$` en `#96A2A8` suivi du nombre en `#EAEFF1`.
       - Format Pourcentage : nombre en `#EAEFF1` suivi de `%` en `#96A2A8`.
     - **Cellule `DATE` (`w-[150px]`)** : `px-2 flex items-center gap-1.5` : icône `Calendar` (`14px text-[#A0ABB1]`) + date `YYYY-MM-DD` (`font-mono text-[12px] text-[#EAEFF1]`).
     - **Cellule `SEL` (`w-[150px]`)** : `px-2 flex items-center justify-between` : texte `12px font-medium` coloré selon le mot (`Gain` / `Long` → `#22C55E` ; `Perte` / `Short` → `#EF4444` ; autre → `#EAEFF1`) + icône `ChevronDown` (`14px text-[#A0ABB1]`).
     - **Cellule `#` (`w-[52px]`)** : icône `Trash2` (`16px text-[#A0ABB1]`) centrée.
   - **Ligne de pied / Calculs (`h-11 bg-[#2C3439] flex items-center mt-auto`)** :
     - Colonne `PRI` (`w-[180px] px-2`) : badge carré `rounded-none bg-[#364046] px-1.5 py-0.5 inline-flex items-center gap-1 text-[10px] font-medium text-[#EAEFF1]` avec icône `Calculator` (`12px text-[#A0ABB1]`) et texte `Mode: Somme`.
     - Colonnes `NUM` (`w-[150px] px-2 flex items-center justify-between`) : `Σ <valeur formatée>` (`font-mono tabular-nums text-[12px] font-bold text-[#EAEFF1]`) à gauche + `SUM` (`font-mono text-[9px] text-[#96A2A8]`) à droite.
       - *Note de formatage fidèle au code* : dans `propertyFormatRules.ts`, le dollar s'affiche `Σ $1720` (pas de séparateur de milliers) et le pourcentage `Σ 6.5 %` (avec espace avant `%`).
     - Colonnes non numériques : tiret `—` (`text-[11px] text-[#6F7B81]`).
     - Colonne `#` (`w-[52px]`) : nombre total de lignes (`6`, `font-mono tabular-nums text-[11px] font-medium text-[#96A2A8]`).

5. **Barre de commandes du bas (`mx-3 mb-2.5 bg-[#2C3439] px-3.5 py-2.5 rounded-none flex items-center justify-between`)**
   - Gauche : bouton secondaire `rounded-none bg-[#364046] px-3.5 py-2 text-[13px] font-medium text-[#EAEFF1]` avec icône `Columns3` (`16px text-[#A0ABB1]`) + `Propriété`.
   - Droite : bouton primaire `rounded-none bg-[#E8EEF0] text-[#22282B] px-4 py-2 text-[13px] font-medium` avec icône `Plus` (`16px`) + `Ligne`.

---

## 4. Mini Popup Maison (Élément différenciant à inclure dans le Mockup)

Pour illustrer le soin apporté aux interactions dans le Hero, afficher **un mini popup maison flottant ouvert** au-dessus du tableau (ex. sur la ligne 4 ou 5 pour ne pas masquer l'en-tête), **strictement en `rounded-none`, zéro bordure, fond `#1E2427`, `shadow-2xl`** :

- **Option A — Menu déroulant de sélection (`SelectCell`)** sous la cellule `Résultat` :
  - Largeur `160px`, `py-1`.
  - Options : `Gain` (`#22C55E`, fond `#364046/70` + icône `Check` si sélectionné), `Perte` (`#EF4444`), `Break-Even` (`#EAEFF1`), puis `Effacer` (`12px text-[#96A2A8]`).
- **Option B — Mini calendrier maison (`DateCell`)** :
  - Largeur `264px`, `p-3`.
  - En-tête : `<` | `Décembre 2026` | `>`
  - Grille 7 colonnes : `Lu Ma Me Je Ve Sa Di` (`10px font-mono text-[#6F7B81]`), jours du mois en `font-mono text-[12px]`, jour sélectionné en `bg-[#E8EEF0] text-[#22282B] font-semibold`, jour courant en `bg-[#364046]`, pieds `Effacer` et `Aujourd'hui`.

*(Recommandation : le menu `SelectCell` ouvert ou le mini calendrier ouvert en coin inférieur droit du tableau donne immédiatement vie au mockup sans cacher les données principales.)*

---

## 5. Jeux de données pré-remplis (Cohérence mathématique garantie)

### Table 1 (Affichée par défaut) : `Journal de Trading` — 6 lignes

- **Colonnes** :
  1. `Actif` (`PRI` — largeur `180px`)
  2. `Direction` (`SEL` — largeur `150px`)
  3. `Résultat` (`SEL` — largeur `150px`)
  4. `P&L` (`NUM` dollar — largeur `150px`)
  5. `Risque` (`NUM` percent — largeur `150px`)
  6. `Date ▼` (`DATE` — largeur `150px`)

- **Lignes** :
  1. `BTC / USDT` | `Long` (`#22C55E`) | `Gain` (`#22C55E`) | `$640` | `1.5 %` | `2026-12-02`
  2. `EUR / USD` | `Short` (`#EF4444`) | `Gain` (`#22C55E`) | `$310` | `1 %` | `2026-12-04`
  3. `NVDA` | `Long` (`#22C55E`) | `Perte` (`#EF4444`) | `$-180` | `1 %` | `2026-12-06`
  4. `XAU / USD` | `Long` (`#22C55E`) | `Gain` (`#22C55E`) | `$520` | `1.5 %` | `2026-12-08`
  5. `ETH / USDT` | `Short` (`#EF4444`) | `Break-Even` (`#EAEFF1`) | `$0` | `0.5 %` | `2026-12-10`
  6. `SPX500` | `Long` (`#22C55E`) | `Gain` (`#22C55E`) | `$430` | `1 %` | `2026-12-12`

- **Pied de tableau (`Mode: Somme`)** :
  - `Actif` : badge `Mode: Somme`
  - `Direction` : `—`
  - `Résultat` : `—`
  - `P&L` : `Σ $1720` (`SUM`) *(si bascule sur Moyenne : `moy $286.67` `AVG`)*
  - `Risque` : `Σ 6.5 %` (`SUM`) *(si bascule sur Moyenne : `moy 1.08 %` `AVG`)*
  - `Date` : `—`
  - `#` : `6`

---

### Table 2 (Optionnelle si switch dans le tiroir) : `Budget Mensuel` — 5 lignes

- **Colonnes** :
  1. `Poste` (`PRI`)
  2. `Catégorie` (`SEL`)
  3. `Montant` (`NUM` dollar)
  4. `Part` (`NUM` percent)
  5. `Échéance` (`DATE`)

- **Lignes** :
  1. `Loyer Studio` | `Fixe` (`#EAEFF1`) | `$950` | `47.5 %` | `2026-12-01`
  2. `Courses & Repas` | `Variable` (`#EAEFF1`) | `$380` | `19 %` | `2026-12-07`
  3. `ETF S&P 500` | `Épargne` (`#EAEFF1`) | `$450` | `22.5 %` | `2026-12-05`
  4. `Abonnements Cloud` | `Fixe` (`#EAEFF1`) | `$70` | `3.5 %` | `2026-12-09`
  5. `Transport` | `Variable` (`#EAEFF1`) | `$150` | `7.5 %` | `2026-12-11`

- **Pied de tableau (`Mode: Somme`)** :
  - `Montant` : `Σ $2000` (`SUM`)
  - `Part` : `Σ 100 %` (`SUM`)
  - `#` : `5`

---

### Table 3 (Optionnelle si switch dans le tiroir) : `Pipeline Clients` — 4 lignes

- **Colonnes** :
  1. `Client` (`PRI`)
  2. `Statut` (`SEL`)
  3. `Budget` (`NUM` dollar)
  4. `Probabilité` (`NUM` percent)
  5. `Relance` (`DATE`)

- **Lignes** :
  1. `Studio Horizon` | `Signé` (`#EAEFF1`) | `$4200` | `100 %` | `2026-12-03`
  2. `Atelier Nord` | `Proposition` (`#EAEFF1`) | `$2800` | `65 %` | `2026-12-09`
  3. `Maison Kora` | `Audit` (`#EAEFF1`) | `$1900` | `40 %` | `2026-12-14`
  4. `Veloce Labs` | `Signé` (`#EAEFF1`) | `$3500` | `100 %` | `2026-12-11`

- **Pied de tableau (`Mode: Somme`)** :
  - `Budget` : `Σ $12400` (`SUM`)
  - `Probabilité` : `Σ 305 %` (`SUM`) *(ou `moy 76.25 %` `AVG`)*
  - `#` : `4`

---

## 6. Adaptation Responsive pour le Hero

- **Desktop (`>= 1024px`)** : Afficher le tiroir arrondi (`rounded-[24px]`) à gauche + la zone de tableau à droite.
- **Tablette / Mobile (`< 1024px`)** : Masquer le tiroir permanent à gauche, afficher le bouton menu burger (`rounded-lg`, icône `Menu`) à gauche du titre dans la Top Bar, et laisser la grille du tableau défiler proprement à l'horizontale (`overflow-x-auto`) sans compresser les largeurs de colonnes (`180px` / `150px` / `52px`).
- **Interactivité légère recommandée (CSS / JS minimal)** :
  - Rendre cliquables les 3 tables du tiroir pour basculer entre `Journal de Trading`, `Budget Mensuel` et `Pipeline Clients`.
  - Rendre cliquable le badge `Mode: Somme` pour basculer entre `Σ` (`SUM`) et `moy` (`AVG`) avec les valeurs déjà précalculées ci-dessus.
  - Rendre le survol des lignes et des boutons fidèle (`hover:opacity-90` sur `#E8EEF0`, `hover:bg-[#3C464C]` sur `#364046`).

---

## 7. Checklist de validation avant livraison du Mockup

- [ ] Aucune bordure CSS (`border`, `divide`, `ring`, `<hr>`) nulle part dans le mockup.
- [ ] Tous les éléments ont des bords secs (`rounded-none`), **à l'exception unique du menu burger** (tiroir `#283034` en `rounded-[24px]`, ses items en `rounded-[12px]`, logo `rounded-[10px]`, bouton `+` et bouton burger `rounded-lg`, rail `rounded-full`).
- [ ] Couleurs exactes respectées (`#22282B`, `#283034`, `#2C3439`, `#364046`, `#3C464C`, `#1E2427`, `#E8EEF0`, `#EAEFF1`, `#96A2A8`, `#6F7B81`, `#22C55E`, `#EF4444`).
- [ ] `JetBrains Mono` + `tabular-nums` sur tous les nombres, dates, badges et totaux.
- [ ] Icônes fidèles (`lucide-react` ou SVG identiques : `BookOpen`, `Star`, `Pencil`, `Trash2`, `MoreVertical`, `Calendar`, `ChevronDown`, `Calculator`, `Columns3`, `Plus`, `Search`, `RefreshCw`, `UserCircle`).
- [ ] Totaux `Σ` exacts et cohérents avec les lignes affichées.
