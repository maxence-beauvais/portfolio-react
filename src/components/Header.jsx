import { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import { LangContext } from "../context/LangContext";

const liens = [
    { id: "apropos", fr: "À propos", en: "About" },
    { id: "projets", fr: "Projets", en: "Projects" },
    { id: "competences", fr: "Compétences", en: "Skills" },
    { id: "contact", fr: "Contact", en: "Contact" }
];

// Section de l'accueil en cours de lecture : la dernière dont le haut a dépassé le tiers de l'écran.
// Tout en bas de la page, c'est forcément la dernière section.
function sectionEnCours() {
    const sections = [...document.querySelectorAll("main section[id]")];
    const enBas = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (enBas) return sections.at(-1)?.id ?? null;
    return sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight / 3).at(-1)?.id ?? null;
}

function Header({ theme, setTheme }) {
    const { lang, setLang } = useContext(LangContext);
    const { pathname } = useLocation();
    const [section, setSection] = useState(null);
    const t = (fr, en) => (lang === "fr" ? fr : en);

    useEffect(() => {
        if (pathname !== "/") return;
        const mettreAJour = () => setSection(sectionEnCours());
        mettreAJour();
        window.addEventListener("scroll", mettreAJour, { passive: true });
        return () => window.removeEventListener("scroll", mettreAJour);
    }, [pathname]);

    const active = pathname === "/" ? section : pathname.startsWith("/projets/") ? "projets" : null;
    const sombre = theme === "dark";

    return (
        <header id="accueil">
            <Link to="/" className="header-nom">Maxence Beauvais</Link>

            <nav className="header-liens" aria-label="Navigation">
                {liens.map((lien) => (
                    <Link
                        key={lien.id}
                        to={`/#${lien.id}`}
                        className={active === lien.id ? "actif" : undefined}
                        aria-current={active === lien.id ? "true" : undefined}
                    >
                        {t(lien.fr, lien.en)}
                    </Link>
                ))}
            </nav>

            <div className="header-actions">
                <a href="https://github.com/maxence-beauvais" target="_blank" rel="noopener noreferrer" className="header-btn" aria-label="GitHub">
                    <i className="fa-brands fa-github" aria-hidden="true"></i>
                </a>
                <a href="https://www.linkedin.com/in/maxence-beauvais/" target="_blank" rel="noopener noreferrer" className="header-btn" aria-label="LinkedIn">
                    <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
                </a>
                <button
                    type="button"
                    className="header-btn"
                    onClick={() => setTheme(sombre ? "light" : "dark")}
                    aria-label={sombre ? t("Passer en mode clair", "Switch to light mode") : t("Passer en mode sombre", "Switch to dark mode")}
                >
                    <i className={`fa-solid ${sombre ? "fa-sun" : "fa-moon"}`} aria-hidden="true"></i>
                </button>
                <button
                    type="button"
                    className="header-btn"
                    onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                    aria-label={t("Switch to English", "Passer en français")}
                    lang={t("en", "fr")}
                >
                    {t("EN", "FR")}
                </button>
            </div>
        </header>
    )
}

Header.propTypes = {
    theme: PropTypes.oneOf(['light', 'dark']).isRequired,
    setTheme: PropTypes.func.isRequired
};

export default Header;
