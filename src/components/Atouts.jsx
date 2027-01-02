import { LangContext } from '../context/LangContext';
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import TuilesInterets from './TuilesInterets'

// Chaque atout est illustré par un exemple concret et un lien pour en voir plus.
const atouts = [
    {
        id: "determination",
        icon: "fa-solid fa-mountain",
        titre: { fr: "Détermination", en: "Determination" },
        texte: {
            fr: "Je vais au bout de ce que je commence, dans le jeu comme dans mes études.",
            en: "I see things through to the end, in games as well as in my studies."
        },
        lien: { vers: "/interets/esport", fr: "Ce qui m'inspire", en: "What inspires me" }
    },
    {
        id: "autonomie",
        icon: "fa-solid fa-compass",
        titre: { fr: "Autonomie", en: "Autonomy" },
        texte: {
            fr: "J'ai appris le JavaScript et React par moi-même : ce portfolio en est le résultat.",
            en: "I taught myself JavaScript and React: this portfolio is the result."
        },
        lien: { vers: "/#projets", fr: "Voir mes projets", en: "See my projects" }
    },
    {
        id: "equipe",
        icon: "fa-solid fa-people-group",
        titre: { fr: "Esprit d'équipe", en: "Teamwork" },
        texte: {
            fr: "Cuborama : une galerie d'art virtuelle créée à six, en deux jours, au Marathon du Web.",
            en: "Cuborama: a virtual art gallery built by a team of six in two days, at a web hackathon."
        },
        lien: { vers: "/projets/cuborama", fr: "Voir Cuborama", en: "See Cuborama" }
    },
    {
        id: "organisation",
        icon: "fa-solid fa-list-check",
        titre: { fr: "Organisation", en: "Organisation" },
        texte: {
            fr: "Je mène de front ma deuxième année de BUT et le tutorat d'étudiants de première année.",
            en: "I combine my second year of studies with tutoring first-year students."
        },
        lien: { vers: "/#experiences", fr: "Voir mon expérience", en: "See my experience" }
    }
];

function Atouts() {

    const { lang } = useContext(LangContext);

    return (
        <section id="atouts" className="glass-section">
            <h2>{lang === 'fr' ? "Atouts et centres d'intérêt" : "Strengths & Interests"}</h2>

            <h3 className="atouts-sous-titre">{lang === 'fr' ? "Atouts" : "Strengths"}</h3>
            <ul className="atouts">
                {atouts.map((a) => (
                    <li key={a.id}>
                        <span className="atout-icone" aria-hidden="true"><i className={a.icon}></i></span>
                        <div>
                            <h4>{a.titre[lang]}</h4>
                            <p>{a.texte[lang]}</p>
                            <Link to={a.lien.vers}>{a.lien[lang]} →</Link>
                        </div>
                    </li>
                ))}
            </ul>

            <h3 className="atouts-sous-titre">{lang === 'fr' ? "Centres d'intérêt" : "Interests"}</h3>
            <TuilesInterets lang={lang} />
        </section>
    )
}

export default Atouts
