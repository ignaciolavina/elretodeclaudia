import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { LanguageProvider } from './context/LanguageContext'
import { useLanguage } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuEsDBP from './components/QuEsDBP'
import ComoAyudar from './components/ComoAyudar'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import Donar from './pages/Donar'
import Proyecto from './pages/Proyecto'
import Claudia from './pages/Claudia'
import Privacidad from './pages/Privacidad'
import Prensa from './pages/Prensa'
import Eventos from './pages/Eventos'
import CarreraSolidaria from './pages/CarreraSolidaria'
import DiaEsperanza from './pages/DiaEsperanza'
import Landing from './pages/Landing'
import ProximosEventos from './components/ProximosEventos'
import Navidad from './pages/Navidad'
import Magia from './pages/Magia'
import Test from './pages/Test'

function Home() {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>El Reto de Claudia — Deficiencia de la Proteína D-Bifuncional</title>
        <meta name="description" content="Asociación sin ánimo de lucro para dar visibilidad a la deficiencia de la proteína D-bifuncional (DBP), una enfermedad neurodegenerativa ultrarrara. Más investigación, más esperanza." />
        <meta property="og:url" content="https://elretodeclaudia.org/" />
        <meta property="og:title" content="El Reto de Claudia — Deficiencia de la Proteína D-Bifuncional" />
        <meta property="og:description" content="Asociación sin ánimo de lucro para dar visibilidad a la deficiencia de la proteína D-bifuncional (DBP), una enfermedad neurodegenerativa ultrarrara. Más investigación, más esperanza." />
        <meta property="og:image" content="https://elretodeclaudia.org/og-default.png" />
        <meta name="twitter:title" content="El Reto de Claudia — Deficiencia de la Proteína D-Bifuncional" />
        <meta name="twitter:description" content="Asociación sin ánimo de lucro para dar visibilidad a la deficiencia de la proteína D-bifuncional (DBP), una enfermedad neurodegenerativa ultrarrara. Más investigación, más esperanza." />
        <meta name="twitter:image" content="https://elretodeclaudia.org/og-default.png" />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <QuEsDBP />
        <ComoAyudar />
        <ProximosEventos />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}

const NO_DONATE_BAR_PATHS = ['/donar', '/donate', '/dona', '/landing', '/navidad']

function StickyDonateBar() {
  const location = useLocation()
  const { t } = useLanguage()
  const path = location.pathname.replace(/^\/en(\/|$)/, '/')
  if (NO_DONATE_BAR_PATHS.includes(path)) return null
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 bg-gradient-to-t from-white/95 to-transparent backdrop-blur-sm">
      <Link
        to="/donar"
        className="block w-full text-center bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-semibold text-base px-4 py-3.5 rounded-2xl shadow-lg transition-colors"
      >
        {t.nav.donar} ❤️
      </Link>
    </div>
  )
}

const SECTION_ROUTES = {
  '/how-to-help': '#ayudar',
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname.replace(/^\/en(\/|$)/, '/')
    const hash = location.hash || SECTION_ROUTES[path]
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const scrollToHash = () => {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo(0, 0)
      }
    }

    const timer = window.setTimeout(scrollToHash, 80)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return null
}

function Analytics() {
  const location = useLocation()
  useEffect(() => {
    if (typeof window.gtag === 'function') {
      window.gtag('config', 'G-06X52MG7GN', { page_path: location.pathname })
    }
  }, [location])
  return null
}

const LOCALIZABLE_ROUTES = [
  { path: '/', element: <Home /> },
  { path: '/how-to-help', element: <Home /> },
  { path: '/donar', element: <Donar /> },
  { path: '/donate', element: <Donar /> },
  { path: '/dona', element: <Donar /> },
  { path: '/proyecto', element: <Proyecto /> },
  { path: '/claudia', element: <Claudia /> },
  { path: '/privacidad', element: <Privacidad /> },
  { path: '/prensa', element: <Prensa /> },
  { path: '/eventos', element: <Eventos /> },
  { path: '/eventos/carrera-solidaria-san-lorenzo-2026', element: <CarreraSolidaria /> },
  { path: '/eventos/dia-de-la-esperanza-2026', element: <DiaEsperanza /> },
  { path: '/navidad', element: <Navidad /> },
  { path: '/magia', element: <Magia /> },
]

export default function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <Analytics />
      <StickyDonateBar />
      <Routes>
        {LOCALIZABLE_ROUTES.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        {LOCALIZABLE_ROUTES.map(({ path, element }) => (
          <Route key={`en${path}`} path={`/en${path === '/' ? '' : path}`} element={element} />
        ))}
        <Route path="/videos" element={<Navigate to="/claudia" replace />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/test" element={<Test />} />
        <Route path="*" element={<Donar />} />
      </Routes>
    </LanguageProvider>
  )
}
