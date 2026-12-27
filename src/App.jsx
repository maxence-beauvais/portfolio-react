import { useContext, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import './style.css'
import Header from './components/Header'
import Accueil from './pages/Accueil'
import Interet from './pages/Interet'
import Projet from './pages/Projet'
import NotFound from './pages/NotFound'
import { LangContext } from './context/LangContext'
import { CLE_THEME, themeSombreAppareil } from './utils/preferences'

// À chaque changement de page : défile vers l'ancre (#projets…) si l'URL en a une,
// sinon remonte en haut de la page.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {

  // Thème choisi par le visiteur (null s'il n'a rien choisi) et thème de son appareil
  const [themeChoisi, setThemeChoisi] = useState(() => localStorage.getItem(CLE_THEME))
  const [appareilSombre, setAppareilSombre] = useState(() => themeSombreAppareil().matches)
  const theme = themeChoisi || (appareilSombre ? 'dark' : 'light')

  const setTheme = (choix) => {
    localStorage.setItem(CLE_THEME, choix)
    setThemeChoisi(choix)
  }

  // Suit l'appareil en direct (ex. passage automatique en sombre le soir)
  useEffect(() => {
    const media = themeSombreAppareil()
    const surChangement = (e) => setAppareilSombre(e.matches)
    media.addEventListener('change', surChangement)
    return () => media.removeEventListener('change', surChangement)
  }, [])

  useEffect (() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme')
    } else {
      document.body.classList.remove('dark-theme')
    }
  }, [theme])

  const { lang } = useContext(LangContext);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang])

  return (
    <div className="wrap">
      <ScrollManager />
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/interets/:slug" element={<Interet />} />
          <Route path="/projets/:slug" element={<Projet />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
