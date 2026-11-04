import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'

export default function Navidad() {
  const { t } = useLanguage()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t.navidad.title} — El Reto de Claudia</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Navbar />
      <main className="flex-1 pt-20 flex items-center justify-center px-4">
        <div className="text-center py-24">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">{t.navidad.title}</h1>
          <p className="mt-4 text-lg text-gray-600">{t.navidad.soon}</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
