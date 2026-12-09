import { LangContext } from '../context/LangContext'; 
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import interets from '../data/interets'

function Atouts() {

    const { lang } = useContext(LangContext);

    return (
        <section id="atouts" className="glass-section">
            <h2>{lang === 'fr' ? "Atouts et centres d'intérêt" : "Strengths & Interests"}</h2>
            <p><strong>{lang === 'fr' ? "Atouts :" : "Strengths :"}</strong> {lang === 'fr' ? "détermination, autonomie, esprit d'équipe, sens de l'organisation." : "determination, autonomy, teamwork, organizational skills."}</p>
            <p><strong>{lang === 'fr' ? "Centres d'intérêt :" : "Interests :"}</strong></p>
            <div className="filtres interets-nav">
                {interets.map((i) => (
                    <Link key={i.slug} to={`/interets/${i.slug}`} className="filtre-btn">
                        <i className={i.icone}></i> {i.titre[lang]}
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Atouts