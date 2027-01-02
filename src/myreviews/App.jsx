import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faBars,
  faCheck,
  faCircleMinus,
  faClock,
  faFaceSmile,
  faLocationDot,
  faMinus,
  faMobileScreen,
  faPalette,
  faPlus,
  faRightFromBracket,
  faStar,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  CHOOSE_WHATSAPP_URL,
  EMAIL_LABEL,
  EMAIL_MAILTO,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  KIT_WHATSAPP_URL,
  PANEL_WHATSAPP_URL,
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
import HowItWorks from './HowItWorks.jsx'
import IdealPara from './IdealPara.jsx'
import Marquee from './Marquee.jsx'
import Beneficios from './Beneficios.jsx'
import Formatos from './Formatos.jsx'

const BULLETS = [
  'Tus negocios y sus tarjetas',
  'Toques y escaneos por tarjeta',
  'Link de destino editable',
]

const SHOW_PANEL = true
const SHOW_KIT = false

const PANEL_IPAD_MEDIA = '(min-width: 721px)'
const PANEL_IPAD_SIZES = '760px'
const PANEL_IPAD_WEBP_SRCSET =
  '/myreviews/panel-ipad/panel-ipad-800.webp 800w, /myreviews/panel-ipad/panel-ipad-1520.webp 1520w, /myreviews/panel-ipad/panel-ipad-2614.webp 2614w'
const PANEL_IPAD_PNG_SRCSET =
  '/myreviews/panel-ipad/panel-ipad-1520.png 1520w, /myreviews/panel-ipad/panel-ipad-2614.png 2614w'
const PANEL_IPAD_PLACEHOLDER =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='

const PANEL_IPAD_VERTICAL_MEDIA = '(max-width: 720px)'
const PANEL_IPAD_VERTICAL_SIZES = 'min(320px, calc(100vw - 40px))'
const PANEL_IPAD_VERTICAL_WEBP_SRCSET =
  '/myreviews/panel-ipad/panel-ipad-vertical-320.webp 320w, /myreviews/panel-ipad/panel-ipad-vertical-640.webp 640w, /myreviews/panel-ipad/panel-ipad-vertical-960.webp 960w, /myreviews/panel-ipad/panel-ipad-vertical-2790.webp 2790w'
const PANEL_IPAD_VERTICAL_PNG_SRCSET =
  '/myreviews/panel-ipad/panel-ipad-vertical-640.png 640w, /myreviews/panel-ipad/panel-ipad-vertical-960.png 960w'

const PRICE_PRECIOS = '/myreviews/precios'

