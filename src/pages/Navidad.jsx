import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

/*
 * Landing de Navidad 2026 (/navidad)
 * Destino del QR de la felicitación del Ayuntamiento de El Escorial.
 *
 * Toda la página sobre un mismo rojo navideño (sin franjas), dorado metálico y crema.
 * Nieve en CSS puro sobre toda la página, con botón de pausa y prefers-reduced-motion.
 * Motivos navideños en dorado (árbol, regalos, Reyes Magos, bolas, acebo) en los laterales.
 *
 * ─── PENDIENTE DE RELLENAR ───────────────────────────────────────────
 * Mientras una foto valga null se muestra un hueco marcado.
 */
const FOTO_HERO = '/images/navidad/claudia-navidad.jpg'
const FOTO_CLAUDIA = '/images/navidad/claudia-navidad-2.jpg'
const LOGO_AYUNTAMIENTO = '/images/navidad/logo-ayuntamiento-el-escorial.png'
// ─────────────────────────────────────────────────────────────────────

// Enlaces reales de la web
const URL_DONACIONES = '/donar' // página de donar de la web (Donio y Stripe)
const URL_INSTAGRAM = 'https://www.instagram.com/elretodeclaudia'
const EMAIL = 'info@elretodeclaudia.org'
const PAGE_URL = 'https://elretodeclaudia.org/navidad'

const SEO_TITLE = 'Esta Navidad regala esperanza · El Reto de Claudia'
const SEO_DESC = 'Claudia tiene 3 años y una enfermedad neurodegenerativa sin cura. Esta Navidad puedes ayudar a financiar la investigación que busca un tratamiento.'


