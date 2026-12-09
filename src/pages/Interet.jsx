import { useContext, useState } from 'react'
import PropTypes from 'prop-types'
import { Link, useParams } from 'react-router-dom'
import { LangContext } from '../context/LangContext'
import usePageMeta from '../hooks/usePageMeta'
import interets from '../data/interets'
import NotFound from './NotFound'
import Wrapped from '../components/Wrapped'
import Drapeau from '../components/Drapeau'

// Carte d'équipe : logo à gauche, texte à droite.
// Si le logo est introuvable, on affiche les initiales de l'équipe à la place.
function CarteEquipe({ equipe, lang }) {
  const [logoOk, setLogoOk] = useState(Boolean(equipe.logo));
  const initiales = equipe.nom.split(' ').map((mot) => mot[0]).join('');

  return (
    <article className={`carte-equipe${equipe.theme ? ` equipe-${equipe.theme}` : ''}`}>
      <div className="carte-equipe-haut">
        <div className="carte-equipe-logo">
          {logoOk ? (
            <img src={equipe.logo} alt={`Logo ${equipe.nom}`} onError={() => setLogoOk(false)} />
          ) : (
            <span aria-hidden="true">{initiales}</span>
          )}
        </div>
        <div className="carte-equipe-texte">
          {equipe.badge && <span className="carte-equipe-badge">{equipe.badge[lang]}</span>}
          <h3>{equipe.nom}</h3>
          <p>{equipe.texte[lang]}</p>
        </div>
      </div>

      {equipe.saison && (
        <div className="carte-equipe-saison">
          <h4>{equipe.saison.titre[lang]}</h4>
          <p>{equipe.saison.texte[lang]}</p>
          <ul className="carte-equipe-titres" aria-label={lang === 'fr' ? "Titres remportés" : "Titles won"}>
            {equipe.saison.titres.map((t) => (
              <li key={t.nom} className={t.major ? 'major' : undefined}>
                <i className="fa-solid fa-trophy" aria-hidden="true"></i> {t.nom}
              </li>
            ))}
          </ul>
        </div>
      )}

      {equipe.photos && equipe.photos.length > 0 && (
        <OngletsPhotos photos={equipe.photos} lang={lang} id={equipe.nom} />
      )}
    </article>
  )
}

CarteEquipe.propTypes = {
  equipe: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    logo: PropTypes.string,
    theme: PropTypes.string,
    badge: PropTypes.object,
    texte: PropTypes.object.isRequired,
    saison: PropTypes.shape({
      titre: PropTypes.object.isRequired,
      texte: PropTypes.object.isRequired,
      titres: PropTypes.arrayOf(PropTypes.shape({
        nom: PropTypes.string.isRequired,
        major: PropTypes.bool
      })).isRequired
    }),
    photos: PropTypes.array
  }).isRequired,
  lang: PropTypes.string.isRequired
};

// Onglets photo : un bouton par photo, une seule photo affichée à la fois.
// Si une photo est introuvable (ex. en prod, où les photos non libres de droits
// ne sont pas publiées), un cadre avec le trophée et le nom du tournoi la remplace.
function OngletsPhotos({ photos, lang, id }) {
  const [actif, setActif] = useState(0);
  const [manquantes, setManquantes] = useState({});
  const prefixe = `photos-${id.replace(/\s+/g, '-').toLowerCase()}`;
  const photo = photos[actif];

  // Flèches gauche/droite pour passer d'un onglet à l'autre au clavier
  const surTouche = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const suivant = (actif + (e.key === 'ArrowRight' ? 1 : -1) + photos.length) % photos.length;
    setActif(suivant);
    document.getElementById(`${prefixe}-onglet-${suivant}`)?.focus();
  };

  return (
    <div className="onglets-photos">
      <div role="tablist" aria-label={lang === 'fr' ? "Photos des trophées" : "Trophy photos"} onKeyDown={surTouche}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            role="tab"
            id={`${prefixe}-onglet-${i}`}
            aria-selected={i === actif}
            aria-controls={`${prefixe}-panneau`}
            tabIndex={i === actif ? 0 : -1}
            className={`onglet${i === actif ? ' actif' : ''}`}
            onClick={() => setActif(i)}
          >
            <i className="fa-solid fa-trophy" aria-hidden="true"></i> {p.onglet}
          </button>
        ))}
      </div>

      <figure
        role="tabpanel"
        id={`${prefixe}-panneau`}
        aria-labelledby={`${prefixe}-onglet-${actif}`}
        className="onglet-panneau"
      >
        {manquantes[photo.src] ? (
          <div className="photo-a-venir">
            <i className="fa-solid fa-trophy" aria-hidden="true"></i>
            <strong>{photo.onglet}</strong>
            <span>{photo.alt[lang]}</span>
          </div>
        ) : (
          <img
            src={photo.src}
            alt={photo.alt[lang]}
            loading="lazy"
            onError={() => setManquantes((m) => ({ ...m, [photo.src]: true }))}
          />
        )}
        {photo.credit && !manquantes[photo.src] && (
          <figcaption>{lang === 'fr' ? "Photo" : "Photo"} : {photo.credit}</figcaption>
        )}
      </figure>
    </div>
  )
}

