# Portfolio React — Maxence Beauvais

Portfolio personnel de **Maxence Beauvais**, étudiant en BUT Informatique à l'IUT de Lens.

Ce projet est la migration du portfolio initialement conçu en HTML/CSS/JS natif vers une application React propulsée par Vite.

Site en ligne : <https://maxence-beauvais-portfolio.netlify.app/>

## Technologies

| Domaine | Choix |
| --- | --- |
| Framework | React 18 |
| Bundler | Vite |
| Routage | React Router 6 |
| Styles | CSS3 personnalisé (mode sombre / clair) |
| Icônes | FontAwesome 6 |
| State & contexte | React Hooks (`useState`, `useEffect`, `useContext`, `useRef`) et hook personnalisé `usePageMeta` |
| Qualité | ESLint, PropTypes |
| Hébergement | Netlify |

## Fonctionnalités

- **Thème dynamique (sombre / clair)** : l'état du thème est conservé dans le `localStorage`.
- **Bilingue FR / EN** : la langue est gérée globalement via un `LangContext` (`createContext` + `useContext`).
- **Composants modulaires** : une section = un composant (`Header`, `About`, `Parcours`, `Experiences`, `Competences`, `Projets`, `Atouts`, `Contact`).
- **Rendu dynamique** : les barres de compétences, les expériences et les cartes de projets sont générées à partir d'objets JavaScript.
- **Projets filtrables** : affichage de tous les projets, ou seulement des projets universitaires ou personnels, avec une image pour chacun.
- **Équipes de projet** : pour les projets universitaires en groupe, on peut parcourir les membres de l'équipe (photo et description).
- **CV téléchargeable** : le CV au format PDF est accessible depuis l'en-tête et la section Contact.
- **Pages « Centres d'intérêt »** (React Router, une route `/interets/:slug`) générées à partir d'un seul fichier de données (`src/data/interets.js`) :
  - **E-sport** : carte d'équipe (Team Vitality) avec ses titres, onglets photo accessibles au clavier et fiches des joueurs ;
  - **Musique** : récap de l'année façon « Wrapped », avec un compteur animé de minutes d'écoute ;
  - **Jeux vidéo** : cartes de jeu avec mes propres clips, lus en boucle et sans son ;
  - **Voyage** : une carte par destination, avec drapeau en SVG, villes visitées et galerie de photos.
- **Référencement (SEO)** : titre, description et URL canonique propres à chaque page, balises Open Graph, `sitemap.xml` et `robots.txt`.
- **Accessibilité** : textes alternatifs, rôles ARIA, navigation au clavier, et respect du réglage « réduire les animations » (`prefers-reduced-motion`).
- **Solutions de repli** : si une image est introuvable, le site affiche à la place des initiales, une silhouette ou un cadre adapté, sans image cassée.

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

> **Images non publiées** : les images du dossier `public/images/interets/` (logos, photos de joueurs et d'artistes) ne sont pas libres de droits. Elles sont exclues du dépôt par le `.gitignore` et restent uniquement en local. Sans elles, le site affiche automatiquement ses solutions de repli : c'est ce qui est publié en ligne.

## Structure du projet

```text
portfolio-react/
├── public/
│   ├── images/            # Photos (profil, membres d'équipe, image de partage)
│   │   ├── projets/       # Images des cartes de projets
│   │   ├── voyage/        # Mes photos de voyage, un dossier par pays
│   │   └── interets/      # Images non libres de droits, locales uniquement (.gitignore)
│   ├── videos/            # Clips de jeu (sans son)
│   ├── pdf/
│   │   └── cv.pdf         # CV téléchargeable
│   ├── _redirects         # Redirections Netlify (routes React Router)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/        # Un composant par section
│   │   ├── About.jsx
│   │   ├── Atouts.jsx
│   │   ├── Competences.jsx
│   │   ├── Contact.jsx
│   │   ├── Drapeau.jsx    # Drapeaux SVG de la page Voyage
│   │   ├── Experiences.jsx
│   │   ├── Header.jsx
│   │   ├── Parcours.jsx
│   │   ├── Projets.jsx
│   │   └── Wrapped.jsx    # Récap musical de la page Musique
│   ├── context/
│   │   └── LangContext.jsx  # Gestion globale de la langue
│   ├── data/
│   │   └── interets.js    # Contenu des pages Centres d'intérêt (FR / EN)
│   ├── hooks/
│   │   └── usePageMeta.js # Titre, description et URL canonique par page
│   ├── pages/
│   │   ├── Accueil.jsx    # Page principale (toutes les sections)
│   │   ├── Interet.jsx    # Page d'un centre d'intérêt
│   │   └── NotFound.jsx   # Page 404
│   ├── App.jsx            # Composant racine et routes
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