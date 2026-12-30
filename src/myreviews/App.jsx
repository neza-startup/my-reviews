import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faBagShopping,
  faBars,
  faChartColumn,
  faCheck,
  faCircleMinus,
  faMessage,
  faLink,
  faLocationDot,
  faMartiniGlass,
  faMinus,
  faMobileScreen,
  faMobileScreenButton,
  faMugHot,
  faPalette,
  faPlus,
  faRightFromBracket,
  faScissors,
  faStar,
  faUtensils,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import {
  faClock,
  faFaceSmile,
} from '@fortawesome/free-regular-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  CHOOSE_WHATSAPP_URL,
  EMAIL_LABEL,
  EMAIL_MAILTO,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  KIT_WHATSAPP_URL,
  MAPS_URL,
  NEZA_HOST,
  NEZA_URL,
  PHONE_LABEL,
  PHONE_TEL,
  PLACA_WHATSAPP_URL,
  SITE_HOST,
  SITE_URL,
  STAND_WHATSAPP_URL,
  TARJETA_WHATSAPP_URL,
  WHATSAPP_FOOTER_URL,
  WHATSAPP_URL,
} from './contact.js'
import { Card, Phone, Scaled, Stand } from './pieces.jsx'
import ContactChannels from './ContactChannels.jsx'
import ContactSection from './ContactSection.jsx'
import DemoModal from './DemoModal.jsx'
import DemoSection from './DemoSection.jsx'

const STEPS = [
  ['01', '1', '1. Toca', faMobileScreenButton, 'Acerca el celular o escanea el QR', 'Tu cliente toca la tarjeta con su celular (NFC) o escanea el QR con la cámara. Lo que le quede más a la mano.'],
  ['02', '2', '2. Reseña', faMessage, 'Deja su reseña', 'Se abre directo la página de reseñas de tu negocio en Google Maps. Pone sus estrellas, escribe un comentario y listo.'],
  ['03', '3', '3. Destaca', faLocationDot, 'Tu negocio sube en Google Maps', 'Más reseñas recientes ayudan a que más gente te encuentre y te elija cuando busca cerca de ella.'],
]

const BENEFITS = [
  [faStar, 'Más reseñas', 'Le pones el camino fácil a tus clientes: un toque y ya están escribiendo. Sin buscar tu negocio ni copiar links.'],
  [faLocationDot, 'Mejor posición en Maps', 'Más reseñas, y más recientes, ayudan a que te encuentren y te elijan más fácil en Google Maps.'],
  [faMobileScreenButton, 'Sin apps', 'Funciona con el celular que ya traen: NFC o la cámara para el QR. No hay nada que descargar.'],
  [faLink, 'Link editable, sin reimprimir', '¿Cambió tu link o abriste otra sucursal? Lo editas desde el panel y la misma tarjeta sigue funcionando.'],
  [faChartColumn, 'Conteo de toques y escaneos', 'Mira cuántas veces tocan o escanean tu tarjeta, por día y por tarjeta, para saber qué sí funciona.'],
]

const VARIANTS = [
  ['classic', 'Tu Negocio', 'Clásica · blanca'],
  ['black', 'Barbería Don Beto', 'Premium · negra'],
  ['brand', 'Taquería El Güero', 'Con el color de tu marca'],
]

const BULLETS = [
  'Tus negocios y sus tarjetas',
  'Toques y escaneos por tarjeta',
  'Link de destino editable',
]

const STATS = [
  ['Toques', '2,622'],
  ['Escaneos', '1,201'],
  ['Tarjetas activas', '6'],
]

const ROWS = [
  ['Café La Esquina', '2', '1,284', '612'],
  ['Barbería Don Beto', '1', '436', '201'],
  ['Taquería El Güero', '3', '902', '388'],
]

const USES = [
  [faUtensils, 'Restaurantes', 'En la mesa o en la caja: la reseña la dejan antes de irse.'],
  [faMartiniGlass, 'Bares', 'Que se acuerden de ti con las luces prendidas: un toque y listo.'],
  [faMugHot, 'Cafés', 'En el mostrador, junto a la terminal, con el cliente ya contento.'],
  [faScissors, 'Barberías', 'Cuando se ven el corte en el espejo es el mejor momento para pedirla.'],
  [faBagShopping, 'Tiendas', 'En caja o en el aparador, sin presionar ni andar pidiendo.'],
  [faLocationDot, 'Tours', 'Se la das al final del recorrido o la dejas en el punto de salida.'],
]