OngletsPhotos.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.shape({
    onglet: PropTypes.string.isRequired,
    src: PropTypes.string.isRequired,
    alt: PropTypes.object.isRequired,
    credit: PropTypes.string
  })).isRequired,
  lang: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired
};

// Photo d'un joueur, avec une silhouette si le fichier est introuvable.
// La « key » donnée par le parent remet l'état à zéro à chaque changement de joueur.
function PhotoJoueur({ joueur }) {
  const [ok, setOk] = useState(Boolean(joueur.photo));
  const nomComplet = `${joueur.prenom} "${joueur.pseudo}" ${joueur.nom}`;

  return ok ? (
    <img src={joueur.photo} alt={nomComplet} onError={() => setOk(false)} />
  ) : (
    <i className="fa-solid fa-user" aria-hidden="true"></i>
  )
}

PhotoJoueur.propTypes = {
  joueur: PropTypes.shape({
    prenom: PropTypes.string.isRequired,
    pseudo: PropTypes.string.isRequired,
    nom: PropTypes.string.isRequired,
    photo: PropTypes.string
  }).isRequired
};

// Carte joueurs : même style que la carte d'équipe (classe equipe-<theme>),
// pastilles pour choisir un joueur, puis sa fiche : texte à gauche, photo à droite.
function CarteJoueurs({ joueurs, lang }) {
  const [actif, setActif] = useState(0);
  const joueur = joueurs.liste[actif];

  return (
    <article className={`carte-equipe carte-joueurs${joueurs.theme ? ` equipe-${joueurs.theme}` : ''}`}>
      {joueurs.badge && <span className="carte-equipe-badge">{joueurs.badge[lang]}</span>}
      {joueurs.titre && <h3 className="carte-joueurs-titre">{joueurs.titre}</h3>}

      <div className="carte-joueurs-choix" role="group" aria-label={lang === 'fr' ? "Choisir un joueur" : "Choose a player"}>
        {joueurs.liste.map((j, i) => (
          <button
            key={j.pseudo}
            type="button"
            className={`joueur-btn${i === actif ? ' actif' : ''}`}
            aria-pressed={i === actif}
            onClick={() => setActif(i)}
          >
            {j.pseudo}
          </button>
        ))}
      </div>

      <div className="fiche-joueur" aria-live="polite">
        <div className="fiche-joueur-texte">
          <h4>
            {joueur.prenom} <span className="fiche-joueur-pseudo">&quot;{joueur.pseudo}&quot;</span> {joueur.nom}
          </h4>
          <span className="fiche-joueur-role">{joueur.role[lang]}</span>
          {joueur.description && <p className="fiche-joueur-description">{joueur.description[lang]}</p>}
        </div>
        <div className="fiche-joueur-photo">
          <PhotoJoueur key={joueur.pseudo} joueur={joueur} />
        </div>
      </div>
    </article>
  )
}

CarteJoueurs.propTypes = {
  joueurs: PropTypes.shape({
    theme: PropTypes.string,
    badge: PropTypes.object,
    titre: PropTypes.string,
    liste: PropTypes.arrayOf(PropTypes.shape({
      prenom: PropTypes.string.isRequired,
      pseudo: PropTypes.string.isRequired,
      nom: PropTypes.string.isRequired,
      role: PropTypes.object.isRequired,
      photo: PropTypes.string,
      description: PropTypes.object
    })).isRequired
  }).isRequired,
  lang: PropTypes.string.isRequired
};

