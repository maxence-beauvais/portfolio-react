import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'

// Compteur qui monte de 0 à "cible" quand l'élément apparaît à l'écran.
// Avant cela, la vraie valeur est affichée (utile pour Google et sans JavaScript).
// Pas d'animation si l'utilisateur a demandé de réduire les animations.
function useCompteur(cible, duree = 1600) {
  const ref = useRef(null);
  const [valeur, setValeur] = useState(cible);

  useEffect(() => {
    const el = ref.current;
    const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduire || !('IntersectionObserver' in window)) {
      setValeur(cible);
      return;
    }

    let frame;
    const observer = new IntersectionObserver(([entree]) => {
      if (!entree.isIntersecting) return;
      observer.disconnect();
      const debut = performance.now();
      const etape = (t) => {
        const p = Math.min((t - debut) / duree, 1);
        const adouci = 1 - Math.pow(1 - p, 3);
        setValeur(Math.round(cible * adouci));
        if (p < 1) frame = requestAnimationFrame(etape);
      };
      frame = requestAnimationFrame(etape);
    }, { threshold: 0.4 });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [cible, duree]);

  return [ref, valeur];
}

function CarteArtiste({ artiste, rang, lang }) {
  const [photoOk, setPhotoOk] = useState(Boolean(artiste.photo));
  const initiales = artiste.nom.split(' ').map((m) => m[0]).join('').slice(0, 2);

  return (
    <li className="wr-artiste">
      <span className="wr-artiste-numero">N°{rang}</span>
      <div className="wr-artiste-photo">
        {photoOk ? (
          <img src={artiste.photo} alt={artiste.nom} onError={() => setPhotoOk(false)} />
        ) : (
          <span aria-hidden="true">{initiales}</span>
        )}
      </div>
      <p className="wr-artiste-nom">{artiste.nom}</p>
      <dl className="wr-artiste-stats">
        <div>
          <dt>{lang === 'fr' ? "Top des fans" : "Top fans"}</dt>
          <dd>{artiste.topFans}</dd>
        </div>
        <div>
          <dt>{lang === 'fr' ? "Rang mondial" : "World rank"}</dt>
          <dd>{artiste.rang}</dd>
        </div>
      </dl>
    </li>
  )
}

CarteArtiste.propTypes = {
  artiste: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    topFans: PropTypes.string,
    rang: PropTypes.string,
    photo: PropTypes.string
  }).isRequired,
  rang: PropTypes.number.isRequired,
  lang: PropTypes.string.isRequired
};

function ListeClassement({ titre, elements, className }) {
  return (
    <div className={`wr-bloc ${className}`}>
      <h3 className="wr-titre">{titre}</h3>
      <ol className="wr-classement">
        {elements.map((e, i) => (
          <li key={`${e.titre}-${e.artiste}`}>
            <span className="wr-rang">{i + 1}</span>
            <span>
              <strong>{e.titre}</strong>
              <small>{e.artiste}</small>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

ListeClassement.propTypes = {
  titre: PropTypes.string.isRequired,
  elements: PropTypes.arrayOf(PropTypes.shape({
    titre: PropTypes.string.isRequired,
    artiste: PropTypes.string.isRequired
  })).isRequired,
  className: PropTypes.string
};

// Récap musical de l'année, façon « Wrapped » : minutes, genres, titres, albums, artistes.
function Wrapped({ donnees, lang }) {
  const [refMinutes, minutes] = useCompteur(donnees.minutes);
  const format = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US');
  const genres = lang === 'en' && donnees.genresEn ? donnees.genresEn : donnees.genres;

  return (
    <div className="wrapped">
      {/* 1. Minutes d'écoute */}
      <div className="wr-bloc wr-minutes" ref={refMinutes}>
        <p className="wr-surtitre">{lang === 'fr' ? "Impressionnant !" : "Impressive!"}</p>
        <p className="wr-grand-chiffre" aria-label={format.format(donnees.minutes)}>
          {format.format(minutes)}
        </p>
        <p className="wr-sous-titre">{lang === 'fr' ? "minutes d'écoute" : "minutes listened"}</p>
        <p className="wr-texte">
          {lang === 'fr' ? (
            <>Je fais partie des <strong>{donnees.topPourcent} %</strong> d&apos;auditeurs qui écoutent le plus de musique, devant <strong>{donnees.auditeursDerriere.fr}</strong> de personnes.</>
          ) : (
            <>I am in the top <strong>{donnees.topPourcent}%</strong> of listeners who listen to the most music, ahead of <strong>{donnees.auditeursDerriere.en}</strong> people.</>
          )}
        </p>
      </div>

      {/* 2. Genres */}
      <div className="wr-bloc wr-genres">
        <h3 className="wr-titre">{lang === 'fr' ? "Mes genres préférés" : "My favourite genres"}</h3>
        <ol>
          {genres.map((g, i) => (
            <li key={g} className={i === 0 ? 'premier' : undefined}>
              <span className="wr-rang">{i + 1}</span> {g}
            </li>
          ))}
        </ol>
      </div>

      {/* 3. Titres et albums */}
      <div className="wr-colonnes">
        <ListeClassement
          titre={lang === 'fr' ? "Mon top titres" : "My top songs"}
          elements={donnees.titres}
          className="wr-titres"
        />
        <ListeClassement
          titre={lang === 'fr' ? "Mon top albums" : "My top albums"}
          elements={donnees.albums}
          className="wr-albums"
        />
      </div>

      {/* 4. Artistes */}
      <div className="wr-bloc wr-artistes-bloc">
        <h3 className="wr-titre">{lang === 'fr' ? "Mon top artistes" : "My top artists"}</h3>
        <ol className="wr-artistes">
          {donnees.artistes.map((a, i) => (
            <CarteArtiste key={a.nom} artiste={a} rang={i + 1} lang={lang} />
          ))}
        </ol>
      </div>

      <p className="wr-source">
        {lang === 'fr'
          ? `Données issues de mon Spotify Wrapped ${donnees.annee}.`
          : `Data from my ${donnees.annee} Spotify Wrapped.`}
      </p>
    </div>
  )
}

Wrapped.propTypes = {
  donnees: PropTypes.shape({
    annee: PropTypes.number.isRequired,
    minutes: PropTypes.number.isRequired,
    topPourcent: PropTypes.number,
    auditeursDerriere: PropTypes.object,
    genres: PropTypes.arrayOf(PropTypes.string).isRequired,
    genresEn: PropTypes.arrayOf(PropTypes.string),
    titres: PropTypes.array.isRequired,
    albums: PropTypes.array.isRequired,
    artistes: PropTypes.array.isRequired
  }).isRequired,
  lang: PropTypes.string.isRequired
};

export default Wrapped
