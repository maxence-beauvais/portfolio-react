import { LangContext } from '../context/LangContext';
import { useContext } from 'react'

// Un groupe par ligne. "fort: true" met les étiquettes en avant.
const groupes = [
    {
        id: "aise",
        titre: { fr: "À l'aise", en: "Comfortable with" },
        fort: true,
        elements: [
            { nom: "Java", icon: "fa-brands fa-java" },
            { nom: "HTML/CSS", icon: "fa-brands fa-html5" },
            { nom: "SQL", icon: "fa-solid fa-database" },
            { nom: "PHP", icon: "fa-brands fa-php" }
        ]
    },
    {
        id: "progression",
        titre: { fr: "En progression", en: "Improving" },
        elements: [
            { nom: "Python", icon: "fa-brands fa-python" },
            { nom: "JavaScript", icon: "fa-brands fa-js" },
            { nom: "React", icon: "fa-brands fa-react" }
        ]
    },
    {
        id: "frameworks",
        titre: { fr: "Frameworks", en: "Frameworks" },
        elements: [
            { nom: "Laravel", icon: "fa-brands fa-laravel" },
            { nom: "Flask", icon: "fa-solid fa-flask" }
        ]
    },
    {
        id: "bdd",
        titre: { fr: "Bases de données", en: "Databases" },
        elements: [
            { nom: "PostgreSQL", icon: "fa-solid fa-server" },
            { nom: "MySQL", icon: "fa-solid fa-database" }
        ]
    },
    {
        id: "outils",
        titre: { fr: "Outils", en: "Tools" },
        elements: [
            { nom: "Git", icon: "fa-brands fa-git-alt" },
            { nom: "VS Code", icon: "fa-solid fa-code" },
            { nom: "IntelliJ", icon: "fa-solid fa-code" },
            { nom: "Canva", icon: "fa-solid fa-palette" },
            { nom: "Gradle", icon: "fa-solid fa-gears" },
            { nom: "SonarQube", icon: "fa-solid fa-magnifying-glass-chart" }
        ]
    },
    {
        id: "systemes",
        titre: { fr: "Systèmes", en: "Systems" },
        elements: [
            { nom: "Linux", icon: "fa-brands fa-linux" },
            { nom: "Windows", icon: "fa-brands fa-windows" },
            { nom: "Bash", icon: "fa-solid fa-terminal" }
        ]
    }
];

function Competences() {

    const { lang } = useContext(LangContext);

    return (
        <section id="competences" className="glass-section">
            <h2>{lang === 'fr' ? "Compétences" : "Skills"}</h2>
            <dl className="competences">
                {groupes.map((groupe) => (
                    <div key={groupe.id}>
                        <dt>{groupe.titre[lang]}</dt>
                        <dd>
                            <ul className="etiquettes">
                                {groupe.elements.map((element) => (
                                    <li key={element.nom} className={groupe.fort ? "fort" : undefined}>
                                        <i className={element.icon} aria-hidden="true"></i>{element.nom}
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

export default Competences
