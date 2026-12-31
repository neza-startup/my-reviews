import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChartSimple,
  faChevronLeft,
  faChevronRight,
  faLink,
  faLocationDot,
  faMobileScreen,
  faStar,
} from '@fortawesome/free-solid-svg-icons'

const BENEFITS = [
  {
    id: 'resenas',
    tab: 'Reseñas',
    icon: faStar,
    title: 'Más reseñas',
    body: 'Le pones el camino fácil a tus clientes: un toque y ya están escribiendo. Sin buscar tu negocio ni copiar links.',
  },
  {
    id: 'maps',
    tab: 'Maps',
    icon: faLocationDot,
    title: 'Mejor posición en Maps',
    body: 'Más reseñas, y más recientes, ayudan a que te encuentren y te elijan más fácil en Google Maps.',
  },
  {
    id: 'sin-apps',
    tab: 'Sin apps',
    icon: faMobileScreen,
    title: 'Sin apps',
    body: 'Funciona con el celular que ya traen: NFC o la cámara para el QR. No hay nada que descargar.',
  },
  {
    id: 'link',
    tab: 'Link',
    icon: faLink,
    title: 'Link editable, sin reimprimir',
    body: '¿Cambió tu link o abriste otra sucursal? Lo editas desde el panel y la misma tarjeta sigue funcionando.',
  },
  {
    id: 'conteo',
    tab: 'Conteo',
    icon: faChartSimple,
    title: 'Conteo de toques y escaneos',
    body: 'Mira cuántas veces tocan o escanean tu tarjeta, por día y por tarjeta, para saber qué sí funciona.',
  },
]

function BenefitCard({ item }) {
  return (
    <article className="benefit-card">
      <div className="benefit-card-top">
        <span className="benefit-accent" aria-hidden="true" />
        <span className="benefit-card-icon" aria-hidden="true">
          <FontAwesomeIcon icon={item.icon} />
        </span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </article>
  )
}

function BenefitCarousel() {
  const [active, setActive] = useState(0)
  const tabsRef = useRef(null)
  const tabRefs = useRef([])
  const touchX = useRef(null)
  const count = BENEFITS.length
  const item = BENEFITS[active]

  function go(next) {
    setActive((next + count) % count)
  }

  useEffect(() => {
    const tabs = tabsRef.current
    const tab = tabRefs.current[active]
    if (!tabs || !tab) return
    const left = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2
    tabs.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  return (
    <div className="benefit-carousel">
      <div className="benefit-tabs" role="tablist" aria-label="Beneficios" ref={tabsRef}>
        {BENEFITS.map((entry, index) => {
          const selected = index === active
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              id={`benefit-tab-${entry.id}`}
              aria-selected={selected}
              aria-controls="benefit-panel"
              tabIndex={selected ? 0 : -1}
              ref={(node) => { tabRefs.current[index] = node }}
              className={selected ? 'benefit-tab is-on' : 'benefit-tab'}
              onClick={() => go(index)}
            >
              <span className="benefit-tab-slot">
                <span className="benefit-tab-badge">
                  <FontAwesomeIcon icon={entry.icon} />
                </span>
              </span>
              <span className="benefit-tab-label">{entry.tab}</span>
            </button>
          )
        })}
      </div>

      <div
        className="benefit-panel"
        role="tabpanel"
        id="benefit-panel"
        aria-labelledby={`benefit-tab-${item.id}`}
        onTouchStart={(event) => { touchX.current = event.changedTouches[0].clientX }}
        onTouchEnd={(event) => {
          if (touchX.current == null) return
          const dx = event.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) < 40) return
          go(active + (dx < 0 ? 1 : -1))
        }}
      >
        {BENEFITS.map((entry, index) => {
          const selected = index === active
          return (
            <article
              key={entry.id}
              className={selected ? 'benefit-slide is-on' : 'benefit-slide'}
              aria-hidden={!selected}
            >
              <div className="benefit-card-top">
                <span className="benefit-accent" aria-hidden="true" />
                <span className="benefit-card-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={entry.icon} />
                </span>
              </div>
              <div className="benefit-slide-title">
                <h3>{entry.title}</h3>
                <p className="benefit-count">{index + 1} / {count}</p>
              </div>
              <p>{entry.body}</p>
            </article>
          )
        })}
      </div>

      <div className="benefit-controls">
        <button type="button" className="benefit-arrow" aria-label="Beneficio anterior" onClick={() => go(active - 1)}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <div className="benefit-dots">
          {BENEFITS.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              className={index === active ? 'is-on' : ''}
              aria-label={`${entry.title}, ${index + 1} de ${count}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => go(index)}
            />
          ))}
        </div>
        <button type="button" className="benefit-arrow" aria-label="Beneficio siguiente" onClick={() => go(active + 1)}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </div>
  )
}

export default function Beneficios() {
  const [mobile, setMobile] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  ))

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const sync = () => setMobile(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  if (mobile) return <BenefitCarousel />

  return (
    <div className="benefit-grid">
      {BENEFITS.map((item) => (
        <BenefitCard key={item.id} item={item} />
      ))}
    </div>
  )
}