/* ── Estilos de la campaña ─────────────────────────────────────────── */
const CSS = `
.nav26 {
  --red: #8E1F1F; --red-deep: #5A1313; --red-ink: #A3262A;
  --gold-1: #A8792A; --gold-2: #E9CD8A; --gold-3: #C7983F; --gold-4: #F4DFA3;
  --gold: #D9B262; --gold-soft: #F1DFB4;
  --cream: #FBF6EE; --sand: #F4EADB;
  --ink: #2B1A16; --ink-soft: #5A4740;
  color: var(--cream);
  background:
    radial-gradient(900px 700px at 85% 4%, rgba(176,44,40,.55), transparent 70%),
    radial-gradient(800px 800px at 0% 38%, rgba(150,34,32,.45), transparent 70%),
    radial-gradient(900px 700px at 100% 72%, rgba(150,34,32,.40), transparent 70%),
    radial-gradient(800px 600px at 20% 100%, rgba(140,30,30,.45), transparent 70%),
    #5E1515;
}
.nav26 h1, .nav26 h2, .nav26 h3 { font-family: Lora, Georgia, serif; text-wrap: balance; }
.nav26 p { text-wrap: pretty; }

/* dorado metálico */
.nav26 .gold-text {
  background: linear-gradient(100deg, #C9973D 0%, #F6E2A6 28%, #D2A24A 52%, #F2D892 76%, #B98632 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.nav26 .gold-line { background: linear-gradient(90deg, transparent, #D9B262 30%, #F4DFA3 50%, #D9B262 70%, transparent); }

/* botones: un sistema */
.nav26 .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: .55rem;
  min-height: 56px; padding: 0 1.6rem; border-radius: 999px;
  font-weight: 600; font-size: 1.0625rem; line-height: 1.2; text-align: center;
  transition: transform .18s ease, box-shadow .18s ease, background-color .18s ease, filter .18s ease;
}
.nav26 .btn:hover { transform: translateY(-2px); }
.nav26 .btn:active { transform: translateY(0) scale(.98); }
.nav26 .btn:focus-visible, .nav26 a:focus-visible, .nav26 button:focus-visible { outline: 3px solid var(--gold-2); outline-offset: 3px; }
.nav26 .btn--gold {
  color: #3A210F;
  background: linear-gradient(100deg, #C7983F 0%, #F4DFA3 40%, #D9AE57 70%, #EFD089 100%);
  box-shadow: 0 8px 22px -10px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.5);
}
.nav26 .btn--gold:hover { filter: brightness(1.06); box-shadow: 0 12px 28px -10px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.55); }
.nav26 .btn--red { background: var(--red-ink); color: #fff; box-shadow: 0 6px 18px -8px rgba(142,31,31,.6); }
.nav26 .btn--red:hover { background: var(--red); }
.nav26 .btn--line { color: var(--cream); box-shadow: inset 0 0 0 2px rgba(217,178,98,.65); }
.nav26 .btn--line:hover { box-shadow: inset 0 0 0 2px var(--gold-4); background: rgba(244,223,163,.08); }
.nav26 .btn--lg { min-height: 64px; font-size: 1.15rem; padding: 0 2rem; }

.nav26 .card { transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease; }
.nav26 .card:hover { transform: translateY(-2px); box-shadow: 0 22px 44px -26px rgba(0,0,0,.7); }
.nav26 .glass { background: rgba(255,240,220,.06); border: 1px solid rgba(217,178,98,.35); }
.nav26 .glass:hover { border-color: rgba(244,223,163,.6); }

.nav26 .ulink { background: linear-gradient(currentColor,currentColor) 0 100% / 0 2px no-repeat; transition: background-size .25s ease; padding-bottom: 2px; }
.nav26 .ulink:hover { background-size: 100% 2px; }

/* entrada del hero, una vez */
@keyframes n26-enter { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.nav26 [data-enter] > * { animation: n26-enter .8s cubic-bezier(.16,1,.3,1) both; }
.nav26 [data-enter] > *:nth-child(2) { animation-delay: .08s; }
.nav26 [data-enter] > *:nth-child(3) { animation-delay: .16s; }
.nav26 [data-enter] > *:nth-child(4) { animation-delay: .24s; }
.nav26 [data-enter] > *:nth-child(5) { animation-delay: .32s; }
@keyframes n26-photo { from { opacity: 0; transform: scale(1.03); } to { opacity: 1; transform: none; } }
.nav26 .hero-photo { animation: n26-photo 1.1s cubic-bezier(.16,1,.3,1) .1s both; }

/* motivos: balanceo muy leve */
@keyframes n26-sway { 0%,100% { transform: rotate(-2.5deg); } 50% { transform: rotate(2.5deg); } }
.nav26 .sway { transform-origin: 50% 0; animation: n26-sway 7s ease-in-out infinite; }
@keyframes n26-twinkle { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
.nav26 .twinkle { animation: n26-twinkle 3.2s ease-in-out infinite; }

/* nieve sobre toda la página */
.nav26 .snow { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
.nav26 .flake { position: absolute; top: -12px; border-radius: 50%; background: #fff; will-change: transform; animation: n26-fall linear infinite; }
@keyframes n26-fall {
  0%   { transform: translate3d(0, -5vh, 0); }
  50%  { transform: translate3d(var(--sway), 50vh, 0); }
  100% { transform: translate3d(0, 105vh, 0); }
}
.nav26.snow-paused .flake, .nav26.snow-paused .sway, .nav26.snow-paused .twinkle { animation-play-state: paused; }


/* barra fija de donar en móvil */
.nav26 .dock { transition: transform .3s ease, opacity .3s ease; }
.nav26 .dock.is-hidden { transform: translateY(110%); opacity: 0; pointer-events: none; }

@media (prefers-reduced-motion: reduce) {
  .nav26 *, .nav26 *::before, .nav26 *::after { animation: none !important; transition: none !important; }
  .nav26 .flake { top: var(--rest) !important; }
  .nav26 .btn:hover, .nav26 .card:hover { transform: none; }
}
`

