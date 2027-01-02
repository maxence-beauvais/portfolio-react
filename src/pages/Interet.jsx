import { useContext, useState } from 'react'
import PropTypes from 'prop-types'
import { Link, useParams } from 'react-router-dom'
import { LangContext } from '../context/LangContext'
import usePageMeta from '../hooks/usePageMeta'
import interets from '../data/interets'
import NotFound from './NotFound'
import Wrapped from '../components/Wrapped'
import Drapeau from '../components/Drapeau'
import Visionneuse from '../components/Visionneuse'
import MentionJeu from '../components/MentionJeu'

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
    })
  }).isRequired,
  lang: PropTypes.string.isRequired
};

// Carte joueurs : même style que la carte d'équipe (classe equipe-<theme>),
// pastilles pour choisir un joueur, puis sa fiche.
function CarteJoueurs({ joueurs, lang }) {
  const [actif, setActif] = useState(0);
  const joueur = joueurs.liste[actif];

  return (
    <article className={`carte-equipe carte-joueurs${joueurs.theme ? ` equipe-${joueurs.theme}` : ''}`}>
      <div>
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
      </div>

      <div className="fiche-joueur" aria-live="polite">
        <h4>
          {joueur.prenom} <span className="fiche-joueur-pseudo">&quot;{joueur.pseudo}&quot;</span> {joueur.nom}
        </h4>
        <span className="fiche-joueur-role">{joueur.role[lang]}</span>
        {joueur.description && <p className="fiche-joueur-description">{joueur.description[lang]}</p>}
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

// Une photo (ou vidéo) de voyage : un clic l'affiche en grand et en entier.
// Si le fichier n'existe pas encore, un cadre « Photo à venir » la remplace ; en dev,
// il indique le chemin où mettre le fichier.
// Une vidéo tourne en boucle, sans son, comme les clips des jeux.
function PhotoVoyage({ photo, lang, onOuvrir }) {
  const [ok, setOk] = useState(true);
  const chemin = photo.video || photo.src;

  // Si l'utilisateur a demandé de réduire les animations, la vidéo ne démarre pas ici :
  // il la lance lui-même une fois ouverte en grand.
  const reduire = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <figure className="pays-photo">
      {ok ? (
        <button
          type="button"
          className="pays-photo-cadre"
          onClick={onOuvrir}
          aria-label={lang === 'fr' ? `Voir en grand : ${photo.alt.fr}` : `Enlarge: ${photo.alt.en}`}
        >
          {photo.video ? (
            <video
              src={photo.video}
              autoPlay={!reduire}
              loop
              muted
              playsInline
              preload="metadata"
              onError={() => setOk(false)}
            />
          ) : (
            <img src={photo.src} alt="" loading="lazy" onError={() => setOk(false)} />
          )}
          <span className="pays-photo-loupe" aria-hidden="true"><i className="fa-solid fa-expand"></i></span>
        </button>
      ) : (
        <div className="pays-photo-cadre">
          <div className="pays-photo-vide">
            <i className="fa-solid fa-camera" aria-hidden="true"></i>
            <span>{lang === 'fr' ? "Photo à venir" : "Photo coming soon"}</span>
            {import.meta.env.DEV && <code>public{chemin}</code>}
          </div>
        </div>
      )}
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
  lang: PropTypes.string.isRequired,
  onOuvrir: PropTypes.func.isRequired
};

// Carte d'une destination : drapeau + nom, texte, puis photos.
function CartePays({ pays, lang }) {
  const [ouverte, setOuverte] = useState(null); // numéro de la photo en grand, null si fermé

  return (
    <article className={`carte-pays${pays.theme ? ` pays-${pays.theme}` : ''}`}>
      <div className="carte-pays-corps">
        <div>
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
        </div>
        {pays.photos && pays.photos.length > 0 && (
          <div className="pays-photos">
            {pays.photos.map((photo, index) => (
              <PhotoVoyage
                key={photo.video || photo.src}
                photo={photo}
                lang={lang}
                onOuvrir={() => setOuverte(index)}
              />
            ))}
          </div>
        )}
      </div>

      {ouverte !== null && (
        <Visionneuse
          medias={pays.photos.map((p) => ({
            src: p.src,
            video: p.video,
            alt: p.alt[lang],
            legende: p.lieu ? p.lieu[lang] : p.alt[lang]
          }))}
          active={ouverte}
          onChange={setOuverte}
          onClose={() => setOuverte(null)}
          lang={lang}
        />
      )}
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
    <div className="page">
      <p>
        <Link to="/#atouts" className="retour">
          <i className="fa-solid fa-arrow-left"></i> {lang === 'fr' ? "Retour au portfolio" : "Back to portfolio"}
        </Link>
      </p>

      <div className="page-entete">
        <h1><i className={interet.icone} aria-hidden="true"></i> {interet.titre[lang]}</h1>
        <p className="interet-resume">{interet.resume[lang]}</p>
        <nav className="filtres" aria-label={lang === 'fr' ? "Autres centres d'intérêt" : "Other interests"}>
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
      </div>

      {interet.image && (
        <img
          src={interet.image}
          alt={interet.titre[lang]}
          className="interet-image"
          loading="lazy"
        />
      )}

      {interet.sections.map((section) => (
        <section key={section.titre.fr} className={`page-section${section.photo ? ' section-photo' : ''}`}>
          {section.photo && <img src={section.photo} alt="" loading="lazy" />}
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
            <>
              <div className="cartes-jeux">
                {section.jeux.map((jeu) => (
                  <CarteJeu key={jeu.nom} jeu={jeu} lang={lang} />
                ))}
              </div>
              {section.jeux.map((jeu) => <MentionJeu key={jeu.nom} jeu={jeu} lang={lang} />)}
            </>
          )}
        </section>
      ))}
    </div>
  )
}

export default Interet
