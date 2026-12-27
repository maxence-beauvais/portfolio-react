import { LangContext } from '../context/LangContext';
import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import projets from '../data/projets';
import VisuelProjet from './VisuelProjet';

const filtres = [
  { valeur: "tous", fr: "Tous", en: "All" },
  { valeur: "universitaire", fr: "Universitaire", en: "Academic" },
  { valeur: "personnel", fr: "Personnel", en: "Personal" }
];

function Projets() {
  const { lang } = useContext(LangContext);
  const t = (fr, en) => (lang === 'fr' ? fr : en);

  const [filtreActif, setFiltreActif] = useState("tous");

  const projetsFiltres = filtreActif === "tous"
    ? projets
    : projets.filter((projet) => projet.categories === filtreActif);

  return (
    <section id="projets">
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

      <div className="projets-grille">
        {projetsFiltres.map((projet) => (
          <article key={projet.id} className="glass-section projet-carte">
            <VisuelProjet projet={projet} lang={lang} className="projet-image" />

            <div className="projet-texte">
              {/* Le lien du titre s'étend à toute la carte (voir .projet-lien dans style.css). */}
              <h3>
                <Link to={`/projets/${projet.id}`} className="projet-lien">
                  {projet.titre[lang]}&nbsp;<i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </h3>

              <p>{projet.description[lang]}</p>

              {projet.membres && (
                <p className="projet-membres">
                  <i className="fa-solid fa-users" aria-hidden="true"></i>
                  {t("Avec ", "With ")}{projet.membres.map((m) => m.prenom).join(", ")}
                </p>
              )}

              <div className="projet-bas">
                <ul className="etiquettes" aria-label={t("Technologies", "Technologies")}>
                  {projet.technos.map((techno) => <li key={techno}>{techno}</li>)}
                </ul>
                {projet.lien ? (
                  <a href={projet.lien} target="_blank" rel="noopener noreferrer">{t("Code sur GitHub", "Code on GitHub")}</a>
                ) : (
                  <span className="small">{t("Code non public", "Code not public")}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="projets-github">
        <a href="https://github.com/maxence-beauvais" target="_blank" rel="noopener noreferrer" className="filtre-btn">
          <i className="fa-brands fa-github" aria-hidden="true"></i>
          {t("Mes autres projets sur GitHub", "My other projects on GitHub")}
        </a>
      </p>
    </section>
  );
}

export default Projets;