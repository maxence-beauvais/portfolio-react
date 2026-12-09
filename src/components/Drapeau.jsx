import PropTypes from 'prop-types'

// Drapeaux des cartes de la page Voyage, dessinés en SVG.
// (Les drapeaux en emoji ne s'affichent pas sous Windows, d'où les SVG.)

const drapeaux = {
  // Islande : croix rouge bordée de blanc sur fond bleu (proportions 25:18)
  islande: (
    <svg viewBox="0 0 25 18">
      <rect width="25" height="18" fill="#02529C" />
      <rect x="7" width="4" height="18" fill="#fff" />
      <rect y="7" width="25" height="4" fill="#fff" />
      <rect x="8" width="2" height="18" fill="#DC1E35" />
      <rect y="8" width="25" height="2" fill="#DC1E35" />
    </svg>
  ),
  // Portugal : vert et rouge, sphère armillaire et écu (version simplifiée)
  portugal: (
    <svg viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#DA291C" />
      <rect width="240" height="400" fill="#046A38" />
      <circle cx="240" cy="200" r="80" fill="none" stroke="#FFE900" strokeWidth="18" />
      <path d="M195 145h90v75a45 45 0 0 1-90 0z" fill="#fff" stroke="#DA291C" strokeWidth="14" />
      <path d="M215 165h50v52a25 25 0 0 1-50 0z" fill="#002B7F" />
    </svg>
  ),
  // Tenerife : drapeau des Canaries, blanc, bleu, jaune
  tenerife: (
    <svg viewBox="0 0 3 2">
      <rect width="1" height="2" fill="#fff" />
      <rect x="1" width="1" height="2" fill="#0768A9" />
      <rect x="2" width="1" height="2" fill="#FFCC00" />
    </svg>
  )
};

function Drapeau({ pays, nom }) {
  const svg = drapeaux[pays];
  if (!svg) return null;
  return (
    <span className="drapeau" role="img" aria-label={nom}>
      {svg}
    </span>
  )
}

Drapeau.propTypes = {
  pays: PropTypes.string.isRequired,
  nom: PropTypes.string.isRequired
};

export default Drapeau
