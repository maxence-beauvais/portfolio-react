import { useContext } from 'react'
import { LangContext } from '../context/LangContext'

// Bandeau en haut de l'accueil : photo, nom et l'essentiel de ma recherche de stage, avec le CV et le contact.
function Bandeau() {
  const { lang } = useContext(LangContext);
  const t = (fr, en) => (lang === 'fr' ? fr : en);

  const infos = [
    { icone: "fa-solid fa-calendar-days", texte: t("Dès le 12 avril 2027", "From April 12, 2027") },
    { icone: "fa-solid fa-clock", texte: t("8 à 10 semaines", "8 to 10 weeks") },
    { icone: "fa-solid fa-location-dot", texte: t("Arras, Lens, Lille", "Arras, Lens, Lille (France)") }
  ];

  return (
    <section id="stage" className="bandeau">
      <img
        src="/images/IMG_2894.jpg"
        alt={t("Portrait de Maxence Beauvais", "Portrait of Maxence Beauvais")}
        width="720"
        height="960"
        className="bandeau-photo"
      />
      <div>
        <h1>Maxence Beauvais</h1>
        <p className="bandeau-accroche">
          {t(
            "Étudiant en BUT Informatique, je cherche un stage en développement.",
            "Computer Science student, looking for a development internship."
          )}
        </p>
        <ul className="bandeau-infos">
          {infos.map((info) => (
            <li key={info.icone}><i className={info.icone} aria-hidden="true"></i>{info.texte}</li>
          ))}
        </ul>
        <div className="bandeau-boutons">
          <a href={t("/pdf/cv.pdf", "/pdf/cv_en.pdf")} target="_blank" rel="noopener noreferrer" className="filtre-btn actif">
            <i className="fa-solid fa-file-pdf" aria-hidden="true"></i>{t("Voir mon CV", "View my CV")}
          </a>
          <a href="mailto:maxence.beauvais.info@gmail.com" className="filtre-btn">
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>{t("Me contacter", "Contact me")}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Bandeau
