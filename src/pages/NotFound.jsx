import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { LangContext } from '../context/LangContext'
import usePageMeta from '../hooks/usePageMeta'

function NotFound() {
  const { lang } = useContext(LangContext);

  usePageMeta({
    title: lang === 'fr' ? "Page introuvable – Maxence Beauvais" : "Page not found – Maxence Beauvais"
  });

  return (
    <section className="glass-section text-center">
      <h1>404</h1>
      <p>{lang === 'fr' ? "Cette page n'existe pas." : "This page does not exist."}</p>
      <p>
        <Link to="/" className="retour">
          <i className="fa-solid fa-arrow-left"></i> {lang === 'fr' ? "Retour au portfolio" : "Back to portfolio"}
        </Link>
      </p>
    </section>
  )
}

export default NotFound
