# Studio Forma — Dashboard

Dashboard personnel pour designer / freelance créatif.
Construit avec **Vite + React**, design minimaliste sombre.

## Pages

- **Overview** — KPIs, résumé projets & factures
- **Portfolio** — Grille de projets avec filtres par catégorie
- **Finance** — Graphiques revenus, détail factures, filtres par statut
- **Settings** — Préférences du compte

## Lancer en local

### Prérequis
- [Node.js](https://nodejs.org/) v18 ou supérieur

### Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvre ensuite **http://localhost:5173** dans ton navigateur.

### Build pour production

```bash
npm run build
npm run preview   # prévisualiser le build
```

## Structure

```
src/
├── components/
│   ├── Sidebar.jsx   # Navigation principale
│   ├── Card.jsx      # Conteneur réutilisable
│   └── Badge.jsx     # Tags de statut
├── pages/
│   ├── Overview.jsx  # Page d'accueil
│   ├── Portfolio.jsx # Galerie de projets
│   ├── Finance.jsx   # Suivi financier
│   └── Settings.jsx  # Paramètres
├── data/
│   └── index.js      # Données mock (à remplacer par ton API)
├── App.jsx
├── main.jsx
└── index.css
```

## Personnalisation

Toutes les données sont dans `src/data/index.js` — modifie les tableaux
`projects`, `invoices`, `monthlyRevenue` et `expenses` pour les adapter à ton activité.

Les couleurs du thème sont dans `src/index.css` (variables CSS `--bg`, `--accent`, etc.).
