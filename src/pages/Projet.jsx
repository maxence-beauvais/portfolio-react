import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LangContext } from '../context/LangContext'
import usePageMeta from '../hooks/usePageMeta'
import projets from '../data/projets'
import Equipe from '../components/Equipe'
import Galerie from '../components/Galerie'
import VisuelProjet from '../components/VisuelProjet'
import NotFound from './NotFound'

function Projet() {
  const { slug } = useParams();
  const { lang } = useContext(LangContext);
  const t = (fr, en) => (lang === 'fr' ? fr : en);
  const projet = projets.find((p) => p.id === slug);

  usePageMeta({
    title: projet ? `${projet.titre[lang]} – Maxence Beauvais` : undefined,
    description: projet ? projet.description[lang] : undefined,
    path: projet ? `/projets/${projet.id}` : undefined
  });

  if (!projet) return <NotFound />;

  return (
    <div className="page">
      <p>
        <Link to="/#projets" className="retour">
          <i className="fa-solid fa-arrow-left"></i> {lang === 'fr' ? "Retour aux projets" : "Back to projects"}
        </Link>
      </p>

      <div className="page-entete">
        <h1>{projet.titre[lang]}</h1>
        <p className="small">
          {projet.type[lang]}
          {projet.lien && (
            <> · <a href={projet.lien} target="_blank" rel="noopener noreferrer">
              {t("Code sur GitHub", "Code on GitHub")}
            </a></>
          )}
        </p>
      </div>

      <div className="projet-page">
        <VisuelProjet key={projet.id} projet={projet} lang={lang} className="projet-page-image" />
        <div>
          {projet.presentation[lang].map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
        </div>
      </div>

      {projet.demo && (
        <section className="page-section">
          <h2>{t("Tester l'application", "Try the app")}</h2>
          <iframe
            src={projet.demo}
            title={`${t("Démo", "Demo")} : ${projet.titre[lang]}`}
            loading="lazy"
            className="projet-demo"
          />
          <p className="small">
            {t("Vos données restent dans votre navigateur : rien n'est envoyé.", "Your data stays in your browser: nothing is sent.")}
            {' '}
            <a href={projet.demo} target="_blank" rel="noopener noreferrer">{t("Ouvrir en grand", "Open full screen")}</a>
          </p>
        </section>
      )}

      {projet.captures && (
        <section className="page-section">
          <h2>{t("Galerie", "Gallery")}</h2>
          <Galerie key={projet.id} captures={projet.captures} lang={lang} />
        </section>
      )}

      {/* Blocs sur deux colonnes ; un bloc seul sur la dernière ligne prend toute la largeur. */}
      <div className="projet-blocs">
        {projet.details.map((detail) => (
          <section key={detail.titre.fr} className="glass-section">
            <h2>{detail.titre[lang]}</h2>
            <p>{detail.texte[lang]}</p>
          </section>
        ))}

        {projet.contribution && (
          <section className="glass-section">
            <h2>{t("Ma contribution", "My contribution")}</h2>
            <p>{projet.contribution.texte[lang]}</p>
            <ul className="projet-page-liste">
              {projet.contribution.points[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="glass-section">
          <h2>{t("Fonctionnalités", "Features")}</h2>
          <ul className="projet-page-liste">
            {projet.fonctionnalites[lang].map((fonctionnalite) => (
              <li key={fonctionnalite}>{fonctionnalite}</li>
            ))}
          </ul>
        </section>
      </div>

      {projet.membres && (
        <section className="page-section">
          <h2>{t("Mon équipe", "My team")}</h2>
          {/* La « key » remet la sélection au premier membre à chaque changement de projet. */}
          <Equipe key={projet.id} membres={projet.membres} lang={lang} />
        </section>
      )}

      <nav className="filtres interets-nav" aria-label={lang === 'fr' ? "Autres projets" : "Other projects"}>
        {projets.map((p) => (
          <Link
            key={p.id}
            to={`/projets/${p.id}`}
            className={`filtre-btn${p.id === projet.id ? ' actif' : ''}`}
            aria-current={p.id === projet.id ? 'page' : undefined}
          >
            {p.titre[lang]}
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default Projet