const PLANS = [
  {
    product: 'tarjeta',
    tab: 'Tarjeta',
    width: 144,
    height: 218,
    webpSrcSet: `${PRICE_PRECIOS}/tarjeta-218.webp 1x, ${PRICE_PRECIOS}/tarjeta-436.webp 2x, ${PRICE_PRECIOS}/tarjeta-654.webp 3x`,
    pngSrc: `${PRICE_PRECIOS}/tarjeta-218.png`,
    pngSrcSet: `${PRICE_PRECIOS}/tarjeta-218.png 1x, ${PRICE_PRECIOS}/tarjeta-436.png 2x, ${PRICE_PRECIOS}/tarjeta-654.png 3x`,
    title: 'Tarjeta NFC + QR',
    body: 'Tamaño tarjeta de crédito. La dejas en el mostrador, la caja o la entregas en mano.',
    price: '$349',
    items: ['NFC por un lado, QR por el otro', 'Personalizada con tu nombre y colores', 'Link editable desde el panel'],
    button: 'Quiero mi tarjeta',
    href: TARJETA_WHATSAPP_URL,
  },
  {
    product: 'placa',
    tab: 'Placa',
    width: 217,
    height: 217,
    webpSrcSet: `${PRICE_PRECIOS}/placa-182.webp 1x, ${PRICE_PRECIOS}/placa-364.webp 2x, ${PRICE_PRECIOS}/placa-546.webp 3x`,
    pngSrc: `${PRICE_PRECIOS}/placa-182.png`,
    pngSrcSet: `${PRICE_PRECIOS}/placa-182.png 1x, ${PRICE_PRECIOS}/placa-364.png 2x, ${PRICE_PRECIOS}/placa-546.png 3x`,
    title: 'Placa adherible',
    body: 'Pégala en la puerta, el mostrador, la vitrina o la mesa. Siempre lista para recibir reseñas.',
    price: '$449',
    items: ['Se pega en cualquier superficie', 'NFC + QR de respaldo', 'Personalizada con tu marca'],
    button: 'Quiero mi placa',
    href: PLACA_WHATSAPP_URL,
  },
  {
    product: 'stand',
    tab: 'Stand',
    featured: true,
    width: 146,
    height: 200,
    webpSrcSet: `${PRICE_PRECIOS}/stand-200.webp 1x, ${PRICE_PRECIOS}/stand-400.webp 2x, ${PRICE_PRECIOS}/stand-600.webp 3x`,
    pngSrc: `${PRICE_PRECIOS}/stand-200.png`,
    pngSrcSet: `${PRICE_PRECIOS}/stand-200.png 1x, ${PRICE_PRECIOS}/stand-400.png 2x, ${PRICE_PRECIOS}/stand-600.png 3x`,
    title: 'Stand de mostrador',
    body: 'Acrílico vertical para mesas y barras. Se ve de lejos y siempre está a la mano.',
    price: '$549',
    items: ['Misma tecnología NFC + QR', 'Personalizado con tu marca', 'Ideal para mesas, barras y recepción'],
    button: 'Quiero mi stand',
    href: STAND_WHATSAPP_URL,
  },
]

const PANEL_PLAN = {
  product: 'panel',
  title: 'Panel myReviews',
  body: 'Administra todas tus tarjetas en un solo lugar y cambia a dónde llevan cuando quieras.',
  price: '$149',
  mxn: 'MXN /mes (Pago mensual)',
  items: BULLETS,
  button: 'Quiero el panel',
  href: PANEL_WHATSAPP_URL,
}

const PRICE_PANEL_IPAD_SIZES = '(max-width: 1100px) 42vw, 235px'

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
  [faFaceSmile, 'Cliente feliz', 'Sale contento de tu negocio.'],
  [faRightFromBracket, 'Se va del local', 'Pedirle una reseña en persona se siente incómodo.'],
  [faClock, 'Se le olvida', 'Y la reseña nunca llega.'],
  [faCircleMinus, '0 reseñas nuevas', 'Tu competencia con más reseñas se lleva la confianza.', 'result'],
]

const MR_STEPS = [
  [faFaceSmile, 'Cliente feliz', 'Lo invitas a reseñar mientras la experiencia está fresca.'],
  [faMobileScreen, 'Acerca su celular a la tarjeta', 'Un toque o escanea el QR, sin apps ni cuentas.'],
  [faLocationDot, 'Abre tu perfil de Google', 'Llega directo a dejar su reseña.'],
  [faStar, 'Reseña publicada', 'Más reseñas, más confianza y destacas en Google Maps.', 'star'],
]

const BANNER_UN_TOQUE = '/myreviews/un-toque'

