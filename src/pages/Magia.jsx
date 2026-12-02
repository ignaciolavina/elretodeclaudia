import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'

const POSTER = '/images/events/espectaculo-magia-san-lorenzo-2026.webp'
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Carpa+La+Bolera+San+Lorenzo+de+El+Escorial'
const MAGO_WEB = 'https://hectormancha.com/'
const MAGO_IG = 'https://www.instagram.com/hector.mancha/'

const SEO_TITLE = 'Espectáculo de magia navideño con Héctor Mancha — El Reto de Claudia'
const SEO_DESC = 'Sábado 26 de diciembre de 2026, 18:30 h, en la Carpa La Bolera, San Lorenzo de El Escorial. Magia en familia con Héctor Mancha, Campeón Mundial de Magia, a beneficio de El Reto de Claudia.'

const COPY = {
  es: {
    badge: 'Sábado 26 de diciembre',
    eyebrow: 'Magia en familia por Claudia',
    title: 'Espectáculo de magia navideño',
    subtitle: 'Ven a vivir una tarde de magia en familia estas Navidades. Cartas que vuelan, objetos que desaparecen y muchas risas para pequeños y mayores, con Héctor Mancha, Campeón Mundial de Magia. Y todo lo que se recaude irá a la investigación de la enfermedad de Claudia.',
    detailsTitle: 'Detalles del evento',
    donaCta: 'Dona ahora',
    dateLabel: 'Cuándo',
    date: 'Sábado, 26 de diciembre de 2026 · 18:30 h',
    placeLabel: 'Dónde',
    place: 'Carpa La Bolera, San Lorenzo de El Escorial, Madrid',
    mapsCta: 'Cómo llegar',
    ticketsLabel: 'Entradas',
    tickets: 'A la venta en la puerta, desde 1 hora antes del espectáculo.',
    whyTitle: '¿Por qué no te lo puedes perder?',
    why: [
      { icon: '👨‍👩‍👧', title: 'Para toda la familia', desc: 'Un plan navideño para disfrutar juntos: los peques alucinan y los mayores se preguntan «¿cómo lo ha hecho?».' },
      { icon: '🏆', title: 'Un campeón del mundo', desc: 'Héctor Mancha es uno de los magos más premiados de España y del mundo. Verlo tan cerca es una oportunidad única.' },
      { icon: '💜', title: 'Magia con causa', desc: 'Cada entrada ayuda a financiar la investigación de la deficiencia de la proteína D-bifuncional, la enfermedad de Claudia.' },
    ],
    magoEyebrow: 'El mago',
    magoTitle: 'Héctor Mancha',
    magoIntro: 'Héctor Mancha es manipulación, ingenio y mucho humor. Sus juegos han recorrido escenarios de todo el mundo y en su haber cuenta con premios como:',
    awards: [
      'Campeón Mundial de Magia',
      'Mago del año en España (Premio Ascanio)',
      'Campeón nacional de magia',
      'Campeón nacional de Invención',
      'Campeón Nacional de manipulación',
      'Campeón norteamericano de magia',
      'Campeón de magia en Rusia',
      'Campeón de España de pegar con un palo',
    ],
    magoWeb: 'Web de Héctor',
    magoIg: 'Instagram',
    causeTitle: 'Más investigación, más esperanza',
    cause: 'Claudia tiene deficiencia de la proteína D-bifuncional (DBP), una enfermedad neurodegenerativa ultrarrara sin tratamiento. Todo lo recaudado en el espectáculo se destina al proyecto de investigación que impulsa El Reto de Claudia.',
    projectCta: 'Conoce el proyecto',
    cantComeTitle: '¿No puedes venir?',
    cantCome: 'También puedes sumarte a la magia con un donativo.',
    backLink: 'Ver todos los eventos',
    posterAlt: 'Cartel del espectáculo de magia por Claudia, 26 de diciembre, Carpa La Bolera, San Lorenzo de El Escorial',
  },
  en: {
    badge: 'Saturday 26 December',
    eyebrow: 'Family magic for Claudia',
    title: 'Christmas Magic Show',
    subtitle: 'Come and enjoy an afternoon of family magic this Christmas. Flying cards, vanishing objects and plenty of laughs for kids and grown-ups, with Héctor Mancha, World Magic Champion. Everything raised goes to research into Claudia\'s disease.',
    detailsTitle: 'Event details',
    donaCta: 'Donate now',
    dateLabel: 'When',
    date: 'Saturday, 26 December 2026 · 6:30 PM',
    placeLabel: 'Where',
    place: 'Carpa La Bolera, San Lorenzo de El Escorial, Madrid',
    mapsCta: 'Get directions',
    ticketsLabel: 'Tickets',
    tickets: 'On sale at the door, from 1 hour before the show.',
    whyTitle: 'Why you shouldn\'t miss it',
    why: [
      { icon: '👨‍👩‍👧', title: 'For the whole family', desc: 'A Christmas plan to enjoy together: kids are amazed and grown-ups keep asking "how did he do that?".' },
      { icon: '🏆', title: 'A world champion', desc: 'Héctor Mancha is one of the most awarded magicians in Spain and worldwide. Seeing him up close is a unique chance.' },
      { icon: '💜', title: 'Magic with a cause', desc: 'Every ticket helps fund research into D-bifunctional protein deficiency, Claudia\'s disease.' },
    ],
    magoEyebrow: 'The magician',
    magoTitle: 'Héctor Mancha',
    magoIntro: 'Héctor Mancha is sleight of hand, wit and lots of humour. His acts have toured stages all over the world, and his awards include:',
    awards: [
      'World Magic Champion',
      'Magician of the Year in Spain (Ascanio Award)',
      'Spanish National Magic Champion',
      'Spanish National Invention Champion',
      'Spanish National Manipulation Champion',
      'North American Magic Champion',
      'Magic Champion in Russia',
      'Spanish Champion of hitting with a stick',
    ],
    magoWeb: 'Héctor\'s website',
    magoIg: 'Instagram',
    causeTitle: 'More research, more hope',
    cause: 'Claudia has D-bifunctional protein deficiency (DBP), an ultra-rare neurodegenerative disease with no treatment. Everything raised at the show goes to the research project driven by El Reto de Claudia.',
    projectCta: 'Discover the project',
    cantComeTitle: 'Can\'t make it?',
    cantCome: 'You can still join the magic with a donation.',
    backLink: 'See all events',
    posterAlt: 'Poster of the magic show for Claudia, 26 December, Carpa La Bolera, San Lorenzo de El Escorial',
  },
}

const CalendarIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
)

const LocationIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const TicketIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
  </svg>
)

const StarIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0 text-warm-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

export default function Magia() {
  const [loaded, setLoaded] = useState(false)
  const { lang } = useLanguage()
  const t = COPY[lang] || COPY.es

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(timer)
  }, [])

  const fade = (delay = '') =>
    `transition-all duration-700 ${delay} ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`

  const infoCards = [
    { icon: <CalendarIcon />, label: t.dateLabel, value: t.date },
    {
      icon: <LocationIcon />, label: t.placeLabel, value: t.place,
      link: { href: MAPS_URL, label: t.mapsCta },
    },
    { icon: <TicketIcon />, label: t.ticketsLabel, value: t.tickets, id: 'entradas' },
  ]

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESC} />
        <meta property="og:url" content="https://elretodeclaudia.org/magia" />
        <meta property="og:title" content={SEO_TITLE} />
        <meta property="og:description" content={SEO_DESC} />
        <meta property="og:image" content={`https://elretodeclaudia.org${POSTER}`} />
        <meta name="twitter:title" content={SEO_TITLE} />
        <meta name="twitter:description" content={SEO_DESC} />
        <meta name="twitter:image" content={`https://elretodeclaudia.org${POSTER}`} />
      </Helmet>
      <Navbar />
      <main>

        {/* Hero */}
        <section className="bg-brand-50 pt-28 sm:pt-32 pb-16 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <span className={`inline-flex items-center gap-1.5 bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5 ${fade()}`}>
                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse" aria-hidden="true" />
                {t.badge}
              </span>
              <p className={`font-serif italic text-brand-600 text-lg mb-2 ${fade('delay-75')}`}>{t.eyebrow} ✨</p>
              <h1 className={`font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5 ${fade('delay-100')}`}>
                {t.title}
              </h1>
              <p className={`text-gray-600 text-lg leading-relaxed mb-8 ${fade('delay-200')}`}>
                {t.subtitle}
              </p>
              <div className={`flex flex-col sm:flex-row gap-3 ${fade('delay-300')}`}>
                <Link
                  to="/donar"
                  className="text-center bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-sm"
                >
                  {t.donaCta} ❤️
                </Link>
              </div>
            </div>
            <div className={`${fade('delay-200')}`}>
              <img
                src={POSTER}
                alt={t.posterAlt}
                className="w-full max-w-md mx-auto rounded-3xl shadow-xl rotate-1"
              />
            </div>
          </div>
        </section>

        {/* Info cards */}
        <section className="py-12 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8 text-center">{t.detailsTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {infoCards.map((card) => (
                <div key={card.label} id={card.id} className="scroll-mt-28 bg-brand-50 rounded-2xl p-6 text-center flex flex-col items-center">
                  <span className="text-brand-600 mb-2">{card.icon}</span>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">{card.label}</p>
                  <p className="font-semibold text-gray-900 leading-snug">{card.value}</p>
                  {card.link && (
                    <a
                      href={card.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 text-sm text-brand-600 hover:text-brand-700 font-semibold underline underline-offset-2"
                    >
                      {card.link.label}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-10 text-center">{t.whyTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.why.map((item) => (
                <div key={item.title} className="rounded-2xl border border-brand-100 p-6">
                  <span className="text-3xl block mb-3" aria-hidden="true">{item.icon}</span>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Magician */}
        <section className="py-16 bg-brand-100">
          <div className="max-w-5xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3 block">{t.magoEyebrow}</span>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mb-5">{t.magoTitle} 🎩</h2>
              <p className="text-gray-700 leading-relaxed mb-8">{t.magoIntro}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={MAGO_WEB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-600 hover:bg-brand-700 text-white shadow-sm text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  {t.magoWeb}
                </a>
                <a
                  href={MAGO_IG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  {t.magoIg} @hector.mancha
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.awards.map((award) => (
                <li key={award} className="flex items-start gap-2.5 bg-white rounded-xl px-4 py-3 text-sm text-gray-800 leading-snug shadow-sm">
                  <StarIcon />
                  <span>{award}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cause */}
        <section className="py-16 bg-brand-50">
          <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">{t.causeTitle}</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">{t.cause}</p>
            <Link
              to="/proyecto"
              className="text-brand-600 hover:text-brand-700 font-semibold underline underline-offset-2"
            >
              {t.projectCta}
            </Link>
          </div>
        </section>

        {/* CTAs */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">{t.cantComeTitle}</h2>
            <p className="text-gray-600 mb-8">{t.cantCome}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/donar"
                className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-sm"
              >
                {t.donaCta} ❤️
              </Link>
              <Link
                to="/eventos"
                className="text-brand-600 hover:text-brand-700 text-sm font-semibold transition-colors"
              >
                ← {t.backLink}
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
