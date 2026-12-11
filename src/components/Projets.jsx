import { LangContext } from '../context/LangContext';
import { useContext, useState } from 'react';

const dreamTeam = [
  {
    prenom: "Thomas",
    nom: "Barloy",
    photo: "/images/thomas.png",
    description: {
      fr: "Motivé et sérieux, il prend part aux différentes missions du groupe et veille à apporter une contribution positive. Son esprit d'équipe et sa participation favorisent le bon déroulement du projet.",
      en: "Motivated and reliable, he takes part in the group's various tasks and strives to make a positive contribution. His team spirit and active participation help ensure the smooth running of the project."
    },
    github: "https://github.com/thomas-barloy",
    linkedin: "https://www.linkedin.com/in/thomas-barloy",
    portfolio: ""
  },
  {
    prenom: "Kevin",
    nom: "Dubreucq",
    photo: "",
    description: { fr: "Aucune description pour le moment", en: "No description for the moment" },
    github: "https://github.com/kevin-dubreucq",
    linkedin: "https://fr.linkedin.com/in/kevin-dubreucq-developpeur",
    portfolio: ""
  },
  {
    prenom: "Lucas",
    nom: "Vanstraceele",
    photo: "",
    description: { fr: "Aucune description pour le moment", en: "No description for the moment" },
    github: "",
    linkedin: "https://www.linkedin.com/in/lucas-vanstraceele-661a43443/",
    portfolio: ""
  }
];

// Sources des images de projets (toutes en CC0 / domaine public, aucune attribution obligatoire) :
// - cabinet.jpg   : Negative Space, StockSnap — https://stocksnap.io/photo/stethoscope-medical-9M1HWW2JFV
// - otakulist.jpg : Chuusan777, Flickr (CC0) — https://www.flickr.com/photos/90668495@N04/8314603650
// - finance.jpg   : rawpixel (CC0) — https://www.rawpixel.com/image/5966624/piggy-bank-finance
// - blackjack.jpg : rawpixel (CC0) — https://www.rawpixel.com/image/6037672/photo-image-public-domain-free-cards
// - cs.jpg        : Nilo Velez, WordPress Photos (CC0) — https://wordpress.org/photos/photo/365663b592/
// - pacman.jpg    : Nilo Velez, WordPress Photos (CC0) — https://wordpress.org/photos/photo/86567ab106/
// - todolist.png, fractalens.gif : captures de nos propres projets
const projetsData = [
  {
    id: "fractalens",
    titre: { fr: "FractaLens", en: "FractaLens" },
    type: { fr: "Projet universitaire, en équipe · Java", en: "Academic team project · Java" },
    description: {
      fr: "Conception et développement d’une bibliothèque Java pour la génération d’images fractales en utilisant des patrons de conception.",
      en: "Design and development of a Java library for generating fractal images using design patterns."
    },
    lien: "https://github.com/maxence-beauvais/fractalens",
    categories: "universitaire",
    image: "/images/projets/fractalens.gif",
    membres: dreamTeam
  },
  {
    id: "cabinet-medical",
    titre: { fr: "Application de cabinet médical", en: "Medical Clinic Management Application" },
    type: { fr: "Projet universitaire, en équipe · Java", en: "Academic team project · Java" },
    description: {
      fr: "Conception et développement d'une application Java pour la gestion administrative et médicale d'un cabinet.",
      en: "Design and development of a Java application for the administrative and medical management of a clinic."
    },
    lien: "https://github.com/maxence-beauvais/gestion-cabinet-medical",
    categories: "universitaire",
    image: "/images/projets/cabinet.jpg",
    membres: dreamTeam
  },
  {
    id: "otakulist",
    titre: { fr: "OtakuList (en cours)", en: "OtakuList (In progress)" },
    type: { fr: "Projet universitaire, en équipe · PHP, Laravel", en: "Academic team project · PHP, Laravel" },
    description: {
      fr: "Conception d'une application de gestion de mangas et animes avec système de notation, listes personnalisées et recommandations.",
      en: "Development of a manga and anime management application featuring rating systems, custom lists, and recommendations."
    },
    lien: "",
    categories: "universitaire",
    image: "/images/projets/otakulist.jpg",
    membres: dreamTeam
  },
  {
    id: "suivi-finances",
    titre: { fr: "Suivi de finances", en: "Personal Finance Tracker" },
    type: { fr: "Projet personnel · HTML, JavaScript, SQL", en: "Personal project · HTML, JavaScript, SQL" },
    description: {
      fr: "Suivi des dépenses, des revenus et de l'épargne avec tableaux de bord et graphiques. Les données sont stockées en SQL.",
      en: "Expense, income, and savings tracker with dashboards and charts. Data is stored in SQL."
    },
    lien: "",
    categories: "personnel",
    image: "/images/projets/finance.jpg"
  },
  {
    id: "blackjack",
    titre: { fr: "Blackjack en ligne", en: "Online Blackjack" },
    type: { fr: "Projet personnel · HTML, JavaScript, SQL", en: "Personal project · HTML, JavaScript, SQL" },
    description: {
      fr: "Jeu de blackjack dans le navigateur : comptes joueurs, paris et logique de jeu complète.",
      en: "Browser-based blackjack game featuring player accounts, betting, and complete game logic."
    },
    lien: "",
    categories: "personnel",
    image: "/images/projets/blackjack.jpg"
  },
  {
    id: "todo-list",
    titre: { fr: "Todo-List web", en: "Web Todo-List" },
    type: { fr: "Projet personnel · HTML, JavaScript", en: "Personal project · HTML, JavaScript" },
    description: {
      fr: "Application pour créer, valider et ranger ses tâches par catégories.",
      en: "Web application for creating, completing, and organizing tasks by category."
    },
    lien: "https://github.com/maxence-beauvais/todo-list",
    categories: "personnel",
    image: "/images/projets/todolist.png"
  },
  {
    id: "launcher-cs2",
    titre: { fr: "Launcher CS2", en: "CS2 Launcher" },
    type: { fr: "Projet personnel · Python, CustomTkinter", en: "Personal project · Python, CustomTkinter" },
    description: {
      fr: "Lanceur de bureau pour Counter-Strike 2 avec un Rich Presence Discord personnalisé.",
      en: "Desktop launcher for Counter-Strike 2 featuring custom Discord Rich Presence integration."
    },
    lien: "",
    categories: "personnel",
    image: "/images/projets/cs.jpg"
  },
  {
    id: "jeux-javafx",
    titre: { fr: "Jeux en JavaFX", en: "JavaFX Games" },
    type: { fr: "Projet universitaire · Java, JavaFX", en: "Academic project · Java, JavaFX" },
    description: {
      fr: "Pac-Man, Taquin et Puissance 4 avec interface graphique.",
      en: "Pac-Man, Sliding Puzzle (Taquin), and Connect Four featuring graphical user interfaces."
    },
    lien: "",
    categories: "universitaire",
    image: "/images/projets/pacman.jpg"
  }
];