const BANNER_PRODUCTS = [
  {
    name: 'tarjeta',
    label: 'Tarjeta',
    width: 86,
    height: 129,
    webpSrcSet: `${BANNER_UN_TOQUE}/tarjeta@1x.webp 1x, ${BANNER_UN_TOQUE}/tarjeta@2x.webp 2x, ${BANNER_UN_TOQUE}/tarjeta@3x.webp 3x`,
    pngSrc: `${BANNER_UN_TOQUE}/tarjeta@1x.png`,
    pngSrcSet: `${BANNER_UN_TOQUE}/tarjeta@1x.png 1x, ${BANNER_UN_TOQUE}/tarjeta@2x.png 2x, ${BANNER_UN_TOQUE}/tarjeta@3x.png 3x`,
  },
  {
    name: 'stand',
    label: 'Stand',
    width: 103,
    height: 121,
    sizes: '(max-width: 900px) 88.95px, 103.19px',
    webpSrcSet: `${BANNER_UN_TOQUE}/stand@1x.webp 103w, ${BANNER_UN_TOQUE}/stand@2x.webp 206w, ${BANNER_UN_TOQUE}/stand@3x.webp 310w`,
    pngSrc: `${BANNER_UN_TOQUE}/stand@1x.png`,
    pngSrcSet: `${BANNER_UN_TOQUE}/stand@1x.png 103w, ${BANNER_UN_TOQUE}/stand@2x.png 206w, ${BANNER_UN_TOQUE}/stand@3x.png 310w`,
  },
  {
    name: 'placa',
    label: 'Placa',
    width: 128,
    height: 128,
    sizes: '(max-width: 900px) 106.05px, 128.14px',
    webpSrcSet: `${BANNER_UN_TOQUE}/placa@1x.webp 128w, ${BANNER_UN_TOQUE}/placa@2x.webp 256w, ${BANNER_UN_TOQUE}/placa@3x.webp 384w`,
    pngSrc: `${BANNER_UN_TOQUE}/placa@1x.png`,
    pngSrcSet: `${BANNER_UN_TOQUE}/placa@1x.png 128w, ${BANNER_UN_TOQUE}/placa@2x.png 256w, ${BANNER_UN_TOQUE}/placa@3x.png 384w`,
  },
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
      {steps.map(([icon, title, body, mark], index) => (
        <div className="journey-step" data-mark={mark} key={title}>
          <div className="journey-rail">
            <span className="journey-icon">
              <FontAwesomeIcon icon={icon} />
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

function JourneyCard({ kind, title, steps, connector, active }) {
  return (
    <article
      className={`journey-card ${kind}${active ? ' is-active' : ''}`}
      id={`journey-panel-${kind}`}
      role="tabpanel"
      aria-labelledby={`journey-tab-${kind}`}
    >
      <header className="journey-head">
        {kind === 'hoy' ? (
          <img className="journey-head-icon" src="/myreviews/icon-hoy-x.svg" width="24" height="24" alt="" />
        ) : (
          <span className="journey-head-icon journey-head-pin" aria-hidden="true">
            <FontAwesomeIcon icon={faLocationDot} />
          </span>
        )}
        <h3>{title}</h3>
      </header>
      <JourneySteps steps={steps} connector={connector} />
    </article>
  )
}

function JourneyCompare() {
  const [mode, setMode] = useState('mr')
  const tabs = [
    ['hoy', 'Hoy'],
    ['mr', 'Con myReviews'],
  ]

  const onToggleKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const next = event.key === 'Home' || event.key === 'ArrowLeft' ? 'hoy' : 'mr'
    setMode(next)
    const buttons = event.currentTarget.querySelectorAll('[role="tab"]')
    const index = next === 'hoy' ? 0 : 1
    buttons[index]?.focus()
  }

  return (
    <div className="journey">
      <div
        className="journey-tabs"
        role="tablist"
        aria-label="Comparar Hoy y Con myReviews"
        onKeyDown={onToggleKeyDown}
      >
        {tabs.map(([id, label]) => {
          const selected = mode === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`journey-tab-${id}`}
              aria-selected={selected}
              aria-controls={`journey-panel-${id}`}
              tabIndex={selected ? 0 : -1}
              className={selected ? 'is-active' : ''}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          )
        })}
      </div>
      <JourneyCard kind="hoy" title="Hoy" steps={HOY_STEPS} connector="dashed" active={mode === 'hoy'} />
      <span className="journey-badge" aria-hidden="true">
        <FontAwesomeIcon icon={faArrowRight} />
      </span>
      <JourneyCard kind="mr" title="Con myReviews" steps={MR_STEPS} connector="solid" active={mode === 'mr'} />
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

function PriceBullet({ children }) {
  return (
    <p className="bullet">
      <span className="compare-mark compare-mark-table is-yes panel-check" aria-hidden="true">
        <FontAwesomeIcon icon={faCheck} />
      </span>
      {children}
    </p>
  )
}

const PRICE_MOBILE_QUERY = '(max-width: 720px)'

function usePriceMobile() {
  const [mobile, setMobile] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(PRICE_MOBILE_QUERY).matches
  ))

  useEffect(() => {
    const media = window.matchMedia(PRICE_MOBILE_QUERY)
    const sync = () => setMobile(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return mobile
}

function PriceCard({ plan, active = true, mobile = false }) {
  const featured = Boolean(plan.featured)
  return (
    <article
      className={[
        'price-card',
        featured ? 'is-featured' : '',
        active ? 'is-active' : '',
      ].filter(Boolean).join(' ')}
      data-product={plan.product}
      {...(mobile ? {
        role: 'tabpanel',
        id: `price-panel-${plan.product}`,
        'aria-labelledby': `price-tab-${plan.product}`,
        hidden: !active,
      } : {})}
    >
      <div className="price-visual" data-product={plan.product}>
        {plan.product === 'panel' ? (
          <picture>
            <source
              type="image/webp"
              srcSet={PANEL_IPAD_WEBP_SRCSET}
              sizes={PRICE_PANEL_IPAD_SIZES}
            />
            <img
              src="/myreviews/panel-ipad/panel-ipad-1520.png"
              srcSet={PANEL_IPAD_PNG_SRCSET}
              sizes={PRICE_PANEL_IPAD_SIZES}
              alt=""
              width="2614"
              height="1860"
            />
          </picture>
        ) : (
          <picture>
            <source type="image/webp" srcSet={plan.webpSrcSet} />
            <img
              src={plan.pngSrc}
              srcSet={plan.pngSrcSet}
              alt=""
              width={plan.width}
              height={plan.height}
              decoding="async"
            />
          </picture>
        )}
      </div>
      <div className="price-info">
        <div className="price-text">
          <h3>{plan.title}</h3>
          <p>{plan.body}</p>
        </div>
        <div className="price-block">
          <p className="price-row">
            <span className="price-num">{plan.price}</span>
            <span className="price-mxn">{plan.mxn || 'MXN c/u (Pago único)'}</span>
          </p>
        </div>
        <div className="price-rule" aria-hidden="true" />
        <div className="price-bullets">
          {plan.items.map((item) => <PriceBullet key={item}>{item}</PriceBullet>)}
        </div>
        <QuoteLink
          className={featured ? 'btn btn-primary price-btn' : 'btn btn-secondary price-btn'}
          href={plan.href}
        >
          {plan.button}
        </QuoteLink>
      </div>
    </article>
  )
}

function PricePlans() {
  const mobile = usePriceMobile()
  const [active, setActive] = useState('stand')

  const onTabKeyDown = (event) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const index = PLANS.findIndex((plan) => plan.product === active)
    const next = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? PLANS.length - 1
        : event.key === 'ArrowRight'
          ? (index + 1) % PLANS.length
          : (index - 1 + PLANS.length) % PLANS.length
    const product = PLANS[next].product
    setActive(product)
    event.currentTarget.querySelector(`#price-tab-${product}`)?.focus()
  }

  return (
    <>
      {mobile ? (
        <div
          className="price-tabs"
          role="tablist"
          aria-label="Formatos"
          onKeyDown={onTabKeyDown}
        >
          {PLANS.map((plan) => {
            const selected = active === plan.product
            return (
              <button
                key={plan.product}
                type="button"
                role="tab"
                id={`price-tab-${plan.product}`}
                aria-selected={selected}
                aria-controls={`price-panel-${plan.product}`}
                tabIndex={selected ? 0 : -1}
                className={selected ? 'is-active' : ''}
                onClick={() => setActive(plan.product)}
              >
                {plan.tab}
              </button>
            )
          })}
        </div>
      ) : null}
      <div className={SHOW_PANEL ? 'price-plans has-panel' : 'price-plans'}>
        {PLANS.map((plan) => (
          <PriceCard
            key={plan.product}
            plan={plan}
            active={!mobile || active === plan.product}
            mobile={mobile}
          />
        ))}
        {SHOW_PANEL && !mobile ? <PriceCard plan={PANEL_PLAN} /> : null}
      </div>
      {SHOW_PANEL && mobile ? <PricePanelMobile /> : null}
    </>
  )
}

function PricePanelMobile() {
  return (
    <article className="price-panel-mobile">
      <div className="price-text">
        <h3>{PANEL_PLAN.title}</h3>
        <p>{PANEL_PLAN.body}</p>
      </div>
      <div className="price-panel-mobile-detail">
        <p className="price-row">
          <span className="price-num">{PANEL_PLAN.price}</span>
          <span className="price-mxn">{PANEL_PLAN.mxn}</span>
        </p>
        <div className="price-bullets">
          {PANEL_PLAN.items.map((item) => <PriceBullet key={item}>{item}</PriceBullet>)}
        </div>
      </div>
      <QuoteLink className="btn btn-secondary price-btn" href={PANEL_PLAN.href}>
        {PANEL_PLAN.button}
      </QuoteLink>
    </article>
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
            <p className="hero-sub">
              Tarjetas y stands de mesa personalizados
              <br className="hero-sub-break" />
              {' '}para tu negocio. Tus clientes acercan el celular
              <br className="hero-sub-break" />
              {' '}o escanean el QR y llegan directo a dejar
              <br className="hero-sub-break" />
              {' '}su reseña en Google Maps.
            </p>
            <div className="cta-row">
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
              <a className="btn btn-secondary" href="#como-funciona">
                Ver cómo funciona
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-item">
                <span className="hero-trust-icon hero-trust-icon-phone" aria-hidden="true">
                  <FontAwesomeIcon icon={faMobileScreen} />
                </span>
                <p>Con un toque<br className="hero-trust-break" /> o con QR</p>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-icon hero-trust-icon-palette" aria-hidden="true">
                  <FontAwesomeIcon icon={faPalette} />
                </span>
                <p>Tarjetas y stands<br className="hero-trust-break" /> personalizados</p>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-icon hero-trust-icon-star" aria-hidden="true">
                  <FontAwesomeIcon icon={faStar} />
                </span>
                <p>Directo a tu reseña<br className="hero-trust-break" /> en Google</p>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual-stage">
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
          </div>
        </section>

        <Marquee />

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
              title="Todo lo que necesitas para juntar reseñas"
              sub="Hecho para negocios locales que quieren crecer empezando con lo esencial."
            />
            <Beneficios />
            <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
          </div>
        </section>

        <section className="section" id="personalizada">
          <div className="wrap stack">
            <Header
              title={<>Una tarjeta con tu marca, no una <span className="break">genérica</span></>}
              sub="Cada tarjeta y stand es personalizado: tu nombre, tus colores, tu link de reseñas y tu QR. Eliges el estilo que va con tu negocio."
            />
            <Formatos />
          </div>
        </section>

        <section className="section" id="panel">
          <div className="wrap panel-layout">
            <div className="panel-copy">
              <h2>
                <span className="panel-title-line">Todas tus tarjetas</span>
                <span className="panel-title-line panel-title-accent">en un solo lugar</span>
              </h2>
              <p>Entra a tu panel, mira cómo van tus tarjetas y cambia a dónde mandan, sin tocar la tarjeta física.</p>
              <ul className="panel-list">
                {BULLETS.map((item) => (
                  <li key={item}>
                    <span className="compare-mark compare-mark-table is-yes panel-check" aria-hidden="true">
                      <FontAwesomeIcon icon={faCheck} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <QuoteLink className="btn btn-primary panel-cta">
                Pide tu tarjeta
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </QuoteLink>
            </div>
            <figure className="panel-ipad-vertical">
              <picture>
                <source
                  media={PANEL_IPAD_VERTICAL_MEDIA}
                  type="image/webp"
                  srcSet={PANEL_IPAD_VERTICAL_WEBP_SRCSET}
                  sizes={PANEL_IPAD_VERTICAL_SIZES}
                />
                <source
                  media={PANEL_IPAD_VERTICAL_MEDIA}
                  srcSet={PANEL_IPAD_VERTICAL_PNG_SRCSET}
                  sizes={PANEL_IPAD_VERTICAL_SIZES}
                />
                <img
                  src={PANEL_IPAD_PLACEHOLDER}
                  width="2790"
                  height="3922"
                  alt="Panel de myReviews en iPad"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
            <figure className="panel-ipad">
              <picture>
                <source
                  media={PANEL_IPAD_MEDIA}
                  type="image/webp"
                  srcSet={PANEL_IPAD_WEBP_SRCSET}
                  sizes={PANEL_IPAD_SIZES}
                />
                <source
                  media={PANEL_IPAD_MEDIA}
                  srcSet={PANEL_IPAD_PNG_SRCSET}
                  sizes={PANEL_IPAD_SIZES}
                />
                <img
                  src={PANEL_IPAD_PLACEHOLDER}
                  width="2614"
                  height="1860"
                  alt="Panel de myReviews en iPad"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
        </section>

        <section className="section" id="ideal">
          <div className="wrap stack">
            <Header
              title="Si tienes clientes contentos, te sirve"
              sub="Negocios locales donde pedir una reseña a tiempo hace toda la diferencia."
            />
            <IdealPara />
          </div>
        </section>

        <section className="section" id="te-suena">
          <div className="wrap stack journey-stack">
            <Header
              title={<>Atiendes increíble… y nadie se entera <span className="break">en Google.</span></>}
              sub="Tus clientes se van contentos, pero sin una forma fácil de opinar, la reseña nunca llega."
            />
            <JourneyCompare />
            <div className="journey-banner">
              <div className="journey-products">
                {BANNER_PRODUCTS.map((product) => (
                  <div className="journey-product" data-product={product.name} key={product.name}>
                    <span className="journey-visual">
                      <picture>
                        <source
                          type="image/webp"
                          srcSet={product.webpSrcSet}
                          sizes={product.sizes}
                        />
                        <img
                          src={product.pngSrc}
                          srcSet={product.pngSrcSet}
                          sizes={product.sizes}
                          alt=""
                          width={product.width}
                          height={product.height}
                          decoding="async"
                        />
                      </picture>
                    </span>
                    <span className="journey-label">{product.label}</span>
                  </div>
                ))}
              </div>
              <div className="journey-banner-copy">
                <p className="journey-banner-title">Un toque, sin apps ni cuentas.</p>
                <p>Tu cliente reseña mientras la experiencia sigue fresca.</p>
              </div>
              <a className="journey-banner-link" href="#formatos">
                Ver formatos
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="formatos">
          <div className="wrap stack">
            <Header
              title="Elige cómo lo quieres en tu negocio"
              sub="Todos los formatos van personalizados con tu marca y se pagan una sola vez. El panel es de cobro mensual."
            />
            <PricePlans />
            {SHOW_KIT ? (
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
            ) : null}
            <div className="price-foot">
              <div className="price-band">
                <div className="price-band-copy">
                  <h3>¿No sabes cuál te conviene?</h3>
                  <p>Escríbenos, cuéntanos de tu negocio y te ayudamos a elegir. Te atendemos en persona en Cuernavaca y CDMX.</p>
                </div>
                <QuoteLink className="btn btn-secondary price-band-btn" href={CHOOSE_WHATSAPP_URL}>
                  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
                  Escríbenos por WhatsApp
                </QuoteLink>
              </div>
              <div className="price-split" aria-hidden="true" />
              <p className="price-note">Precios en pesos mexicanos (MXN). Todos los formatos incluyen diseño personalizado con tu marca.</p>
            </div>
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
