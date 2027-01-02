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

- **Thème dynamique (sombre / clair)** : le site suit le réglage de l'appareil ; si le visiteur choisit un thème, son choix est conservé dans le `localStorage`.
- **Bilingue FR / EN** : le site s'affiche en français ou en anglais selon le navigateur, et le choix du visiteur est conservé. La langue est gérée globalement via un `LangContext` (`createContext` + `useContext`).
- **Composants modulaires** : une section = un composant (`Header`, `About`, `Parcours`, `Experiences`, `Competences`, `Projets`, `Atouts`, `Contact`).
- **Rendu dynamique** : les compétences, les expériences et les cartes de projets sont générées à partir d'objets JavaScript.
- **Projets filtrables** : affichage de tous les projets, ou seulement des projets universitaires ou personnels. Chaque carte montre une image et les membres de l'équipe, et mène à la page du projet.
- **Pages projet** (une route `/projets/:slug`), générées à partir de `src/data/projets.js` : présentation, image ou vidéo, galerie de captures, ma contribution, fonctionnalités et, pour les projets de groupe, les membres de l'équipe à parcourir (photo et description).
- **Bandeau d'accueil** : photo, recherche de stage (dates, durée, lieu), et accès direct au CV et au contact.
- **Menu toujours visible**, qui met en avant la section en cours de lecture.
- **Démo intégrée** : la Todo-List est utilisable directement sur sa page projet (copie dans `public/demos/`).
- **CV téléchargeable** : le CV au format PDF est accessible depuis le bandeau d'accueil et la section Contact.
- **Pages « Centres d'intérêt »** (React Router, une route `/interets/:slug`) générées à partir d'un seul fichier de données (`src/data/interets.js`) :
  - **E-sport** : carte d'équipe (Team Vitality) avec ses titres et fiches des joueurs ;
  - **Musique** : récap de l'année façon « Wrapped », avec un compteur animé de minutes d'écoute ;
  - **Jeux vidéo** : cartes de jeu avec mes propres clips, lus en boucle et sans son ;
  - **Voyage** : une carte par destination, avec drapeau en SVG, villes visitées et photos à ouvrir en grand.
- **Référencement (SEO)** : titre, description et URL canonique propres à chaque page, balises Open Graph, `sitemap.xml` et `robots.txt`.
- **Accessibilité** : textes alternatifs, rôles ARIA, navigation au clavier, et respect du réglage « réduire les animations » (`prefers-reduced-motion`).
- **Solutions de repli** : si une image est introuvable, le site affiche à la place des initiales ou un cadre adapté, sans image cassée.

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

> **Images non publiées** : les images du dossier `public/images/interets/` (logo, images de jeux et photos d'artistes) ne sont pas libres de droits. Elles sont exclues du dépôt par le `.gitignore` et restent uniquement en local. Sans elles, le site affiche automatiquement ses solutions de repli : c'est ce qui est publié en ligne.

## Structure du projet

```text
portfolio-react/
├── public/
│   ├── images/            # Photos (profil, membres d'équipe, image de partage)
│   │   ├── accueil/       # Illustrations des centres d'intérêt, sur l'accueil
│   │   ├── projets/       # Images des cartes de projets
│   │   ├── voyage/        # Mes photos de voyage, un dossier par pays
│   │   └── interets/      # Images non libres de droits, locales uniquement (.gitignore)
│   ├── videos/            # Clips de jeu (sans son) et leurs aperçus légers pour l'accueil
│   ├── demos/             # Applications à tester sur les pages projet
│   ├── pdf/
│   │   └── cv.pdf         # CV téléchargeable
│   ├── _redirects         # Redirections Netlify (routes React Router)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/        # Un composant par section
│   │   ├── About.jsx
│   │   ├── Atouts.jsx
│   │   ├── Bandeau.jsx    # Photo et recherche de stage, en haut de l'accueil
│   │   ├── Competences.jsx
│   │   ├── Contact.jsx
│   │   ├── Drapeau.jsx    # Drapeaux SVG de la page Voyage
│   │   ├── Equipe.jsx     # Membres d'un projet
│   │   ├── Experiences.jsx
│   │   ├── Galerie.jsx    # Captures d'un projet, à agrandir
│   │   ├── Header.jsx
│   │   ├── MentionJeu.jsx # Mention légale demandée par l'éditeur d'un jeu
│   │   ├── Parcours.jsx
│   │   ├── Projets.jsx
│   │   ├── TuilesInterets.jsx # Centres d'intérêt de l'accueil, qui s'agrandissent au survol
│   │   ├── Visionneuse.jsx # Image ou vidéo en grand, par-dessus la page
│   │   ├── VisuelProjet.jsx # Image ou vidéo d'un projet
│   │   └── Wrapped.jsx    # Récap musical de la page Musique
│   ├── context/
│   │   ├── LangContext.jsx  # Contexte de la langue
│   │   └── LangProvider.jsx # Fournit la langue à toute l'application
│   ├── data/
│   │   ├── interets.js    # Contenu des pages Centres d'intérêt (FR / EN)
│   │   └── projets.js     # Contenu des projets et de leurs équipes (FR / EN)
│   ├── hooks/
│   │   └── usePageMeta.js # Titre, description et URL canonique par page
│   ├── pages/
│   │   ├── Accueil.jsx    # Page principale (toutes les sections)
│   │   ├── Interet.jsx    # Page d'un centre d'intérêt
│   │   ├── NotFound.jsx   # Page 404
│   │   └── Projet.jsx     # Page d'un projet
│   ├── utils/
│   │   └── preferences.js # Langue et thème par défaut selon l'appareil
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