/* ── Iconos (trazo, heredan color) ─────────────────────────────────── */
const Icon = ({ d, className = 'w-7 h-7', children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
)
const IcHeart = (p) => <Icon {...p} d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" />
const IcStore = (p) => (
  <Icon {...p}><path d="M3.5 9.5 5 4.5h14l1.5 5" /><path d="M3.5 9.5a2.8 2.8 0 0 0 5.6 0 2.9 2.9 0 0 0 5.8 0 2.8 2.8 0 0 0 5.6 0" /><path d="M5 12v8h14v-8M10 20v-5h4v5" /></Icon>
)
const IcBuilding = (p) => (
  <Icon {...p}><rect x="4" y="3.5" width="11" height="17" rx="1" /><path d="M15 9.5h4a1 1 0 0 1 1 1v10M8 7.5h3M8 11h3M8 14.5h3M10 20.5V18" /></Icon>
)
const IcMegaphone = (p) => (
  <Icon {...p}><path d="M3.5 10v4a1 1 0 0 0 1 1H7l7.5 4.5v-15L7 9H4.5a1 1 0 0 0-1 1Z" /><path d="M7 15l1.4 4.5M18 9a4 4 0 0 1 0 6" /></Icon>
)
const IcShare = (p) => (
  <Icon {...p}><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1" /></Icon>
)
const IcMail = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></Icon>
const IcLink = (p) => <Icon {...p} d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
const IcCheck = (p) => <Icon {...p} d="m5 12.5 4.5 4.5L19 7.5" />
const IcCamera = (p) => <Icon {...p}><path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13.5" r="3.5" /></Icon>
const IcInstagram = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="igG" cx="30%" cy="107%" r="150%">
        <stop offset="0" stopColor="#fdf497" /><stop offset=".05" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#igG)" />
    <rect x="6" y="6" width="12" height="12" rx="3.6" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="2.9" fill="none" stroke="#fff" strokeWidth="1.8" />
    <circle cx="16.4" cy="7.6" r="1" fill="#fff" />
  </svg>
)

/* ── Motivos navideños en dorado ───────────────────────────────────── */
// Un único degradado dorado para todos los motivos (definido una vez en la página).
const GoldDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="n26gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F4DFA3" />
        <stop offset=".45" stopColor="#D2A24A" />
        <stop offset=".7" stopColor="#F2D892" />
        <stop offset="1" stopColor="#B98632" />
      </linearGradient>
    </defs>
  </svg>
)
const G = 'url(#n26gold)'
const Line = ({ viewBox, className, children }) => (
  <svg viewBox={viewBox} className={className} fill="none" stroke={G} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
)
const StarPath = ({ cx, cy, r }) => (
  <path d={`M${cx} ${cy - r}L${cx + r * 0.18} ${cy - r * 0.18}L${cx + r} ${cy}L${cx + r * 0.18} ${cy + r * 0.18}L${cx} ${cy + r}L${cx - r * 0.18} ${cy + r * 0.18}L${cx - r} ${cy}L${cx - r * 0.18} ${cy - r * 0.18}Z`} fill={G} stroke="none" />
)

const Tree = ({ className }) => (
  <Line viewBox="0 0 120 180" className={className}>
    <g className="twinkle"><StarPath cx={60} cy={14} r={11} /></g>
    <path d="M60 30 L32 70 H46 L20 110 H38 L10 150 H110 L82 110 H100 L74 70 H88 Z" />
    <path d="M52 150 V168 H68 V150" />
    <path d="M40 88 Q60 98 80 86" strokeDasharray="1 5" strokeWidth="2.2" />
    <path d="M28 130 Q60 144 94 126" strokeDasharray="1 5" strokeWidth="2.2" />
    {[[52, 62], [70, 78], [42, 116], [78, 112], [60, 138], [92, 142], [28, 142]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="3.2" fill={G} stroke="none" />
    ))}
  </Line>
)

const Gifts = ({ className }) => (
  <Line viewBox="0 0 160 130" className={className}>
    <rect x="12" y="60" width="68" height="60" rx="2" />
    <rect x="6" y="48" width="80" height="13" rx="2" />
    <path d="M46 48 V120" />
    <path d="M46 48 C34 30 18 38 30 46 C36 49 42 49 46 48 C50 49 56 49 62 46 C74 38 58 30 46 48 Z" />
    <rect x="94" y="80" width="54" height="40" rx="2" />
    <rect x="90" y="70" width="62" height="11" rx="2" />
    <path d="M121 70 V120 M94 98 H148" />
    <path d="M121 70 C112 58 100 64 108 69 M121 70 C130 58 142 64 134 69" />
    <path d="M2 121 H158" />
    <g className="twinkle"><StarPath cx={104} cy={30} r={6} /></g>
    <circle cx="140" cy="44" r="1.8" fill={G} stroke="none" />
  </Line>
)

