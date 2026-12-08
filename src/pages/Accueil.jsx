import { useContext } from 'react'
import { LangContext } from '../context/LangContext'
import usePageMeta from '../hooks/usePageMeta'
import About from '../components/About'
import Parcours from '../components/Parcours'
import Competences from '../components/Competences'
import Experiences from '../components/Experiences'
import Projets from '../components/Projets'
import Atouts from '../components/Atouts'
import Contact from '../components/Contact'

function Accueil() {
  const { lang } = useContext(LangContext);

  usePageMeta({
    title: lang === 'fr'
      ? "Maxence Beauvais – Portfolio | Étudiant en BUT Informatique"
      : "Maxence Beauvais – Portfolio | Computer Science Student",
    description: lang === 'fr'
      ? "Portfolio de Maxence Beauvais, étudiant en BUT Informatique à l'IUT de Lens, à la recherche d'un stage de développement back-end à partir du 12 avril 2027."
      : "Portfolio of Maxence Beauvais, Computer Science student at IUT de Lens, looking for a back-end development internship starting on April 12, 2027.",
    path: '/'
  });

  return (
    <>
      <div className="text-center">
        <h1>Maxence Beauvais</h1>
        <p>
          {lang === 'fr' ? "Étudiant en BUT Informatique à l'IUT de Lens." : "Computer Science student at IUT de Lens."}<br />
          { lang === 'fr' ? "Je cherche un stage en développement à partir du 12 avril 2027." : "I am looking for an internship in development, starting on April 12, 2027."}
        </p>
      </div>

      <About />
      <Parcours />
      <Competences />
      <Experiences />
      <Projets />
      <Atouts />
      <Contact />
      <br/>
      <p>{lang === 'fr' ? <>Ce portfolio a été entièrement migré de HTML/CSS/JS natif vers React. <a href="https://github.com/maxence-beauvais/portfolio-legacy" target="_blank" rel="noopener noreferrer">Code sur GitHub</a></> : <>This portfolio has been entirely migrated from native HTML/CSS/JS to React. <a href="https://github.com/maxence-beauvais/portfolio-legacy" target="_blank" rel="noopener noreferrer">Code on GitHub</a></>}</p>
    </>
  )
}

export default Accueil
