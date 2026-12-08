# Portfolio React — Maxence Beauvais

Portfolio personnel de **Maxence Beauvais**, étudiant en BUT Informatique à l'IUT de Lens.

Ce projet est la migration du portfolio initialement conçu en HTML/CSS/JS natif vers une application React propulsée par Vite.

## Technologies

| Domaine | Choix |
| --- | --- |
| Framework | React 18 |
| Bundler | Vite |
| Styles | CSS3 personnalisé (mode sombre / clair) |
| Icônes | FontAwesome 6 |
| State & contexte | React Hooks (`useState`, `useEffect`, `useContext`) |

## Fonctionnalités

- **Thème dynamique (sombre / clair)** : l'état du thème est conservé dans le `localStorage`.
- **Bilingue FR / EN** : la langue est gérée globalement via un `LangContext` (`createContext` + `useContext`).
- **Composants modulaires** : une section = un composant (`Header`, `About`, `Parcours`, `Experiences`, `Competences`, `Projets`, `Atouts`, `Contact`).
- **Rendu dynamique** : les barres de compétences, les expériences et les cartes de projets sont générées à partir d'objets JavaScript.
- **Projets filtrables** : affichage de tous les projets, ou seulement des projets universitaires ou personnels, avec une image pour chacun.
- **Équipes de projet** : pour les projets universitaires en groupe, on peut parcourir les membres de l'équipe (photo et description).
- **CV téléchargeable** : le CV au format PDF est accessible depuis l'en-tête et la section Contact.

## Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/) v20.12.0 ou plus récent
- npm

### Étapes

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/maxence-beauvais/portfolio-react.git
   cd portfolio-react
   ```

2. Installer les dépendances :

   ```bash
   npm install
   ```

3. Lancer le serveur de développement (accessible sur <http://localhost:5173/>) :

   ```bash
   npm run dev
   ```

4. Générer le build de production, puis le prévisualiser :

   ```bash
   npm run build
   npm run preview
   ```

5. Vérifier le code avec ESLint :

   ```bash
   npm run lint
   ```

## Structure du projet

```text
portfolio-react/
├── public/
│   ├── images/            # Photos (profil, membres d'équipe)
│   │   └── projets/       # Images des cartes de projets
│   └── pdf/
│       └── cv.pdf         # CV téléchargeable
├── src/
│   ├── components/        # Un composant par section
│   │   ├── About.jsx
│   │   ├── Atouts.jsx
│   │   ├── Competences.jsx
│   │   ├── Contact.jsx
│   │   ├── Experiences.jsx
│   │   ├── Header.jsx
│   │   ├── Parcours.jsx
│   │   └── Projets.jsx
│   ├── context/
│   │   └── LangContext.jsx  # Gestion globale de la langue
│   ├── App.jsx            # Composant racine
│   ├── App.css
│   ├── index.css
│   ├── main.jsx           # Point d'entrée React & Provider
│   └── style.css          # Styles globaux
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Auteur

**Maxence Beauvais** — [GitHub](https://github.com/maxence-beauvais)