const King = ({ cx, s = 1 }) => {
  const y = (v) => 150 - (150 - v) * s
  return (
    <g>
      <path d={`M${cx - 9} ${y(53)} L${cx - 9} ${y(43)} L${cx - 4} ${y(48)} L${cx} ${y(40)} L${cx + 4} ${y(48)} L${cx + 9} ${y(43)} L${cx + 9} ${y(53)} Z`} fill={G} stroke="none" />
      <circle cx={cx} cy={y(63)} r={9 * s} />
      <path d={`M${cx - 10} ${y(74)} Q${cx - 22} ${y(110)} ${cx - 27} 150 H${cx + 27} Q${cx + 22} ${y(110)} ${cx + 10} ${y(74)} Z`} />
      <path d={`M${cx} ${y(78)} V148`} strokeDasharray="1 5" strokeWidth="2.2" />
      <rect x={cx + 9} y={y(96)} width="14" height="12" rx="1.5" />
      <path d={`M${cx + 16} ${y(96)} V${y(84)}`} />
    </g>
  )
}
const Kings = ({ className }) => (
  <Line viewBox="0 0 240 160" className={className}>
    <g className="twinkle"><StarPath cx={212} cy={20} r={13} /></g>
    <path d="M200 30 L150 52" strokeDasharray="2 6" />
    <King cx={52} s={0.92} />
    <King cx={116} s={1.05} />
    <King cx={180} s={0.97} />
    <path d="M10 151 H232" />
  </Line>
)

const Bauble = ({ className }) => (
  <Line viewBox="0 0 60 120" className={className}>
    <path d="M30 0 V42" />
    <rect x="23" y="42" width="14" height="9" rx="2" />
    <circle cx="30" cy="78" r="26" />
    <path d="M6 70 Q30 82 54 70 M5 86 Q30 98 55 86" />
    <g className="twinkle"><StarPath cx={30} cy={78} r={6} /></g>
  </Line>
)

const Holly = ({ className }) => (
  <Line viewBox="0 0 140 80" className={className}>
    <path d="M70 42 C56 26 34 22 10 30 C17 34 14 40 21 43 C16 48 23 52 30 50 C46 56 60 52 70 42 Z" />
    <path d="M70 42 C84 26 106 22 130 30 C123 34 126 40 119 43 C124 48 117 52 110 50 C94 56 80 52 70 42 Z" />
    <path d="M18 35 Q44 38 66 42 M122 35 Q96 38 74 42" />
    <circle cx="70" cy="40" r="5" fill={G} stroke="none" />
    <circle cx="62" cy="48" r="5" fill={G} stroke="none" />
    <circle cx="78" cy="48" r="5" fill={G} stroke="none" />
  </Line>
)

const Sparkle = ({ className }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false"><StarPath cx={20} cy={20} r={18} /></svg>
)

// Separador entre bloques (sin franjas): línea dorada con estrella
const Divider = () => (
  <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6" aria-hidden="true">
    <div className="flex items-center gap-4 max-w-md mx-auto">
      <span className="gold-line h-px flex-1" />
      <Sparkle className="w-5 h-5 twinkle" />
      <span className="gold-line h-px flex-1" />
    </div>
  </div>
)

/* ── Nieve: CSS puro, determinista, ligera ─────────────────────────── */
function makeFlakes(n, seed) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: n }, () => {
    const size = 2 + rnd() * 4.5
    const dur = 12 + rnd() * 12
    return {
      left: `${rnd() * 100}%`, size, opacity: 0.3 + rnd() * 0.5, dur, delay: -rnd() * dur,
      sway: `${(rnd() - 0.5) * 70}px`, rest: `${rnd() * 96}%`, blur: size > 5 ? 0.6 : 0,
    }
  })
}