const PLANS = [
  {
    product: 'tarjeta',
    src: '/myreviews/precios/tarjeta.svg',
    width: 144,
    height: 218,
    title: 'Tarjeta NFC + QR',
    body: 'Tamaño tarjeta de crédito. La dejas en el mostrador, la caja o la entregas en mano.',
    price: '$349',
    items: ['NFC por un lado, QR por el otro', 'Personalizada con tu nombre y colores', 'Link editable desde el panel'],
    button: 'Quiero mi tarjeta',
    href: TARJETA_WHATSAPP_URL,
  },
  {
    product: 'placa',
    src: '/myreviews/precios/placa.svg',
    width: 217,
    height: 217,
    title: 'Placa adherible',
    body: 'Pégala en la puerta, el mostrador, la vitrina o la mesa. Siempre lista para recibir reseñas.',
    price: '$449',
    items: ['Se pega en cualquier superficie', 'NFC + QR de respaldo', 'Personalizada con tu marca'],
    button: 'Quiero mi placa',
    href: PLACA_WHATSAPP_URL,
  },
  {
    product: 'stand',
    src: '/myreviews/precios/stand.svg',
    width: 146,
    height: 200,
    title: 'Stand de mostrador',
    body: 'Acrílico vertical para mesas y barras. Se ve de lejos y siempre está a la mano.',
    price: '$549',
    items: ['Misma tecnología NFC + QR', 'Personalizado con tu marca', 'Ideal para mesas, barras y recepción'],
    button: 'Quiero mi stand',
    href: STAND_WHATSAPP_URL,
  },
]

const COMPARE = [
  ['Tu logo, colores y diseño a la medida', 'yes', 'no'],
  ['Cambia el enlace cuando quieras, sin reimprimir', 'yes', 'no'],
  ['Atención y entrega en persona en Cuernavaca y CDMX', 'yes', 'no'],
  ['Estadísticas de toques y escaneos', 'yes', 'no'],
  ['Funciona con NFC y código QR', 'yes', 'yes'],
]

const COMPARE_MOBILE = [
  ['Diseño', ['Tu logo, colores y', 'diseño a la medida'], 'Diseño genérico', false],
  ['Enlace', 'Cambia el enlace cuando quieras, sin reimprimir', 'Hay que reimprimir', false],
  ['Atención', 'Atención y entrega en persona en Cuernavaca y CDMX', 'Sin atención en persona', false],
  ['Estadísticas', 'Estadísticas de toques y escaneos', 'Sin estadísticas', false],
  ['Tecnología', 'Funciona con NFC y código QR', 'Funciona con NFC y código QR', true],
]

const HOY_STEPS = [
  ['hoy', faFaceSmile, 'Cliente feliz', 'Sale contento de tu negocio.'],
  ['hoy', faRightFromBracket, 'Se va del local', 'Pedirle una reseña en persona se siente incómodo.'],
  ['hoy', faClock, 'Se le olvida', 'Y la reseña nunca llega.'],
  ['amber', faCircleMinus, '0 reseñas nuevas', 'Tu competencia con más reseñas se lleva la confianza.'],
]

const MR_STEPS = [
  ['mr', faFaceSmile, 'Cliente feliz', 'Lo invitas a reseñar mientras la experiencia está fresca.'],
  ['mr', faMobileScreenButton, 'Acerca su celular a la tarjeta', 'Un toque o escanea el QR, sin apps ni cuentas.'],
  ['mr', faLocationDot, 'Abre tu perfil de Google', 'Llega directo a dejar su reseña.'],
  ['done', faStar, 'Reseña publicada ⭐', 'Más reseñas, más confianza y destacas en Google Maps.'],
]

const BANNER_PRODUCTS = [
  ['tarjeta', '/myreviews/banner-tarjeta.svg', 'Tarjeta'],
  ['stand', '/myreviews/banner-stand.svg', 'Stand'],
  ['placa', '/myreviews/banner-placa.svg', 'Placa'],
]

const FAQS = [
  ['¿Mis clientes necesitan una app?', 'Para nada. Acercan el celular (NFC) o escanean el QR con la cámara y se abre directo la página de reseñas de tu negocio en Google Maps.'],
  ['¿Qué pasa si cambio mi link o abro otra sucursal?', 'Lo cambias desde tu panel y la misma tarjeta te sigue sirviendo. No hay que reimprimir nada.'],
  ['¿Funciona en todos los celulares?', 'La mayoría de los celulares actuales leen NFC y todos pueden escanear el QR, así que siempre hay una forma de llegar.'],
  ['¿Cuánto cuesta y en cuánto tiempo la tengo?', 'Cada tarjeta y stand es personalizado, así que cotizamos según tu negocio. Escríbenos y te decimos precio y tiempos.'],
]

