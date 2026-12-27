import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { DEMO_WHATSAPP_URL } from './contact.js'
import CalendlyEmbed, { CALENDLY_MIN_HEIGHT, CALENDLY_MOBILE_HEIGHT } from './CalendlyEmbed.jsx'
import ExternalArrow from './ExternalArrow.jsx'

const CHECKS = [
  'Vemos cómo pedirían reseñas en tu negocio',
  'Resolvemos todas tus dudas en el momento',
  'Agenda la reunión sin compromiso',
]

const MOBILE_DEMO_QUERY = '(max-width: 1079px)'

function useMobileDemo() {
  const [mobile, setMobile] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(MOBILE_DEMO_QUERY).matches
  ))

  useEffect(() => {
    const media = window.matchMedia(MOBILE_DEMO_QUERY)
    const sync = () => setMobile(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return mobile
}

export default function DemoSection() {
  const rootRef = useRef(null)
  const mobile = useMobileDemo()
  const [embedReady, setEmbedReady] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const node = rootRef.current
    if (!node || embedReady) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEmbedReady(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [embedReady])

  return (
    <div className="demo" ref={rootRef}>
      <div className="demo-copy">
        <h2>Conoce cómo conseguirías más reseñas en Google</h2>
        <p className="demo-lead">
          Platiquemos de tu negocio y te mostramos en vivo cómo tus clientes dejarían su reseña en Google con un toque de la tarjeta NFC.
        </p>
        <ul className="demo-checks">
          {CHECKS.map((item) => (
            <li key={item}>
              <span className="demo-check" aria-hidden="true">
                <FontAwesomeIcon icon={faCircleCheck} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <a className="demo-wa" href={DEMO_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <span>¿Prefieres mandarnos mensaje?</span>
          <span className="demo-wa-brand">
            <span className="demo-wa-name">WhatsApp</span>
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            <ExternalArrow />
          </span>
        </a>
      </div>
      <div className="demo-cal">
        {embedReady ? (
          <CalendlyEmbed
            key={mobile ? 'mobile' : 'desktop'}
            title="Selecciona día y hora para tu demo"
            heightPad={0}
            minHeight={mobile ? CALENDLY_MOBILE_HEIGHT : CALENDLY_MIN_HEIGHT}
            fitMobileCalendar={mobile}
          />
        ) : (
          <div className="demo-cal-placeholder" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}
