import PropTypes from 'prop-types'

// Mention légale demandée par l'éditeur d'un jeu, affichée en petit sous ses images.
// Rien ne s'affiche si le jeu n'en a pas ("mention" dans src/data/interets.js).
function MentionJeu({ jeu, lang }) {
  if (!jeu.mention) return null;

  return <p className="small mention-jeu">{jeu.nom}{lang === 'fr' ? " : " : ": "}{jeu.mention[lang]}</p>
}

MentionJeu.propTypes = {
  jeu: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    mention: PropTypes.object
  }).isRequired,
  lang: PropTypes.string.isRequired
};

export default MentionJeu