const NAV_LINKS = [
  ['#como-funciona', 'Cómo funciona'],
  ['#beneficios', 'Beneficios'],
  ['#formatos', 'Formatos'],
  ['#preguntas', 'Preguntas'],
]

function QuoteLink({ className, children, href = WHATSAPP_URL }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function BrandLockup() {
  return (
    <span className="lockup">
      <span className="lockup-neza">
        <img src="/myreviews/icon-star-neza.svg" width="18" height="18" alt="" />
        <span>Neza</span>
      </span>
      <span className="lockup-divider" aria-hidden="true" />
      <span className="lockup-reviews">
        <img src="/myreviews/icon-pin-star.svg" width="17" height="17" alt="" />
        <span>myReviews</span>
      </span>
    </span>
  )
}

function FooterArrow() {
  return (
    <svg
      className="footer-arrow"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 9L9 3M4 3H9V8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FooterContactLink({ href, icon, iconClass, children, external = false, pill = false, label }) {
  return (
    <a
      className={pill ? 'footer-line footer-social' : 'footer-line'}
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className={pill ? 'footer-pill' : `footer-icon ${iconClass || ''}`.trim()}>
        <img src={icon} alt="" width="15" height="15" />
      </span>
      <span className="footer-social-label">{children}</span>
      <FooterArrow />
    </a>
  )
}

function CompareMark({ kind, tone = 'table' }) {
  const yes = kind === 'yes'
  return (
    <span className={`compare-mark compare-mark-${tone} ${yes ? 'is-yes' : 'is-no'}`}>
      <FontAwesomeIcon icon={yes ? faCheck : faXmark} aria-hidden="true" />
      <span className="compare-sr">{yes ? 'Sí' : 'No'}</span>
    </span>
  )
}

function CompareCta() {
  return (
    <QuoteLink className="btn btn-primary compare-cta">
      Pide tu tarjeta
      <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
    </QuoteLink>
  )
}

function CompareMobile() {
  const [mode, setMode] = useState('myreviews')
  const mine = mode === 'myreviews'
  const tabs = [
    ['generic', 'Otras tarjetas'],
    ['myreviews', 'myReviews'],
  ]

  const onToggleKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const next = event.key === 'Home' || event.key === 'ArrowLeft' ? 'generic' : 'myreviews'
    setMode(next)
    const buttons = event.currentTarget.querySelectorAll('[role="tab"]')
    const index = next === 'generic' ? 0 : 1
    buttons[index]?.focus()
  }

  return (
    <div className="compare-mobile">
      <div
        className="compare-toggle"
        role="tablist"
        aria-label="Comparar myReviews"
        onKeyDown={onToggleKeyDown}
      >
        {tabs.map(([id, label]) => {
          const selected = mode === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`compare-tab-${id}`}
              aria-selected={selected}
              aria-controls="compare-panel"
              tabIndex={selected ? 0 : -1}
              className={selected ? (id === 'myreviews' ? 'is-myreviews' : 'is-generic') : ''}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          )
        })}
      </div>
      <article
        className={mine ? 'compare-card' : 'compare-card is-generic'}
        role="tabpanel"
        id="compare-panel"
        aria-labelledby={`compare-tab-${mode}`}
      >
        <header>
          <h3>{mine ? 'myReviews' : 'Otras tarjetas'}</h3>
        </header>
        {COMPARE_MOBILE.map(([label, ours, theirs, theirsOk]) => {
          const ok = mine || theirsOk
          return (
            <div className={ok ? 'compare-card-row' : 'compare-card-row is-muted'} key={label}>
              <CompareMark kind={ok ? 'yes' : 'no'} tone="card" />
              <span>
                <small>{label}</small>
                <strong>
                  {mine && Array.isArray(ours) ? (
                    <>
                      {ours[0]}
                      <br />
                      {ours[1]}
                    </>
                  ) : (mine ? ours : theirs)}
                </strong>
              </span>
            </div>
          )
        })}
      </article>
    </div>
  )
}

