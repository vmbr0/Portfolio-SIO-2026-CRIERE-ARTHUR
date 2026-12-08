# Design

Système visuel du portfolio, tel qu'il est construit (décembre 2026). La source de vérité reste le code : `style.css`, `schema-projets.css`, `main.js`.

## Monde

Une baie de serveurs en service. Chaque section de l'accueil est un saut (hop) que fait une requête à travers l'infrastructure d'Arthur. Fond graphite, couches d'acier, et une seule couleur de signal : l'orange, réservé à ce qui est « en ligne » (routes, LED, états actifs, action principale).

## Couleurs (variables CSS dans `:root`)

| Rôle | Variable | Valeur |
|---|---|---|
| Fond | `--bg` / `--bg-2` | `#0a0e13` / `#0d1218` |
| Panneaux | `--panel`, `--panel-2`, `--panel-3` | `#111820`, `#16202a`, `#1c2834` |
| Filets | `--line`, `--line-2`, `--steel` | `#222d38`, `#314050`, `#5b6b7b` |
| Texte | `--text`, `--muted`, `--faint` | `#eef2f6`, `#a3b0bd`, `#8c9aa8` |
| Signal | `--orange`, `--orange-2`, `--on-orange` | `#ff8a4c`, `#ffb18a`, `#1b0f07` |

Règle : l'orange ne décore jamais, il signale. Pas de dégradé dans le texte, pas de halo néon.

## Typographie

- **Archivo** (variable, auto-hébergée, axes `wght` 100–900 et `wdth` 62–125). Titres en largeur 125 %, graisse 800, interlettrage −0,035 em : la « plaque signalétique » (`.nameplate`). Texte courant en largeur 100 %.
- **JetBrains Mono** uniquement pour les données : dates de la chronologie, adresses IP, commandes, identifiants (`vps-01`), compteurs.
- Taille de base 17 px, interligne 1,6, mesure de lecture ≤ 68 caractères.
- Interdits : sur-titres (« eyebrows ») au-dessus des titres, numéros de section décoratifs.

## Composants

- **En-tête** collant, barre de progression orange de 2 px.
- **Boutons** : principal orange avec balayage clair au survol, secondaire acier ; icônes SVG du sprite `#i-*` (aucun glyphe Unicode comme icône).
- **Baie de projets** : liste d'unités (LED, titre, type et date, flèche) et **console d'aperçu** collante qui affiche le schéma SVG du projet survolé. Sur mobile, le schéma passe dans chaque unité.
- **Schémas** (SVG intégrés dans les pages) : boîtes `s-box`, boîte active `s-box-hot`, cadre pointillé `s-frame`, trafic animé `s-route`.
- **Matrice des compétences** : vraie table accessible ; chaque compétence mobilisée est un port qui s'allume.
- **Câble** (parcours, veille) : fil horizontal (vertical sur mobile) avec nœuds carrés.
- **Panneau de brassage** (dossier E5) : documents en lignes avec icône, type et flèche de sortie.
- **Fiches** : titre-plaque, chapeau, ligne de caractéristiques (type, date), puces techniques, simulation, prose + carte latérale collante (compétences, documents), navigation précédent / suivant.

## Mouvement

- Moment signature : à l'arrivée, le nom se grave lettre par lettre, la fenêtre de démonstration s'ouvre, les serveurs s'empilent, puis une requête traverse la baie. En quittant le héros, la baie s'éclate et s'éloigne.
- Rail traceroute (≥ 1380 px) : un nœud par section, qui s'allume au passage.
- Titres de section découpés en mots, révélations courtes au scroll, câbles tracés au défilement, bandeau des technologies piloté par le scroll (pas de boucle infinie), ports de la matrice allumés rangée par rangée.
- Courbes : `expo.out` (arrivées), `expo.inOut` (ouvertures). Sorties plus rapides que les entrées.
- `prefers-reduced-motion` : aucune animation spatiale, défilement natif, contenu immédiatement visible. Le contenu reste visible si les scripts ne se chargent pas (classe `preload` retirée au plus tard après 2,5 s).

## Bibliothèques (vendorisées dans `assets/vendor/`)

GSAP 3.15.1 (ScrollTrigger, SplitText), Lenis 1.3.30. Polices dans `assets/fonts/` (SIL OFL).
