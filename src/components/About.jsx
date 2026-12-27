import { LangContext } from '../context/LangContext'; 
import { useContext } from 'react'

function About() {

    const { lang }=  useContext(LangContext);
    
    return (
        <section id="apropos" className="glass-section">
            <h2>{lang === 'fr' ? "À propos" : "About me"}</h2>
            <div className="apropos">
            <div>
            <p>{lang === 'fr' ? "Je suis en deuxième année de BUT Informatique à l'IUT de Lens, après un bac technologique en informatique à Arras. Je développe surtout en Java et en PHP avec Laravel, de la base de données à l'interface." : "I am a second-year Computer Science student at the IUT de Lens, after a technological baccalaureate in computer science in Arras. I mainly work with Java and PHP (Laravel), from the database to the user interface."}</p>
            <p>{lang === 'fr' ? "J'aime apprendre en construisant : une bibliothèque de fractales en Java, un catalogue d'animes et de mangas, ou une galerie d'art virtuelle créée à six en deux jours. J'ai aussi appris le JavaScript et React par moi-même, et ce portfolio en est le résultat." : "I like to learn by building: a fractal library in Java, an anime and manga catalogue, or a virtual art gallery made by a team of six in two days. I also taught myself JavaScript and React, and this portfolio is the result."}</p>
            <p>{lang === 'fr' ? "Seul ou en équipe, je suis organisé et je vais au bout de ce que je commence. Je suis aussi tuteur à l'IUT, où j'aide des étudiants de première année en informatique et en mathématiques." : "On my own or in a team, I am organised and I see things through. I am also a tutor at the IUT, where I help first-year students with computer science and maths."}</p>
            </div>
            <ul className="plain">
                <li><i className="fa-solid fa-house" style={{color: 'rgb(0, 0, 0)'}}></i>{lang === 'fr' ? "Lieu" : "Location"} : Arras (62)</li>
                <li><i className="fa-solid fa-car" style={{color: 'rgb(0, 0, 0)'}}></i>{ lang === 'fr' ? "Mobilité : Lens, Lille, Arras (permis B, véhicule personnel)" : "Mobility: Lens, Lille, Arras (Category B driver's license, personal vehicle)" }</li>
                <li><i className="fa-solid fa-language" style={{color: 'rgb(0, 0, 0)'}}></i>{ lang === 'fr' ? "Langues :" : "Languages"}
                    <ul>
                        <li> {lang === 'fr' ? "anglais (B1)" : "english (B1)"}</li>
                        <li>{lang === 'fr' ? "espagnol (bases)" : "spanish (basics)"}</li>
                    </ul>
                </li>
            </ul>
            </div>
        </section>
    )
}

export default About;