function JourneySteps({ steps, connector }) {
  return (
    <div className="journey-timeline">
      {steps.map(([tone, icon, title, body], index) => (
        <div className="journey-step" data-tone={tone} key={title}>
          <div className="journey-rail">
            <span className="journey-icon" data-tone={tone}>
              <span><FontAwesomeIcon icon={icon} /></span>
            </span>
            {index < steps.length - 1 && <span className={`journey-connector ${connector}`} aria-hidden="true" />}
          </div>
          <div className="journey-copy">
            <strong>{title}</strong>
            <p>{body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function WhatsAppFloat() {
  return createPortal(
    <a
      className="wa-float"
      href={WHATSAPP_FOOTER_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Mándanos mensaje por WhatsApp"
    >
      <span className="wa-float-label">Mándanos mensaje</span>
      <span className="wa-float-btn">
        <FontAwesomeIcon icon={faWhatsapp} />
      </span>
    </a>,
    document.body,
  )
}

function Tag({ children }) {
  return <span className="tag">{children}</span>
}

function Header({ tag, title, sub }) {
  return (
    <div className="section-header">
      {tag ? <Tag>{tag}</Tag> : null}
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
    </div>
  )
}

function HowStepCopy({ icon, title, body, number }) {
  return (
    <>
      <div className="how-card-head">
        <span className="how-card-icon" aria-hidden="true">
          <FontAwesomeIcon icon={icon} />
        </span>
        <h3>{title}</h3>
        {number ? <span className="how-card-num">{number}</span> : null}
      </div>
      <p>{body}</p>
    </>
  )
}

function HowItWorks() {
  const [step, setStep] = useState(0)

  const onTabKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const last = STEPS.length - 1
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : event.key === 'ArrowRight' ? (step === last ? 0 : step + 1)
      : (step === 0 ? last : step - 1)
    setStep(next)
    event.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus()
  }

  return (
    <>
      <div className="how-desktop">
        {STEPS.map(([number, , , icon, title, body], index) => (
          <Fragment key={number}>
            <article className="how-card">
              <HowStepCopy icon={icon} title={title} body={body} number={number} />
            </article>
            {index < STEPS.length - 1 ? <span className="how-dots how-dots-gap" aria-hidden="true" /> : null}
          </Fragment>
        ))}
      </div>
      <div className="how-mobile">
        <div
          className="how-tabs"
          role="tablist"
          aria-label="Pasos"
          onKeyDown={onTabKeyDown}
        >
          {STEPS.map(([, n, label], index) => {
            const selected = step === index
            return (
              <button
                key={n}
                type="button"
                role="tab"
                id={`how-tab-${n}`}
                aria-selected={selected}
                aria-controls="how-panel"
                tabIndex={selected ? 0 : -1}
                className={selected ? 'is-on' : ''}
                onClick={() => setStep(index)}
              >
                <span className="how-tab-slot">
                  <span className="how-tab-num" aria-hidden="true">{n}</span>
                </span>
                <span className="how-tab-label">{label}</span>
              </button>
            )
          })}
          <span className="how-dots how-dots-a" aria-hidden="true" />
          <span className="how-dots how-dots-b" aria-hidden="true" />
        </div>
        <div className="how-panels">
          {STEPS.map(([number, n, , icon, title, body], index) => {
            const selected = step === index
            return (
              <article
                key={number}
                className={selected ? 'how-card how-panel is-on' : 'how-card how-panel'}
                role="tabpanel"
                id={selected ? 'how-panel' : undefined}
                aria-labelledby={`how-tab-${n}`}
                aria-hidden={!selected}
                inert={!selected}
              >
                <HowStepCopy icon={icon} title={title} body={body} />
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}

function Bullet({ children }) {
  return (
    <p className="bullet">
      <span className="dot" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)
  const navRef = useRef(null)
  const openDemo = useCallback((event) => {
    event.preventDefault()
    setMenuOpen(false)
    setDemoOpen(true)
  }, [])
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onPointer = (event) => {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [menuOpen])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1080px)')
    const onChange = () => {
      if (media.matches) setMenuOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setIsScrolled((scrolled) => (scrolled ? y > 12 : y > 24))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const navClass = ['nav', menuOpen ? 'is-open' : '', isScrolled ? 'is-scrolled' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <div className={isScrolled ? 'nav-blur is-visible' : 'nav-blur'} aria-hidden="true" />
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className={navClass} id="inicio" ref={navRef}>
        <div className="nav-shell">
          <div className="nav-pill">
            <div className="nav-inner">
              <a className="logo" href="#inicio" aria-label="Neza myReviews, inicio">
                <BrandLockup />
              </a>
              <nav className="nav-links" aria-label="Secciones">
                {NAV_LINKS.map(([href, label]) => (
                  <a href={href} key={href}>{label}</a>
                ))}
              </nav>
              <div className="nav-actions">
                <a className="btn btn-nav-demo" href="#demo" onClick={openDemo}>
                  Agendar demo
                  <FontAwesomeIcon className="btn-nav-demo-arrow" icon={faArrowRight} />
                </a>
                <QuoteLink className="btn btn-primary btn-nav">Pide tu tarjeta</QuoteLink>
              </div>
              <button
                type="button"
                className="nav-toggle"
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menuOpen}
                aria-controls="nav-mobile"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
              </button>
            </div>
          </div>
          <nav
            className="nav-mobile"
            id="nav-mobile"
            aria-label="Secciones"
            hidden={!menuOpen}
          >
            {NAV_LINKS.map(([href, label]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                <span>{label}</span>
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            ))}
            <div className="nav-mobile-footer">
              <p>¿Tienes un negocio?</p>
              <a
                className="nav-mobile-demo"
                href="#demo"
                onClick={openDemo}
              >
                Agendar demo
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>
          </nav>
        </div>
        {menuOpen ? createPortal(
          <button type="button" className="nav-backdrop" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />,
          document.body,
        ) : null}
      </header>

      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-inner">
            <Tag>Tarjetas NFC + QR para negocios</Tag>
            <h1>
              <span className="line">Más reseñas en Google</span>
              <span className="line accent">con un solo toque</span>
            </h1>
            <p className="hero-sub">Tarjetas y stands de mesa personalizados para tu negocio. Tus clientes acercan el celular o escanean el QR y llegan directo a dejar su reseña en Google Maps.</p>
            <div className="cta-row">
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
              <a className="btn btn-secondary" href="#como-funciona">
                Ver cómo funciona
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-item">
                <span className="hero-trust-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={faMobileScreen} />
                </span>
                <p>Con un toque o con QR</p>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={faPalette} />
                </span>
                <p>Tarjetas y stands personalizados</p>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={faStar} />
                </span>
                <p>Directo a tu reseña en Google</p>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <img className="glow" src="/myreviews/hero-glow.svg" alt="" />
              <Scaled className="at-phone" scale="hero-phone">
                <Phone />
              </Scaled>
              <Scaled className="at-card" scale="hero-card">
                <Card />
              </Scaled>
              <Scaled className="at-stand" scale="hero-stand">
                <Stand />
              </Scaled>
            </div>
          </div>
        </section>

        <section className="section" id="como-funciona">
          <div className="wrap stack">
            <Header
              title="Así de fácil: tocar, reseñar, destacar"
              sub="Tres pasos y tu cliente ya te dejó su opinión, sin complicarse."
            />
            <HowItWorks />
          </div>
        </section>

        <section className="section" id="beneficios">
          <div className="wrap stack">
            <Header
              tag="Beneficios"
              title={<>Todo lo que necesitas para juntar <span className="break">reseñas</span></>}
              sub="Hecho para negocios locales que quieren crecer empezando con lo esencial."
            />
            <div className="benefits">
              <div className="grid-3">
                {BENEFITS.slice(0, 3).map(([icon, title, body]) => (
                  <article className="benefit" key={title}>
                    <span className="icon-bubble"><FontAwesomeIcon icon={icon} /></span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
              <div className="grid-2">
                {BENEFITS.slice(3).map(([icon, title, body]) => (
                  <article className="benefit" key={title}>
                    <span className="icon-bubble"><FontAwesomeIcon icon={icon} /></span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="personalizada">
          <div className="wrap stack">
            <Header
              tag="Personalizada para tu negocio"
              title={<>Una tarjeta con tu marca, no una <span className="break">genérica</span></>}
              sub="Cada tarjeta y stand es personalizado: tu nombre, tus colores, tu link de reseñas y tu QR. Eliges el estilo que va con tu negocio."
            />
            <div className="variants">
              {VARIANTS.map(([theme, business, caption]) => (
                <figure className="variant" key={theme}>
                  <Scaled scale="variant">
                    <Card theme={theme} business={business} />
                  </Scaled>
                  <figcaption>
                    <p className="caption-title">{caption}</p>
                    <p className="caption-biz">{business}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="panel">
          <div className="wrap panel-layout">
            <div className="panel-copy">
              <Tag>Tu panel</Tag>
              <h2>Todas tus tarjetas en un solo lugar</h2>
              <p>Entra a tu panel, mira cómo van tus tarjetas y cambia a dónde mandan, sin tocar la tarjeta física.</p>
              <div className="bullets">
                {BULLETS.map((item) => <Bullet key={item}>{item}</Bullet>)}
              </div>
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
            </div>
            <div className="dashboard" aria-hidden="true">
              <div className="dash-top">
                <p className="dash-title">Panel myReviews</p>
              </div>
              <div className="stats">
                {STATS.map(([label, value]) => (
                  <div className="stat" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <div className="dash-cards">
                {ROWS.map(([name, cards, taps, scans]) => (
                  <div className="dash-card" key={name}>
                    <p>{name}</p>
                    <p>{cards} tarjetas · {taps} toques · {scans} escaneos</p>
                    <p>g.page/r/ejemplo</p>
                  </div>
                ))}
              </div>
              <div className="dash-scroll">
                <div className="dash-table">
                  <div className="dash-head">
                    <span className="col-negocio">NEGOCIO</span>
                    <span className="col-tarjetas">TARJETAS</span>
                    <span className="col-toques">TOQUES</span>
                    <span className="col-escaneos">ESCANEOS</span>
                    <span className="col-link">LINK DE DESTINO</span>
                  </div>
                  {ROWS.map(([name, cards, taps, scans]) => (
                    <div className="dash-row" key={name}>
                      <span className="col-negocio">{name}</span>
                      <span className="col-tarjetas">{cards}</span>
                      <span className="col-toques">{taps}</span>
                      <span className="col-escaneos">{scans}</span>
                      <span className="col-link">g.page/r/ejemplo</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="dest">
                <div>
                  <p className="dest-label">Link de destino · Café La Esquina</p>
                  <p className="dest-url">https://g.page/r/ejemplo/review</p>
                </div>
                <span className="edit-btn">Editar link</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="ideal">
          <div className="wrap stack">
            <Header
              tag="Ideal para"
              title="Si tienes clientes contentos, te sirve"
              sub="Negocios locales donde pedir una reseña a tiempo hace toda la diferencia."
            />
            <div className="grid-3">
              {USES.map(([icon, title, body]) => (
                <article className="usecase" key={title}>
                  <span className="usecase-icon" aria-hidden="true"><FontAwesomeIcon icon={icon} /></span>
                  <span className="accent-bar" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="te-suena">
          <div className="wrap stack journey-stack">
            <Header
              tag="Escenario"
              title={<>Atiendes increíble… y nadie se entera <span className="break">en Google.</span></>}
              sub="Tus clientes se van contentos, pero sin una forma fácil de opinar, la reseña nunca llega."
            />
            <div className="journey">
              <article className="journey-card hoy">
                <header className="journey-head">
                  <h3>Hoy</h3>
                  <p>Lo que pasa casi siempre</p>
                </header>
                <JourneySteps steps={HOY_STEPS} connector="dashed" />
              </article>
              <span className="journey-badge" aria-hidden="true">
                <FontAwesomeIcon icon={faArrowRight} />
              </span>
              <article className="journey-card mr">
                <header className="journey-head">
                  <h3>Con myReviews</h3>
                  <p>La reseña pasa en el momento</p>
                </header>
                <JourneySteps steps={MR_STEPS} connector="solid" />
              </article>
            </div>
            <div className="journey-banner">
              <div className="journey-products">
                {BANNER_PRODUCTS.map(([name, src, label]) => (
                  <div className="journey-product" data-product={name} key={name}>
                    <span className="journey-visual"><img src={src} alt="" /></span>
                    <span className="journey-label">{label}</span>
                  </div>
                ))}
              </div>
              <div className="journey-banner-copy">
                <p className="journey-banner-title">Un toque, sin apps ni cuentas.</p>
                <p>Tu cliente reseña mientras la experiencia sigue fresca.</p>
                <a href="#formatos">Ver formatos →</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="formatos">
          <div className="wrap stack">
            <Header
              tag="Formatos"
              title="Elige cómo lo quieres en tu negocio"
              sub="Todos los formatos van personalizados con tu marca y se pagan una sola vez. El panel es de cobro mensual."
            />
            <div className="price-plans">
              {PLANS.map((plan) => (
                <article className="price-card" key={plan.title}>
                  <div className="price-visual" data-product={plan.product}>
                    <img src={plan.src} alt="" width={plan.width} height={plan.height} />
                  </div>
                  <div className="price-text">
                    <h3>{plan.title}</h3>
                    <p>{plan.body}</p>
                  </div>
                  <div className="price-block">
                    <p className="price-row">
                      <span className="price-num">{plan.price}</span>
                      <span className="price-mxn">MXN c/u</span>
                    </p>
                    <span className="price-pill">Pago único</span>
                  </div>
                  <div className="price-bullets">
                    {plan.items.map((item) => <Bullet key={item}>{item}</Bullet>)}
                  </div>
                  <div className="price-spacer" />
                  <QuoteLink className="btn btn-secondary price-btn" href={plan.href}>{plan.button}</QuoteLink>
                </article>
              ))}
            </div>
            <div className="price-pair">
              <article className="price-kit">
                <div className="price-kit-visual">
                  <img src="/myreviews/precios/kit.svg" alt="" width="330" height="230" />
                </div>
                <div className="price-kit-copy">
                  <div className="price-kit-pills">
                    <span className="price-pill price-pill-solid">Mejor valor</span>
                    <span className="price-pill price-pill-ghost">Pago único</span>
                  </div>
                  <div className="price-text">
                    <h3>Kit tarjeta + stand</h3>
                    <p>Llévate la tarjeta personalizada y el stand de mostrador juntos.</p>
                  </div>
                  <div className="price-kit-price">
                    <p className="price-row">
                      <span className="price-num">$799</span>
                      <span className="price-mxn">MXN</span>
                    </p>
                    <p className="price-kit-note">Por separado, la tarjeta y el stand suman $898 MXN.</p>
                  </div>
                  <QuoteLink className="btn btn-white price-kit-btn" href={KIT_WHATSAPP_URL}>Quiero el kit</QuoteLink>
                </div>
              </article>
              <article className="price-panel">
                <div className="price-text">
                  <h3>Panel myReviews</h3>
                  <p>Para ver tus tarjetas en un solo lugar y cambiar a dónde mandan.</p>
                </div>
                <div className="price-block">
                  <p className="price-row price-row-panel">
                    <span className="price-num">$149</span>
                    <span className="price-mxn">MXN /mes</span>
                  </p>
                  <span className="price-pill">Pago mensual</span>
                </div>
                <div className="price-bullets">
                  <Bullet>Tus negocios y sus tarjetas</Bullet>
                  <Bullet>Toques y escaneos por tarjeta</Bullet>
                  <Bullet>Link de destino editable</Bullet>
                </div>
              </article>
            </div>
            <div className="price-band">
              <div className="price-band-copy">
                <h3>¿No sabes cuál te conviene?</h3>
                <p>Escríbenos, cuéntanos de tu negocio y te ayudamos a elegir. Te atendemos en persona en Cuernavaca y CDMX.</p>
              </div>
              <QuoteLink className="btn btn-primary price-band-btn" href={CHOOSE_WHATSAPP_URL}>Escríbenos por WhatsApp</QuoteLink>
            </div>
            <p className="price-note">Precios en pesos mexicanos (MXN). Todos los formatos incluyen diseño personalizado con tu marca.</p>
          </div>
        </section>

        <section className="section" id="compara">
          <div className="wrap stack">
            <Header
              title="Lo que te llevas con myReviews"
              sub="Muchas tarjetas tienen chip. Pocas se adaptan a tu negocio como la nuestra."
            />
            <div className="compare">
              <table>
                <caption>Comparación entre myReviews y otras tarjetas</caption>
                <colgroup>
                  <col className="label" />
                  <col className="mark ours" />
                  <col className="mark theirs" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">Características</th>
                    <th scope="col"><span className="compare-brand">myReviews</span></th>
                    <th scope="col">Otras tarjetas</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([label, ours, theirs]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td><CompareMark kind={ours} /></td>
                      <td><CompareMark kind={theirs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <CompareMobile />
            <div className="compare-foot">
              <p className="compare-note">Otras tarjetas = tarjetas NFC estándar, sin diseño personalizado ni panel. La entrega depende de cada proveedor.</p>
              <CompareCta />
            </div>
          </div>
        </section>

        <section className="section demo-section" id="demo">
          <div className="wrap">
            <DemoSection />
          </div>
        </section>

        <ContactSection />

        <ContactChannels />

        <section className="section" id="preguntas">
          <div className="wrap stack">
            <Header
              title="Lo que más nos preguntan"
              sub="Si te queda otra duda, escríbenos y te ayudamos."
            />
            <div className="faq-list">
              {FAQS.map(([question, answer], index) => {
                const isOpen = openFaq === index
                const questionId = `faq-q-${index}`
                const answerId = `faq-a-${index}`
                return (
                  <article className={isOpen ? 'faq is-open' : 'faq'} key={question}>
                    <h3>
                      <button
                        type="button"
                        className="faq-q"
                        id={questionId}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span className="faq-q-text">{question}</span>
                        <span className="plus" aria-hidden="true">
                          <FontAwesomeIcon icon={isOpen ? faMinus : faPlus} />
                        </span>
                      </button>
                    </h3>
                    <div
                      className="faq-a"
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                    >
                      <div className="faq-a-inner">
                        <p>{answer}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="faq-cta">
              <p>¿Tienes otra duda?</p>
              <a
                className="faq-whatsapp"
                href={WHATSAPP_FOOTER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escríbenos por WhatsApp
                <span className="faq-whatsapp-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={faWhatsapp} />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div className="final-block">
              <h2>Pon myReviews en tu mostrador</h2>
              <p className="final-sub">Te hacemos tu tarjeta o stand personalizado, desde Cuernavaca y CDMX. Cuéntanos de tu negocio y te cotizamos.</p>
              <QuoteLink className="btn btn-white">Pide tu tarjeta</QuoteLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-cols">
            <div className="footer-brand">
              <a className="logo" href="#inicio" aria-label="Neza myReviews, inicio">
                <BrandLockup />
              </a>
              <p className="footer-tagline">Más reseñas en Google, a un toque.</p>
              <a className="footer-site" href={SITE_URL}>{SITE_HOST}</a>
            </div>
            <nav className="footer-col footer-product" aria-label="Producto">
              <p className="footer-heading">Producto</p>
              <div className="footer-product-links">
                <div className="footer-product-row">
                  <a href="#como-funciona">Cómo funciona</a>
                  <a href="#beneficios">Beneficios</a>
                </div>
                <div className="footer-product-row">
                  <a href="#personalizada">Personalizada</a>
                  <a href="#panel">Panel</a>
                  <a href="#ideal">Ideal para</a>
                </div>
                <div className="footer-product-row">
                  <a href="#formatos">Formatos</a>
                  <a href="#preguntas">Preguntas frecuentes</a>
                </div>
              </div>
            </nav>
            <div className="footer-col footer-neza">
              <p className="footer-heading">Neza Startup</p>
              <div className="footer-contact">
                <FooterContactLink href={MAPS_URL} icon="/myreviews/footer/icon-pin.svg" external>
                  Cuernavaca y CDMX, México
                </FooterContactLink>
                <FooterContactLink href={PHONE_TEL} icon="/myreviews/footer/icon-phone.svg" iconClass="footer-icon-phone">
                  {PHONE_LABEL}
                </FooterContactLink>
                <FooterContactLink href={EMAIL_MAILTO} icon="/myreviews/footer/icon-mail.svg">
                  {EMAIL_LABEL}
                </FooterContactLink>
                <FooterContactLink href={NEZA_URL} icon="/myreviews/footer/icon-globe.svg" external>
                  {NEZA_HOST}
                </FooterContactLink>
              </div>
              <div className="footer-socials">
                <FooterContactLink href={INSTAGRAM_URL} icon="/myreviews/footer/icon-instagram.svg" external pill label="Instagram">
                  @neza.startup
                </FooterContactLink>
                <FooterContactLink href={FACEBOOK_URL} icon="/myreviews/footer/icon-facebook.svg" external pill label="Facebook">
                  /neza.startup
                </FooterContactLink>
                <FooterContactLink href={WHATSAPP_FOOTER_URL} icon="/myreviews/footer/icon-whatsapp.svg" external pill label="WhatsApp">
                  {PHONE_LABEL}
                </FooterContactLink>
              </div>
            </div>
          </div>
          <div className="footer-rule" aria-hidden="true" />
          <p className="footer-copy">© 2026 myReviews by Neza Startup. All rights reserved.</p>
        </div>
      </footer>
      <WhatsAppFloat />
      <DemoModal open={demoOpen} onClose={closeDemo} />
    </>
  )
}
