import { useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import interets from '../data/interets'
import MentionJeu from './MentionJeu'

const auHasard = (liste) => liste[Math.floor(Math.random() * liste.length)];

// Visuel d'une tuile : l'image prévue, sinon l'aperçu d'un jeu ou une photo de voyage au hasard.
function choisirVisuel(interet) {
  if (interet.visuel) return { src: interet.visuel, cadrage: interet.cadrage };

  const apercus = interet.sections.flatMap((s) => s.jeux ?? []).filter((j) => j.apercu);
  if (apercus.length > 0) {
    const jeu = auHasard(apercus);
    return { video: jeu.apercu, jeu };
  }

  // Les vidéos de voyage n'ont pas de "src" : on ne garde que les photos.
  const photos = interet.sections.flatMap((s) => s.pays ?? []).flatMap((p) => p.photos ?? []).filter((p) => p.src);
  return photos.length > 0 ? auHasard(photos) : {};
}

// Le titre de la tuile suffit à la décrire : le visuel est décoratif.
function VisuelTuile({ visuel }) {
  if (visuel.video) {
    // Comme les autres vidéos du site : en boucle et sans son,
    // sauf si l'utilisateur a demandé de réduire les animations.
    const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return (
      <video
        src={visuel.video}
        poster={visuel.video.replace('.mp4', '.jpg')}
        autoPlay={!reduire}
        loop
        muted
        playsInline
        preload={reduire ? 'none' : 'auto'}
        aria-hidden="true"
        tabIndex={-1}
      />
    )
  }

  if (!visuel.src) return null;

  return <img src={visuel.src} alt="" loading="lazy" style={{ objectPosition: visuel.cadrage }} />
}

VisuelTuile.propTypes = {
  visuel: PropTypes.shape({
    src: PropTypes.string,
    video: PropTypes.string,
    cadrage: PropTypes.string
  }).isRequired
};

// Artistes les plus écoutés, du plus grand au plus petit (tuile Musique).
// Décoratif lui aussi : la liste complète est sur la page Musique.
function ArtistesTuile({ interet }) {
  const artistes = interet.sections.find((s) => s.wrapped)?.wrapped.artistes;
  if (!artistes) return null;

  return (
    <span className="tuile-artistes" aria-hidden="true">
      {artistes.slice(0, 5).map((a) => <span key={a.nom}>{a.nom}</span>)}
    </span>
  )
}

ArtistesTuile.propTypes = {
  interet: PropTypes.shape({
    sections: PropTypes.array.isRequired
  }).isRequired
};

// Centres d'intérêt de l'accueil. À la souris ou au clavier, la tuile visée s'agrandit
// et montre son résumé ; sur écran tactile, les tuiles restent en grille (voir style.css).
function TuilesInterets({ lang }) {
  const [ouverte, setOuverte] = useState('voyage');

  // Tiré une seule fois par visite, pour que les visuels ne changent pas au survol.
  const [visuels] = useState(() => Object.fromEntries(interets.map((i) => [i.slug, choisirVisuel(i)])));
  const jeux = Object.values(visuels).flatMap((v) => v.jeu ?? []);

  return (
    <>
      <div className="tuiles">
        {interets.map((i) => (
          <Link
            key={i.slug}
            to={`/interets/${i.slug}`}
            className={`tuile${i.slug === ouverte ? ' ouverte' : ''}`}
            onMouseEnter={() => setOuverte(i.slug)}
            onFocus={() => setOuverte(i.slug)}
          >
            <VisuelTuile visuel={visuels[i.slug]} />
            <ArtistesTuile interet={i} />
            <span className="tuile-texte">
              <span className="tuile-titre"><i className={i.icone} aria-hidden="true"></i>{i.titre[lang]}</span>
              <span className="tuile-legende">{i.legende[lang]}</span>
              <span className="tuile-resume">
                <span>
                  <span>{i.resume[lang]}</span>
                  <strong>{lang === 'fr' ? "Découvrir" : "Discover"} →</strong>
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
      {jeux.map((jeu) => <MentionJeu key={jeu.nom} jeu={jeu} lang={lang} />)}
    </>
  )
}

TuilesInterets.propTypes = {
  lang: PropTypes.string.isRequired
};

export default TuilesInterets
