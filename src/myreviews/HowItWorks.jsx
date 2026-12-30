import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowUp,
  faLocationDot,
  faMessage,
  faMobileScreenButton,
  faStar,
  faWifi,
} from '@fortawesome/free-solid-svg-icons'

const STEPS = [
  {
    number: '01',
    tab: '1',
    label: '1. Toca',
    icon: faMobileScreenButton,
    title: 'Acerca el celular o escanea el QR',
    body: 'Tu cliente toca la tarjeta con su celular (NFC) o escanea el QR con la cámara. Lo que le quede más a la mano.',
    art: 'tap',
  },
  {
    number: '02',
    tab: '2',
    label: '2. Reseña',
    icon: faMessage,
    title: 'Deja su reseña',
    body: 'Se abre directo la página de reseñas de tu negocio en Google Maps. Pone sus estrellas, escribe un comentario y listo.',
    art: 'review',
  },
  {
    number: '03',
    tab: '3',
    label: '3. Destaca',
    icon: faLocationDot,
    title: 'Tu negocio sube en Google Maps',
    body: 'Más reseñas recientes ayudan a que más gente te encuentre y te elija cuando busca cerca de ella.',
    art: 'rank',
  },
]

function GoldStars({ count, className }) {
  return (
    <span className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <FontAwesomeIcon key={index} icon={faStar} />
      ))}
    </span>
  )
}

function StepArt({ kind }) {
  if (kind === 'tap') {
    return (
      <div className="how-art how-art-tap" aria-hidden="true">
        <div className="how-art-review">
          <span className="how-art-pin">
            <FontAwesomeIcon icon={faLocationDot} />
          </span>
          <GoldStars count={3} className="how-art-mini-stars" />
        </div>
        <span className="how-art-nfc">
          <i /><i /><i /><i /><i />
        </span>
        <div className="how-art-phone">
          <span className="how-art-wifi">
            <FontAwesomeIcon icon={faWifi} />
          </span>
        </div>
      </div>
    )
  }

  if (kind === 'review') {
    return (
      <div className="how-art how-art-review-card" aria-hidden="true">
        <div className="how-art-stars-card">
          <GoldStars count={5} className="how-art-five-stars" />
          <span className="how-art-comment">
            <i />
            <i />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="how-art how-art-rank" aria-hidden="true">
      <div className="how-art-marker">
        <span className="how-art-marker-pin">
          <FontAwesomeIcon icon={faLocationDot} />
        </span>
        <span className="how-art-marker-base" />
      </div>
      <span className="how-art-up">
        <FontAwesomeIcon icon={faArrowUp} />
      </span>
    </div>
  )
}

function StepCard({ step, headingId }) {
  return (
    <article className="how-card">
      <div className="how-card-art">
        <StepArt kind={step.art} />
      </div>
      <div className="how-card-copy">
        <div className="how-card-title">
          <span className="how-card-icon">
            <FontAwesomeIcon icon={step.icon} />
          </span>
          <h3 id={headingId}>{step.title}</h3>
        </div>
        <p>{step.body}</p>
      </div>
    </article>
  )
}

export default function HowItWorks() {
  const [step, setStep] = useState(0)
  const active = STEPS[step]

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
        {STEPS.map((item, index) => (
          <div className="how-col" key={item.number}>
            <div className="how-rail">
              <span className="how-num">{item.number}</span>
              {index < STEPS.length - 1 ? <span className="how-rail-dots" aria-hidden="true" /> : null}
            </div>
            <StepCard step={item} />
          </div>
        ))}
      </div>

      <div className="how-mobile">
        <div
          className="how-tabs"
          role="tablist"
          aria-label="Pasos"
          onKeyDown={onTabKeyDown}
        >
          <span className="how-tab-line how-tab-line-a" aria-hidden="true" />
          <span className="how-tab-line how-tab-line-b" aria-hidden="true" />
          {STEPS.map((item, index) => {
            const selected = step === index
            return (
              <button
                key={item.tab}
                type="button"
                role="tab"
                id={`how-tab-${item.tab}`}
                aria-selected={selected}
                aria-controls="how-panel"
                tabIndex={selected ? 0 : -1}
                className={selected ? 'is-on' : ''}
                onClick={() => setStep(index)}
              >
                <span className="how-tab-slot">
                  <span className="how-tab-num">{item.tab}</span>
                </span>
                <span className="how-tab-label">{item.label}</span>
              </button>
            )
          })}
        </div>
        <div
          className="how-panel"
          role="tabpanel"
          id="how-panel"
          aria-labelledby={`how-tab-${active.tab}`}
        >
          <StepCard step={active} headingId="how-panel-title" />
        </div>
      </div>
    </>
  )
}
