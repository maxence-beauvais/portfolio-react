import PropTypes from 'prop-types'

// Image d'un projet, ou vidéo en boucle et sans son si le projet en a une.
// Si l'utilisateur a demandé de réduire les animations, la vidéo reste sur son image fixe.
function VisuelProjet({ projet, lang, className }) {
  const titre = projet.titre[lang];

  if (projet.video) {
    const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return (
      <video
        src={projet.video}
        poster={projet.image}
        aria-label={titre}
        autoPlay={!reduire}
        loop
        muted
        playsInline
        className={className}
      />
    )
  }

  if (!projet.image) return null;

  return (
    <img
      src={projet.image}
      alt={titre}
      loading="lazy"
      className={className}
      style={{ objectPosition: projet.cadrage }}
    />
  )
}

VisuelProjet.propTypes = {
  projet: PropTypes.shape({
    titre: PropTypes.object.isRequired,
    image: PropTypes.string,
    video: PropTypes.string,
    cadrage: PropTypes.string
  }).isRequired,
  lang: PropTypes.string.isRequired,
  className: PropTypes.string
};

export default VisuelProjet