function Snow({ count = 44, seed = 7 }) {
  const [flakes] = useState(() => makeFlakes(count, seed))
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={{
            left: f.left, width: f.size, height: f.size, opacity: f.opacity,
            animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`,
            filter: f.blur ? `blur(${f.blur}px)` : undefined, '--sway': f.sway, '--rest': f.rest,
          }}
        />
      ))}
    </div>
  )
}

/* ── Hueco de foto / logo marcado ──────────────────────────────────── */
function PhotoSlot({ src, alt, label, hint, tone = 'dark', className = '', imgClass = '' }) {
  if (src) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={`w-full h-full object-cover ${imgClass}`} />
      </div>
    )
  }

  const dark = tone === 'dark'
  return (
    <div
      className={`flex flex-col items-center justify-center text-center gap-2 p-6 border-2 border-dashed ${className} ${
        dark ? 'border-[#D9B262]/60 bg-white/[0.05] text-[#F1DFB4]' : 'border-[#C9A35B] bg-[#F4EADB] text-[#7A5A2E]'
      }`}
      role="img"
      aria-label={alt}
    >
      <IcCamera className="w-9 h-9 opacity-80" />
      <span className="font-semibold text-base">{label}</span>
      {hint && <span className="text-sm opacity-80">{hint}</span>}
    </div>
  )
}

/* Botón de donar: enlace interno de la web */
const DonaLink = ({ className, children, innerRef, ...rest }) => (
  <Link ref={innerRef} to={URL_DONACIONES} className={className} {...rest}>{children}</Link>
)

/* Logo de El Reto de Claudia en crema para el fondo rojo */
const Logo = ({ className }) => (
  <img src="/images/logo_elretodeclaudia.png" alt="El Reto de Claudia" className={className} style={{ filter: 'brightness(0) invert(1) sepia(.25) brightness(.98)' }} />
)

/* ── Página ────────────────────────────────────────────────────────── */
export default function Navidad() {
  const heroCtaRef = useRef(null)
  const closeCtaRef = useRef(null)
  const [dockHidden, setDockHidden] = useState(true)
  const [snowPaused, setSnowPaused] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  // La barra fija aparece cuando el botón del hero sale de pantalla
  // y se esconde cuando el botón del cierre está a la vista.
  useEffect(() => {
    const visible = new Map()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting))
      setDockHidden([...visible.values()].some(Boolean))
    })
    ;[heroCtaRef.current, closeCtaRef.current].forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const goToDona = (e) => {
    e.preventDefault()
    document.getElementById('dona')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(PAGE_URL)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = PAGE_URL
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2500)
  }


  return (
    <div className={`nav26 relative min-h-screen overflow-x-clip ${snowPaused ? 'snow-paused' : ''}`}>
      <style>{CSS}</style>
      <GoldDefs />
      <Helmet>
        <html lang="es" />
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESC} />
        <meta name="theme-color" content="#5E1515" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={SEO_TITLE} />
        <meta property="og:description" content={SEO_DESC} />
        <meta property="og:image" content="https://elretodeclaudia.org/images/navidad/claudia-navidad.jpg" />
        <meta name="twitter:title" content={SEO_TITLE} />
        <meta name="twitter:description" content={SEO_DESC} />
        <meta name="twitter:image" content="https://elretodeclaudia.org/images/navidad/claudia-navidad.jpg" />
      </Helmet>

      <Snow />

      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:text-[#2B1A16] focus:px-4 focus:py-3 focus:rounded-lg">
        Saltar al contenido
      </a>

      {/* Cabecera */}
      <header className="relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link to="/" aria-label="El Reto de Claudia, ir a la página principal" className="flex items-center min-h-[44px]">
            <Logo className="h-9 sm:h-11 w-auto" />
          </Link>
          <div className="hidden sm:block">
            <DonaLink className="btn btn--gold !min-h-[48px] !text-base">
              <IcHeart className="w-5 h-5" /> Dona ahora
            </DonaLink>
          </div>
        </div>
      </header>

      <main id="contenido" className="relative z-10">
        {/* 1 · HERO */}
        <section className="relative" aria-labelledby="hero-title">
          {/* Motivos laterales (solo en pantallas anchas, fuera del texto) */}
          <Tree className="hidden xl:block absolute left-[max(8px,calc(50%-700px))] bottom-6 w-[120px] opacity-80" />
          <div className="hidden xl:block absolute right-[max(16px,calc(50%-700px))] top-0 sway"><Bauble className="w-[54px] opacity-80" /></div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-12 sm:pt-10 sm:pb-20 lg:py-16 grid lg:grid-cols-[1.05fr_.95fr] gap-6 sm:gap-10 lg:gap-16 items-center lg:min-h-[calc(100svh-5rem)]">
            <div className="hero-photo order-first lg:order-last">
              <div className="relative mx-auto max-w-[500px]">
                <div className="absolute -inset-2 sm:-inset-3 rounded-[2rem] border border-[#D9B262]/50" aria-hidden="true" />
                {/* FOTO: foto grande de Claudia, vertical 4:5, mínimo 1200 px de alto */}
                <PhotoSlot
                  src={FOTO_HERO}
                  alt="Claudia, de 3 años, sonriendo en brazos junto al árbol de Navidad"
                  label="Foto de Claudia"
                  hint="Vertical 4:5"
                  className="relative rounded-[1.6rem] h-[28svh] min-h-[200px] sm:h-auto sm:aspect-[4/5] w-full shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)]"
                  imgClass="object-[50%_42%]"
                />
                <Sparkle className="absolute -top-4 -right-3 w-8 h-8 twinkle" />
                <Sparkle className="absolute -bottom-3 -left-2 w-5 h-5 twinkle" />
              </div>
            </div>

            <div data-enter className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[#F1DFB4] text-sm sm:text-base font-semibold tracking-wide">
                <Sparkle className="w-4 h-4" />
                Navidad 2026 en El Escorial
              </p>
              <h1 id="hero-title" className="mt-3 text-[2.4rem] leading-[1.08] sm:text-6xl lg:text-[4.1rem] lg:leading-[1.04] font-semibold">
                Esta Navidad regala <span className="gold-text italic pr-1">esperanza</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-[1.075rem] sm:text-xl leading-relaxed text-[#FBF6EE]/90">
                Claudia tiene 3 años. Padece una enfermedad neurodegenerativa que no tiene cura. Tiene muchas ganas de vivir, pero el tiempo juega en su contra.
              </p>
              <p className="mt-3 text-[1.075rem] sm:text-xl leading-relaxed font-semibold text-[#F1DFB4]">
                Tu ayuda es el regalo que no cabe en un paquete.
              </p>
              <div className="mt-6 sm:mt-9 flex flex-col sm:flex-row gap-3">
                <DonaLink innerRef={heroCtaRef} className="btn btn--gold btn--lg w-full sm:w-auto">
                  <IcHeart className="w-5 h-5" /> Dona online
                </DonaLink>
                <a href="#dona" onClick={goToDona} className="btn btn--gold btn--lg w-full sm:w-auto">
                  <IcStore className="w-5 h-5" /> Dona presencial
                </a>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* 2 · QUIÉN ES CLAUDIA */}
        <section className="relative py-16 sm:py-24 lg:py-28" aria-labelledby="claudia-title">
          <Holly className="hidden xl:block absolute right-[max(8px,calc(50%-710px))] top-24 w-[120px] opacity-75" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="order-last md:order-first relative mx-auto w-full max-w-[460px]">
              <div className="absolute -inset-2 sm:-inset-3 rounded-[2rem] border border-[#D9B262]/50" aria-hidden="true" />
              <PhotoSlot
                src={FOTO_CLAUDIA}
                alt="Claudia da un beso en la mejilla junto al árbol de Navidad"
                label="Segunda foto de Claudia"
                className="relative rounded-[1.6rem] aspect-[4/5] w-full shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)]"
                imgClass="object-[38%_45%]"
              />
              <Sparkle className="absolute -top-4 -left-3 w-7 h-7 twinkle" />
            </div>
            <div className="max-w-xl">
              <h2 id="claudia-title" className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight font-semibold">
                Claudia, 3 años y <span className="gold-text">muchas ganas de vivir</span>
              </h2>
              <div className="mt-6 space-y-4 text-lg sm:text-xl leading-relaxed text-[#FBF6EE]/88">
                <p>
                  Claudia nació con <strong className="text-white font-semibold">deficiencia de la proteína D‑bifuncional</strong>, una enfermedad genética muy rara que poco a poco daña su sistema nervioso. Hoy no existe ningún tratamiento.
                </p>
                <p>
                  Somos sus padres. Creamos <strong className="text-white font-semibold">El Reto de Claudia</strong>, una asociación sin ánimo de lucro, para que eso cambie.
                </p>
                <p>Tus donaciones financian investigación para encontrar tratamientos y nos ayudan a unir a investigadores y familias.</p>
              </div>
              <Link to="/claudia" className="ulink mt-7 inline-flex items-center min-h-[44px] text-lg font-semibold text-[#F1DFB4]">
                Lee la historia de Claudia
              </Link>
            </div>
          </div>
        </section>

        <Divider />

        {/* 3 · DONA PRESENCIAL */}
        <section id="dona" className="relative py-16 sm:py-24 lg:py-28 scroll-mt-4" aria-labelledby="dona-title">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 id="dona-title" className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight font-semibold">
                Dona <span className="gold-text">presencial</span>
              </h2>
              <p className="mt-4 text-lg sm:text-xl leading-relaxed text-[#FBF6EE]/88">
                Cualquier cantidad cuenta, y también puedes donar cerca de casa.
              </p>
            </div>

            <div className="card relative overflow-hidden mt-10 rounded-[1.6rem] p-7 sm:p-10 lg:p-14 bg-[#4A0F0F]/60 border border-[#D9B262]/55">
              <div className="absolute inset-3 rounded-[1.2rem] border border-[#D9B262]/25 pointer-events-none" aria-hidden="true" />
              <div className="relative grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center">
                <div>
                  <span className="w-14 h-14 rounded-2xl btn--gold grid place-items-center"><IcStore /></span>
                  <p className="mt-6 text-[#F1DFB4] font-semibold text-lg">En persona, cerca de casa</p>
                  <h3 className="mt-2 text-[2rem] sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold">
                    Dona en los <span className="gold-text">comercios</span> de El&nbsp;Escorial
                  </h3>
                  <p className="mt-5 text-lg sm:text-xl leading-relaxed text-[#FBF6EE]/90 max-w-2xl">
                    Si prefieres donar en mano, puedes hacerlo en los comercios del pueblo.
                  </p>
                </div>
                <Gifts className="hidden md:block w-[200px] lg:w-[250px] opacity-90" />
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* 4 · OTRAS FORMAS DE AYUDAR */}
        <section id="ayudar" className="relative py-16 sm:py-24 lg:py-28 scroll-mt-4" aria-labelledby="ayudar-title">
          <div className="hidden xl:block absolute right-[max(16px,calc(50%-700px))] top-0 sway" style={{ animationDelay: '-2s' }}><Bauble className="w-[50px] opacity-75" /></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 id="ayudar-title" className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight font-semibold">
                Otras formas de <span className="gold-text">ayudar a Claudia</span>
              </h2>
              <p className="mt-4 text-lg sm:text-xl leading-relaxed text-[#FBF6EE]/88">
                Si ahora no puedes donar, hay más maneras de estar a su lado. Todas suman.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              <article className="card glass rounded-[1.6rem] p-7 sm:p-8 flex flex-col">
                <span className="w-14 h-14 rounded-2xl btn--gold grid place-items-center"><IcBuilding /></span>
                <h3 className="mt-6 text-2xl font-semibold">Involucra a tu empresa</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#FBF6EE]/88">
                  Tu empresa puede colaborar con una donación, una campaña solidaria o implicando a empleados y clientes.
                </p>
                <div className="mt-7 md:mt-auto md:pt-7 pt-5 border-t border-[#D9B262]/30">
                  <a href={`mailto:${EMAIL}`} className="ulink inline-flex items-center gap-2.5 min-h-[44px] text-lg font-semibold text-[#F1DFB4] break-all">
                    <IcMail className="w-5 h-5 shrink-0" /> {EMAIL}
                  </a>
                </div>
              </article>

              <article className="card glass rounded-[1.6rem] p-7 sm:p-8 flex flex-col">
                <span className="w-14 h-14 rounded-2xl btn--gold grid place-items-center"><IcMegaphone /></span>
                <h3 className="mt-6 text-2xl font-semibold">¿Conoces a alguien con voz?</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#FBF6EE]/88">
                  Deportistas, influencers, artistas, periodistas, creadores… Una sola persona puede ayudarnos a llegar a miles.
                </p>
                <div className="mt-7 md:mt-auto md:pt-7 pt-5 border-t border-[#D9B262]/30">
                  <a href={`mailto:${EMAIL}`} className="ulink inline-flex items-center gap-2.5 min-h-[44px] text-lg font-semibold text-[#F1DFB4] break-all">
                    <IcMail className="w-5 h-5 shrink-0" /> {EMAIL}
                  </a>
                </div>
              </article>

              <article className="card glass rounded-[1.6rem] p-7 sm:p-8 flex flex-col md:col-span-2 lg:col-span-1">
                <span className="w-14 h-14 rounded-2xl btn--gold grid place-items-center"><IcShare /></span>
                <h3 className="mt-6 text-2xl font-semibold">Síguenos y comparte</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#FBF6EE]/88">
                  Estamos en <strong className="text-white">@elretodeclaudia</strong>. Seguirnos, compartir nuestras publicaciones o enviar esta página a tus contactos también ayuda.
                </p>
                <div className="mt-7 md:mt-auto md:pt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <a href={URL_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn btn--line w-full">
                    <IcInstagram /> Abre Instagram
                  </a>
                  <button type="button" onClick={copyLink} className="btn btn--line w-full">
                    {copied ? <IcCheck className="w-5 h-5" /> : <IcLink className="w-5 h-5" />}
                    <span aria-live="polite">{copied ? 'Enlace copiado' : 'Copia el enlace'}</span>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <Divider />

        {/* 5 · CIERRE */}
        <section className="relative" aria-labelledby="cierre-title">
          <Tree className="hidden xl:block absolute right-[max(8px,calc(50%-700px))] bottom-10 w-[110px] opacity-75" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
            <Kings className="mx-auto w-[200px] sm:w-[250px]" />
            <h2 id="cierre-title" className="mt-8 text-3xl sm:text-4xl lg:text-5xl leading-tight font-semibold">
              Gracias por regalar <span className="gold-text italic pr-1">esperanza</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg sm:text-xl leading-relaxed text-[#FBF6EE]/90">
              <p>
                Cada donativo, cada mensaje y cada vez que alguien comparte su historia nos da fuerzas para seguir. Gracias por acordaros de Claudia en estas fechas.
              </p>
              <p>Os deseamos una feliz Navidad, con salud y con tiempo para disfrutar de los vuestros.</p>
            </div>
            <p className="mt-6 font-serif italic text-xl sm:text-2xl text-[#F1DFB4]">Con todo nuestro cariño, la familia de Claudia</p>
            <div className="mt-9">
              <DonaLink innerRef={closeCtaRef} className="btn btn--gold btn--lg w-full sm:w-auto sm:min-w-[260px]">
                <IcHeart className="w-5 h-5" /> Dona ahora
              </DonaLink>
            </div>
          </div>
        </section>

        {/* Agradecimiento al Ayuntamiento */}
        <section className="relative" aria-label="Agradecimiento al Ayuntamiento de El Escorial">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
            <div className="glass rounded-[1.6rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
              {/* LOGO: Ayuntamiento de El Escorial (PNG con fondo transparente) */}
              <PhotoSlot
                src={LOGO_AYUNTAMIENTO}
                alt="Ayuntamiento de El Escorial"
                label="Logo del Ayuntamiento"
                tone="light"
                className="shrink-0 w-64 h-24 rounded-2xl bg-white"
                imgClass="!object-contain px-4 py-2"
              />
              <p className="text-lg leading-relaxed text-[#FBF6EE]/90">
                Gracias al <strong className="text-white">Ayuntamiento de El Escorial</strong> por su apoyo y por hacer llegar la historia de Claudia a todos los vecinos.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 6 · FOOTER */}
      <footer className="relative z-10 pb-28 sm:pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6"><span className="gold-line block h-px" aria-hidden="true" /></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <Link to="/" aria-label="El Reto de Claudia, ir a la página principal" className="inline-flex">
            <Logo className="h-12 w-auto" />
          </Link>
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-1 text-lg text-[#FBF6EE]/85">
            <li><Link to="/" className="ulink inline-flex items-center min-h-[44px] hover:text-white">elretodeclaudia.org</Link></li>
            <li><a href={`mailto:${EMAIL}`} className="ulink inline-flex items-center min-h-[44px] hover:text-white">{EMAIL}</a></li>
            <li><a href={URL_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="ulink inline-flex items-center min-h-[44px] hover:text-white">@elretodeclaudia</a></li>
          </ul>
          <button
            type="button"
            onClick={() => setSnowPaused((p) => !p)}
            aria-pressed={snowPaused}
            className="self-start md:self-auto min-h-[44px] text-sm text-[#F1DFB4]/80 hover:text-white motion-reduce:hidden"
          >
            {snowPaused ? 'Mover la nieve' : 'Parar la nieve'}
          </button>
        </div>
      </footer>

      {/* Barra fija de donar en móvil */}
      <div className={`dock sm:hidden fixed inset-x-0 bottom-0 z-50 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#4A0F0F]/95 backdrop-blur border-t border-[#D9B262]/40 ${dockHidden ? 'is-hidden' : ''}`}>
        <DonaLink className="btn btn--gold w-full" tabIndex={dockHidden ? -1 : 0} aria-hidden={dockHidden}>
          <IcHeart className="w-5 h-5" /> Dona ahora
        </DonaLink>
      </div>
    </div>
  )
}