// Haut de la carte de jeu : le clip s'il existe, sinon l'image, sinon une bannière
// aux couleurs du jeu. Si un fichier est introuvable (ex. image gardée en local
// et absente en prod), on passe automatiquement au suivant.
function MediaJeu({ jeu, lang }) {
  const [clipOk, setClipOk] = useState(Boolean(jeu.clip));
  const [imageOk, setImageOk] = useState(Boolean(jeu.image));

  if (clipOk) {
    // Le clip tourne en boucle, sans son, comme un GIF. Si l'utilisateur a demandé
    // de réduire les animations, il ne démarre pas tout seul : il garde les contrôles.
    const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return (
      <video
        className="carte-jeu-image"
        src={jeu.clip}
        poster={imageOk ? jeu.image : undefined}
        autoPlay={!reduire}
        loop
        muted
        controls={reduire}
        playsInline
        preload={reduire ? 'metadata' : 'auto'}
        aria-label={lang === 'fr' ? `Clip de mes meilleurs moments sur ${jeu.nom}` : `Clip of my best moments in ${jeu.nom}`}
        onError={() => setClipOk(false)}
      />
    )
  }

  if (imageOk) {
    return (
      <img src={jeu.image} alt={jeu.nom} className="carte-jeu-image" loading="lazy" onError={() => setImageOk(false)} />
    )
  }

  return (
    <div className="carte-jeu-image carte-jeu-banniere" aria-hidden="true">
      <i className={jeu.icone || 'fa-solid fa-gamepad'}></i>
      <span>{jeu.nom}</span>
    </div>
  )
}

MediaJeu.propTypes = {
  jeu: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    clip: PropTypes.string,
    image: PropTypes.string,
    icone: PropTypes.string
  }).isRequired,
  lang: PropTypes.string.isRequired
};

// Carte de jeu : clip ou image en haut, nom + étiquette + texte en dessous.
function CarteJeu({ jeu, lang }) {
  return (
    <article className={`carte-jeu${jeu.theme ? ` jeu-${jeu.theme}` : ''}`}>
      <MediaJeu jeu={jeu} lang={lang} />
      <div className="carte-jeu-corps">
        {jeu.tag && <span className="carte-jeu-tag">{jeu.tag[lang]}</span>}
        <h3>{jeu.nom}</h3>
        <p>{jeu.texte[lang]}</p>
      </div>
    </article>
  )
}

CarteJeu.propTypes = {
  jeu: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    theme: PropTypes.string,
    clip: PropTypes.string,
    image: PropTypes.string,
    icone: PropTypes.string,
    tag: PropTypes.object,
    texte: PropTypes.object.isRequired
  }).isRequired,
  lang: PropTypes.string.isRequired
};

// Une photo (ou vidéo) de voyage, remplacée par un cadre « Photo à venir » si le
// fichier n'existe pas encore. En dev, le cadre indique le chemin où mettre le fichier.
// Une vidéo tourne en boucle, sans son, comme les clips des jeux.
function PhotoVoyage({ photo, lang }) {
  const [ok, setOk] = useState(true);
  const chemin = photo.video || photo.src;

  let media;
  if (!ok) {
    media = (
      <div className="pays-photo-vide">
        <i className="fa-solid fa-camera" aria-hidden="true"></i>
        <span>{lang === 'fr' ? "Photo à venir" : "Photo coming soon"}</span>
        {import.meta.env.DEV && <code>public{chemin}</code>}
      </div>
    );
  } else if (photo.video) {
    // Si l'utilisateur a demandé de réduire les animations, pas de lecture auto : il garde les contrôles.
    const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    media = (
      <video
        src={photo.video}
        autoPlay={!reduire}
        loop
        muted
        controls={reduire}
        playsInline
        preload="metadata"
        aria-label={photo.alt[lang]}
        onError={() => setOk(false)}
      />
    );
  } else {
    media = <img src={photo.src} alt={photo.alt[lang]} loading="lazy" onError={() => setOk(false)} />;
  }

  return (
    <figure className="pays-photo">
      <div className="pays-photo-cadre">{media}</div>
      {photo.lieu && (
        <figcaption className="pays-photo-lieu">
          <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
          {photo.lieu[lang]}
        </figcaption>
      )}
    </figure>
  )
}

PhotoVoyage.propTypes = {
  photo: PropTypes.shape({
    src: PropTypes.string,
    video: PropTypes.string,
    lieu: PropTypes.object,
    alt: PropTypes.object.isRequired
  }).isRequired,
  lang: PropTypes.string.isRequired
};

