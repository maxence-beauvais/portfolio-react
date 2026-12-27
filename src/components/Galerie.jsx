import { useState } from 'react'
import PropTypes from 'prop-types'
import Visionneuse from './Visionneuse'

// Galerie d'un projet : des vignettes, et la capture en grand quand on clique dessus.
function Galerie({ captures, lang }) {
  const [ouverte, setOuverte] = useState(null); // numéro de la capture en grand, null si fermé

  return (
    <>
      <ul className="galerie">
        {captures.map((c, index) => (
          <li key={c.src}>
            <button type="button" className="galerie-vignette" onClick={() => setOuverte(index)}>
              <img src={c.src} alt="" loading="lazy" />
              <span>{c.legende[lang]}</span>
            </button>
          </li>
        ))}
      </ul>

      {ouverte !== null && (
        <Visionneuse
          medias={captures.map((c) => ({ src: c.src, alt: c.legende[lang], legende: c.legende[lang] }))}
          active={ouverte}
          onChange={setOuverte}
          onClose={() => setOuverte(null)}
          lang={lang}
        />
      )}
    </>
  )
}

Galerie.propTypes = {
  captures: PropTypes.arrayOf(PropTypes.shape({
    src: PropTypes.string.isRequired,
    legende: PropTypes.object.isRequired
  })).isRequired,
  lang: PropTypes.string.isRequired
};

export default Galerie
