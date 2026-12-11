import { useContext } from "react";
import { Link } from "react-router-dom";
import { LangContext } from "../context/LangContext";

function Header ( { theme, setTheme }) {
    const { lang, setLang } = useContext(LangContext);
    return (
        <>
        <header id="accueil">
            <nav aria-label="Navigation">
                <Link to="/#apropos">{lang === 'fr' ? 'À propos' : 'About'}</Link>
                <Link to="/#parcours">{lang === 'fr' ? 'Parcours' : 'Experience'}</Link>
                <Link to="/#competences">{lang === 'fr' ? 'Compétences' : 'Skills'}</Link>
                <Link to="/#projets">{lang === 'fr' ? 'Projets' : 'Projects'}</Link>
                <Link to="/#contact">{lang === 'fr' ? 'Contact' : 'Contact'}</Link>
                <a href="https://github.com/maxence-beauvais" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i>GitHub</a>
                <a href="https://www.linkedin.com/in/maxence-beauvais/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i>LinkedIn</a>
                <a href={lang === 'fr' ? "/pdf/cv.pdf" : "/pdf/cv_en.pdf"} target="_blank" rel="noopener noreferrer"><i className="fa fa-address-card"></i>CV (PDF)</a>
            </nav>
            <nav>
                <select className='center-select' name="themes" id="themes-select" value={theme} onChange={(e) => setTheme(e.target.value)}>
                    <option value="light">☀️</option>
                    <option value="dark">🌙</option>
                </select>
                <select className='center-select' name="langues" id="langues-select" value={lang} onChange={(e) => setLang(e.target.value)}>
                    <option value="fr">FR</option>
                    <option value="en">EN</option>
                </select>
            </nav>
        </header>
        </>
    )
}

export default Header;