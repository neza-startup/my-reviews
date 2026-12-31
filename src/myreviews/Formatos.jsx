import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChevronLeft,
  faChevronRight,
  faCrown,
  faPaintbrush,
  faStar,
} from '@fortawesome/free-solid-svg-icons'
import { Card, Scaled } from './pieces.jsx'

const VARIANTS = [
  ['classic', 'Tu Negocio', 'Clásica blanca', faStar, 'Clásica blanca'],
  ['black', 'Barbería Don Beto', 'Premium negra', faCrown, 'Premium negra'],
  ['brand', 'Taquería El Güero', 'Con el color de tu marca', faPaintbrush, 'Personalizada'],
]

const MOBILE_QUERY = '(max-width: 767px)'
const SLIDE_GAP = 12

function useMobileFormatos() {
  const [mobile, setMobile] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  ))

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY)
    const sync = () => setMobile(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return mobile
}

function DesktopVariants() {
  return (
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
  )
}

function slideStep(track) {
  const slide = track.querySelector('.formatos-slide')
  if (!slide) return 0
  return slide.getBoundingClientRect().width + SLIDE_GAP
}

function FormatosMobile() {
  const [active, setActive] = useState(0)
  const chipsRef = useRef(null)
  const chipRefs = useRef([])
  const trackRef = useRef(null)
  const count = VARIANTS.length
  const current = VARIANTS[active]

  function go(next) {
    const index = Math.max(0, Math.min(count - 1, next))
    setActive(index)
    const track = trackRef.current
    if (!track) return
    const step = slideStep(track)
    track.scrollTo({ left: index * step, behavior: 'smooth' })
  }

  useEffect(() => {
    const row = chipsRef.current
    const chip = chipRefs.current[active]
    if (!row || !chip) return
    const rowBox = row.getBoundingClientRect()
    const chipBox = chip.getBoundingClientRect()
    const pad = 20
    if (chipBox.left < rowBox.left + pad) {
      row.scrollBy({ left: chipBox.left - rowBox.left - pad, behavior: 'smooth' })
    } else if (chipBox.right > rowBox.right - pad) {
      row.scrollBy({ left: chipBox.right - rowBox.right + pad, behavior: 'smooth' })
    }
  }, [active])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    function sync() {
      const step = slideStep(track)
      if (!step) return
      const index = Math.round(track.scrollLeft / step)
      setActive(Math.max(0, Math.min(count - 1, index)))
    }

    track.addEventListener('scroll', sync, { passive: true })
    return () => track.removeEventListener('scroll', sync)
  }, [count])

  return (
    <div className="formatos-mobile">
      <div className="formatos-chips" ref={chipsRef} role="tablist" aria-label="Estilos de tarjeta">
        {VARIANTS.map(([theme, , , icon, chip], index) => {
          const selected = index === active
          return (
            <button
              key={theme}
              type="button"
              role="tab"
              aria-selected={selected}
              ref={(node) => { chipRefs.current[index] = node }}
              className={selected ? 'formatos-chip is-on' : 'formatos-chip'}
              onClick={() => go(index)}
            >
              <FontAwesomeIcon icon={icon} />
              <span>{chip}</span>
            </button>
          )
        })}
      </div>

      <div className="formatos-stage">
        <div className="formatos-track" ref={trackRef}>
          {VARIANTS.map(([theme, business]) => (
            <div className="formatos-slide" key={theme}>
              <Scaled scale="variant-mobile">
                <Card theme={theme} business={business} />
              </Scaled>
            </div>
          ))}
        </div>
        <div className="formatos-caption">
          <p className="formatos-caption-title">{current[2]}</p>
          <p className="formatos-caption-biz">{current[1]}</p>
        </div>
      </div>

      <div className="formatos-controls">
        <button
          type="button"
          className="formatos-arrow"
          aria-label="Tarjeta anterior"
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <div className="formatos-dots">
          {VARIANTS.map(([theme, , , , chip], index) => (
            <button
              key={theme}
              type="button"
              className={index === active ? 'is-on' : ''}
              aria-label={`${chip}, ${index + 1} de ${count}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => go(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="formatos-arrow"
          aria-label="Tarjeta siguiente"
          disabled={active === count - 1}
          onClick={() => go(active + 1)}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </div>
  )
}

export default function Formatos() {
  return useMobileFormatos() ? <FormatosMobile /> : <DesktopVariants />
}
