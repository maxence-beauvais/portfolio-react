import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

// Image (ou vidéo) en grand et en entier, par-dessus la page, avec suivant / précédent.
// À afficher seulement quand une image est ouverte : la fenêtre s'ouvre dès qu'elle apparaît.
// C'est un <dialog> : la touche Échap et le retour du focus sont gérés par le navigateur.
function Visionneuse({ medias, active, onChange, onClose, lang }) {
  const fenetre = useRef(null);
  const boutonFermer = useRef(null);
  const t = (fr, en) => (lang === 'fr' ? fr : en);
  const media = medias[active];

  useEffect(() => {
    if (!fenetre.current.open) fenetre.current.showModal();
    // Sinon une vidéo prendrait le focus, et les flèches du clavier ne changeraient plus d'image
    boutonFermer.current.focus();
  }, []);

  const avancer = (pas) => onChange((active + pas + medias.length) % medias.length);

  const surTouche = (e) => {
    if (e.target.tagName === 'VIDEO') return; // les flèches servent alors à avancer dans la vidéo
    if (e.key === 'ArrowRight') avancer(1);
    if (e.key === 'ArrowLeft') avancer(-1);
  };

  // Un clic sur le fond sombre (et non sur l'image ou les boutons) ferme la fenêtre
  const surClic = (e) => {
    if (e.target === fenetre.current) fenetre.current.close();
  };

  return (
    <dialog
      ref={fenetre}
      className="visionneuse"
      aria-label={t("Image en grand", "Enlarged image")}
      onKeyDown={surTouche}
      onClick={surClic}
      onClose={onClose}
    >
      <figure>
        {media.video ? (
          <video key={media.video} src={media.video} aria-label={media.alt} autoPlay loop muted controls playsInline />
        ) : (
          <img key={media.src} src={media.src} alt={media.alt} />
        )}
        <figcaption aria-live="polite">{media.legende} ({active + 1}/{medias.length})</figcaption>
      </figure>
      <div className="visionneuse-boutons">
        <button type="button" onClick={() => avancer(-1)} aria-label={t("Image précédente", "Previous image")}>
          <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        </button>
        <button type="button" ref={boutonFermer} onClick={() => fenetre.current.close()}>{t("Fermer", "Close")}</button>
        <button type="button" onClick={() => avancer(1)} aria-label={t("Image suivante", "Next image")}>
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </dialog>
  )
}

Visionneuse.propTypes = {
  medias: PropTypes.arrayOf(PropTypes.shape({
    src: PropTypes.string,
    video: PropTypes.string,
    alt: PropTypes.string.isRequired,
    legende: PropTypes.string.isRequired
  })).isRequired,
  active: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  lang: PropTypes.string.isRequired
};

export default Visionneuse
