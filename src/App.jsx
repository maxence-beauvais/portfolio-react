import { useContext, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import './style.css'
import Header from './components/Header'
import Accueil from './pages/Accueil'
import Interet from './pages/Interet'
import NotFound from './pages/NotFound'
import { LangContext } from './context/LangContext'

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

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect (() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme')
    } else {
      document.body.classList.remove('dark-theme')
    }
    localStorage.setItem('theme', theme)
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