const filtres = [
  { valeur: "tous", fr: "Tous", en: "All" },
  { valeur: "universitaire", fr: "Universitaire", en: "Academic" },
  { valeur: "personnel", fr: "Personnel", en: "Personal" }
];

function Projets() {
  const { lang } = useContext(LangContext);
  const t = (fr, en) => (lang === 'fr' ? fr : en);

  const [filtreActif, setFiltreActif] = useState("tous");
  const [projetOuvert, setProjetOuvert] = useState(null);
  const [membreActif, setMembreActif] = useState(0);

  const projetsFiltres = filtreActif === "tous"
    ? projetsData
    : projetsData.filter((projet) => projet.categories === filtreActif);

  const basculerGroupe = (id) => {
    if (projetOuvert === id) {
      setProjetOuvert(null);
    } else {
      setProjetOuvert(id);
      setMembreActif(0);
    }
  };

  return (
    <section id="projets" className="glass-section">
      <h2>{t("Projets", "Projects")}</h2>

      <div className="filtres">
        {filtres.map((filtre) => (
          <button
            key={filtre.valeur}
            type="button"
            className={`filtre-btn ${filtreActif === filtre.valeur ? 'actif' : ''}`}
            aria-pressed={filtreActif === filtre.valeur}
            onClick={() => setFiltreActif(filtre.valeur)}
          >
            {t(filtre.fr, filtre.en)}
          </button>
        ))}
      </div>

      {projetsFiltres.map((projet) => {
        const ouvert = projetOuvert === projet.id;
        const membre = projet.membres
          ? (projet.membres[membreActif] ?? projet.membres[0])
          : null;
        const titre = projet.titre[lang];

        return (
          <article key={projet.id} className="glass-section projet-carte">
            {projet.image && (
              <img
                src={projet.image}
                alt={titre}
                loading="lazy"
                className="projet-image"
              />
            )}

            <h3>{titre}</h3>

            <p className="small">
              {projet.type[lang]}
              {projet.lien && (
                <> · <a href={projet.lien} target="_blank" rel="noopener noreferrer">
                  {t("Code sur GitHub", "Code on GitHub")}
                </a></>
              )}
              {!projet.lien && (
                <> · {t("Code non public", "Code not public")}</>
              )}
              {projet.membres && (
                <button
                  type="button"
                  className="filtre-btn"
                  aria-expanded={ouvert}
                  onClick={() => basculerGroupe(projet.id)}
                >
                  {ouvert ? t("Masquer le groupe", "Hide team") : t("Voir le groupe", "View team")}
                </button>
              )}
            </p>

            <p>{projet.description[lang]}</p>

            {ouvert && membre && (
              <div className="equipe">
                <p><strong>{t("Membres :", "Members:")}</strong></p>

                <div className="filtres">
                  {projet.membres.map((m, index) => (
                    <button
                      key={`${m.prenom}-${m.nom}`}
                      type="button"
                      className={`filtre-btn ${index === membreActif ? 'actif' : ''}`}
                      aria-pressed={index === membreActif}
                      onClick={() => setMembreActif(index)}
                    >
                      {m.prenom} {m.nom}
                    </button>
                  ))}
                </div>

                <div className="membre-fiche">
                  {membre.photo && (
                    <img
                      className="membre-photo"
                      src={membre.photo}
                      alt={`${membre.prenom} ${membre.nom}`}
                      width="130"
                      height="130"
                    />
                  )}
                  <h4>{membre.prenom} {membre.nom}</h4>
                  <p>{membre.description[lang]}</p>

                  <div className="liens-membre">
                    {membre.github && (
                      <a href={membre.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    )}
                    {membre.linkedin && (
                      <a href={membre.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    )}
                    {membre.portfolio && (
                      <a href={membre.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </article>
        );
      })}

      <p>
        {lang === 'fr' ? (
          <>Mes autres projets sont sur <a href="https://github.com/maxence-beauvais" target="_blank" rel="noopener noreferrer">mon GitHub</a>.</>
        ) : (
          <>My other projects are on <a href="https://github.com/maxence-beauvais" target="_blank" rel="noopener noreferrer">my GitHub</a>.</>
        )}
      </p>
    </section>
  );
}

export default Projets;