// Carte d'une destination : drapeau + nom, texte, puis photos.
function CartePays({ pays, lang }) {
  return (
    <article className={`carte-pays${pays.theme ? ` pays-${pays.theme}` : ''}`}>
      <div className="carte-pays-corps">
        <div className="carte-pays-entete">
          <h3>
            {pays.theme && <Drapeau pays={pays.theme} nom={lang === 'fr' ? `Drapeau : ${pays.nom.fr}` : `Flag: ${pays.nom.en}`} />}
            {pays.nom[lang]}
          </h3>
          {pays.annee && <span className="carte-pays-annee">{typeof pays.annee === 'string' ? pays.annee : pays.annee[lang]}</span>}
        </div>
        {pays.sousTitre && <p className="carte-pays-sous-titre">{pays.sousTitre[lang]}</p>}
        <p>{pays.texte[lang]}</p>
        {pays.villes && pays.villes.length > 0 && (
          <ul className="pays-villes" aria-label={lang === 'fr' ? 'Villes visitées' : 'Cities visited'}>
            {pays.villes.map((ville) => (
              <li key={ville.fr}>
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                {ville[lang]}
              </li>
            ))}
          </ul>
        )}
        {pays.photos && pays.photos.length > 0 && (
          <div className="pays-photos">
            {pays.photos.map((photo) => (
              <PhotoVoyage key={photo.video || photo.src}photo={photo} lang={lang} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

CartePays.propTypes = {
  pays: PropTypes.shape({
    nom: PropTypes.object.isRequired,
    sousTitre: PropTypes.object,
    theme: PropTypes.string,
    annee: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    texte: PropTypes.object.isRequired,
    villes: PropTypes.array,
    photos: PropTypes.array
  }).isRequired,
  lang: PropTypes.string.isRequired
};

function Interet() {
  const { slug } = useParams();
  const { lang } = useContext(LangContext);
  const interet = interets.find((i) => i.slug === slug);

  usePageMeta({
    title: interet ? `${interet.titre[lang]} – Maxence Beauvais` : undefined,
    description: interet ? interet.resume[lang] : undefined,
    path: interet ? `/interets/${interet.slug}` : undefined
  });

  if (!interet) return <NotFound />;

  return (
    <>
      <p>
        <Link to="/#atouts" className="retour">
          <i className="fa-solid fa-arrow-left"></i> {lang === 'fr' ? "Retour au portfolio" : "Back to portfolio"}
        </Link>
      </p>

      <section className="glass-section interet">
        <h1><i className={interet.icone}></i> {interet.titre[lang]}</h1>
        <p className="interet-resume">{interet.resume[lang]}</p>

        {interet.image && (
          <img
            src={interet.image}
            alt={interet.titre[lang]}
            className="interet-image"
            loading="lazy"
          />
        )}

        {interet.sections.map((section) => (
          <div key={section.titre.fr}>
            <h2>{section.titre[lang]}</h2>
            {section.texte && <p>{section.texte[lang]}</p>}
            {section.equipes && section.equipes.map((equipe) => (
              <CarteEquipe key={equipe.nom} equipe={equipe} lang={lang} />
            ))}
            {section.joueurs && <CarteJoueurs joueurs={section.joueurs} lang={lang} />}
            {section.pays && (
              <div className="cartes-pays">
                {section.pays.map((p) => (
                  <CartePays key={p.nom.fr} pays={p} lang={lang} />
                ))}
              </div>
            )}
            {section.wrapped &&<Wrapped donnees={section.wrapped} lang={lang} />}
            {section.jeux && (
              <div className="cartes-jeux">
                {section.jeux.map((jeu) => (
                  <CarteJeu key={jeu.nom} jeu={jeu} lang={lang} />
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      <nav className="filtres interets-nav" aria-label={lang === 'fr' ? "Autres centres d'intérêt" : "Other interests"}>
        {interets.map((i) => (
          <Link
            key={i.slug}
            to={`/interets/${i.slug}`}
            className={`filtre-btn${i.slug === interet.slug ? ' actif' : ''}`}
            aria-current={i.slug === interet.slug ? 'page' : undefined}
          >
            <i className={i.icone}></i> {i.titre[lang]}
          </Link>
        ))}
      </nav>
    </>
  )
}

export default Interet
