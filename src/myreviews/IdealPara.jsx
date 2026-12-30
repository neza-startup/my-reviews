import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBagShopping,
  faChevronLeft,
  faChevronRight,
  faLocationDot,
  faMartiniGlass,
  faMugHot,
  faScissors,
  faStar,
  faUtensils,
  faWifi,
} from '@fortawesome/free-solid-svg-icons'

const USES = [
  {
    id: 'restaurantes',
    icon: faUtensils,
    title: 'Restaurantes',
    body: 'En la mesa o en la caja: la reseña la dejan antes de irse.',
    photo: '/myreviews/ideal/restaurantes.webp',
    alt: 'Tacos al pastor con huevo, guacamole y cebolla morada en un plato de barro',
    badge: 'stars',
  },
  {
    id: 'bares',
    icon: faMartiniGlass,
    title: 'Bares',
    body: 'Que se acuerden de ti con las luces prendidas: un toque y listo.',
    photo: '/myreviews/ideal/bares.webp',
    alt: 'Cóctel rojo con una rodaja de lima sobre la barra, con botellas al fondo',
    badge: 'nfc',
  },
  {
    id: 'cafes',
    icon: faMugHot,
    title: 'Cafés',
    body: 'En el mostrador, junto a la terminal, con el cliente ya contento.',
    photo: '/myreviews/ideal/cafes.webp',
    alt: 'Barista sirviendo café de filtro con una tetera de cuello de cisne',
    badge: 'stars',
  },
  {
    id: 'barberias',
    icon: faScissors,
    title: 'Barberías',
    body: 'Cuando se ven el corte en el espejo es el mejor momento para pedirla.',
    photo: '/myreviews/ideal/barberias.webp',
    alt: 'Sillas de barbero de piel café vacías en una barbería',
    badge: 'stars',
  },
  {
    id: 'tiendas',
    icon: faBagShopping,
    title: 'Tiendas',
    body: 'En caja o en el aparador, sin presionar ni andar pidiendo.',
    photo: '/myreviews/ideal/tiendas.webp',
    alt: 'Puesto de artesanías en el mercado El Parián de Puebla',
    badge: 'nfc',
  },
  {
    id: 'tours',
    icon: faLocationDot,
    title: 'Tours',
    body: 'Se la das al final del recorrido o la dejas en el punto de salida.',
    photo: '/myreviews/ideal/tours.webp',
    alt: 'Calle empedrada y el Teatro Juárez en el centro de Guanajuato',
    badge: 'maps',
  },
]

function PhotoBadge({ kind }) {
  if (kind === 'stars') {
    return (
      <span className="ideal-badge" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <FontAwesomeIcon key={index} icon={faStar} />
        ))}
      </span>
    )
  }

  if (kind === 'nfc') {
    return (
      <span className="ideal-badge ideal-badge-nfc" aria-hidden="true">
        <FontAwesomeIcon icon={faWifi} rotation={90} />
        <span>NFC</span>
      </span>
    )
  }

  return (
    <span className="ideal-badge ideal-badge-maps" aria-hidden="true">
      <FontAwesomeIcon icon={faLocationDot} />
      <span>Google Maps</span>
    </span>
  )
}

function IdealCard({ item, index, total, showCount = false }) {
  return (
    <article className="ideal-card">
      <div className="ideal-photo">
        <img
          src={item.photo}
          alt={item.alt}
          width="800"
          height="534"
          loading="lazy"
          decoding="async"
        />
        <PhotoBadge kind={item.badge} />
      </div>
      <div className="ideal-copy">
        <div className="ideal-title-row">
          <h3>{item.title}</h3>
          {showCount ? <p className="ideal-count">{index + 1} / {total}</p> : null}
        </div>
        <p>{item.body}</p>
      </div>
    </article>
  )
}

function IdealCarousel() {
  const [active, setActive] = useState(0)
  const [tabsAtStart, setTabsAtStart] = useState(true)
  const [tabsAtEnd, setTabsAtEnd] = useState(false)
  const tabsRef = useRef(null)
  const tabRefs = useRef([])
  const touchX = useRef(null)
  const count = USES.length
  const item = USES[active]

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

  useEffect(() => {
    const tabs = tabsRef.current
    if (!tabs) return undefined
    const sync = () => {
      setTabsAtStart(tabs.scrollLeft <= 4)
      setTabsAtEnd(tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 2)
    }
    sync()
    tabs.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      tabs.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  return (
    <div className="ideal-carousel">
      <div className="ideal-tabs-wrap">
        <div
          className="ideal-tabs"
          role="tablist"
          aria-label="Tipos de negocio"
          ref={tabsRef}
        >
          {USES.map((entry, index) => {
            const selected = index === active
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                id={`ideal-tab-${entry.id}`}
                aria-selected={selected}
                aria-controls="ideal-panel"
                tabIndex={selected ? 0 : -1}
                ref={(node) => { tabRefs.current[index] = node }}
                className={selected ? 'ideal-tab is-on' : 'ideal-tab'}
                onClick={() => go(index)}
              >
                <span className="ideal-tab-slot">
                  <span className="ideal-tab-badge">
                    <FontAwesomeIcon icon={entry.icon} />
                  </span>
                </span>
                <span className="ideal-tab-label">{entry.title}</span>
              </button>
            )
          })}
        </div>
        <div className={tabsAtStart ? 'ideal-tabs-fade ideal-tabs-fade-left is-start' : 'ideal-tabs-fade ideal-tabs-fade-left'} aria-hidden="true" />
        <div className={tabsAtEnd ? 'ideal-tabs-fade ideal-tabs-fade-right is-end' : 'ideal-tabs-fade ideal-tabs-fade-right'} aria-hidden="true" />
      </div>

      <div
        className="ideal-panel"
        role="tabpanel"
        id="ideal-panel"
        aria-labelledby={`ideal-tab-${item.id}`}
        onTouchStart={(event) => { touchX.current = event.changedTouches[0].clientX }}
        onTouchEnd={(event) => {
          if (touchX.current == null) return
          const dx = event.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) < 40) return
          go(active + (dx < 0 ? 1 : -1))
        }}
      >
        <IdealCard item={item} index={active} total={count} showCount />
      </div>

      <div className="ideal-controls">
        <button type="button" className="ideal-arrow" aria-label="Negocio anterior" onClick={() => go(active - 1)}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <div className="ideal-dots">
          {USES.map((entry, index) => (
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
        <button type="button" className="ideal-arrow" aria-label="Negocio siguiente" onClick={() => go(active + 1)}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </div>
  )
}

export default function IdealPara() {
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

  if (mobile) return <IdealCarousel />

  return (
    <div className="ideal-grid">
      {USES.map((item, index) => (
        <IdealCard key={item.id} item={item} index={index} total={USES.length} />
      ))}
    </div>
  )
}
