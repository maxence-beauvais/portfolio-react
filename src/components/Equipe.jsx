import { useState } from 'react'
import PropTypes from 'prop-types'

// Équipe d'un projet : une pastille par personne, puis la fiche de la personne choisie.
function Equipe({ membres, lang }) {
  const [actif, setActif] = useState(0);
  const membre = membres[actif];

  return (
    <div className="equipe">
      <div className="filtres" role="group" aria-label={lang === 'fr' ? "Choisir un membre" : "Choose a member"}>
        {membres.map((m, index) => (
          <button
            key={`${m.prenom}-${m.nom}`}
            type="button"
            className={`filtre-btn ${index === actif ? 'actif' : ''}`}
            aria-pressed={index === actif}
            onClick={() => setActif(index)}
          >
            {m.prenom} {m.nom}
          </button>
        ))}
      </div>

      <div className="membre-fiche" aria-live="polite">
        {membre.photo && (
          <img
            className="membre-photo"
            src={membre.photo}
            alt={`${membre.prenom} ${membre.nom}`}
            width="130"
            height="130"
          />
        )}
        <h3>{membre.prenom} {membre.nom}</h3>
        {membre.description && <p>{membre.description[lang]}</p>}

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
  )
}

Equipe.propTypes = {
  membres: PropTypes.arrayOf(PropTypes.shape({
    prenom: PropTypes.string.isRequired,
    nom: PropTypes.string.isRequired,
    photo: PropTypes.string,
    description: PropTypes.object,
    github: PropTypes.string,
    linkedin: PropTypes.string,
    portfolio: PropTypes.string
  })).isRequired,
  lang: PropTypes.string.isRequired
};

export default Equipe
