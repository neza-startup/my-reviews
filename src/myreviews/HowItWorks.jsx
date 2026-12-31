import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowUp,
  faLocationDot,
  faQrcode,
  faStar,
} from '@fortawesome/free-solid-svg-icons'

const STEPS = [
  {
    number: '01',
    tab: '1',
    label: '1. Toca',
    title: 'Acerca el celular o escanea el QR',
    body: 'Tu cliente toca la tarjeta con su celular (NFC) o escanea el QR con la cámara. Lo que le quede más a la mano.',
    art: 'tap',
  },
  {
    number: '02',
    tab: '2',
    label: '2. Reseña',
    title: 'Deja su reseña',
    body: 'Se abre directo la página de reseñas de tu negocio en Google Maps. Pone sus estrellas, escribe un comentario y listo.',
    art: 'review',
  },
  {
    number: '03',
    tab: '3',
    label: '3. Destaca',
    title: 'Tu negocio sube en Google Maps',
    body: 'Más reseñas recientes ayudan a que más gente te encuentre y te elija cuando busca cerca de ella.',
    art: 'rank',
  },
]

function NfcWaves() {
  return (
    <svg
      className="how-art-nfc"
      viewBox="0 0 54.3052 84"
      width="54.3052"
      height="84"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.16082 21.6075C12.0186 24.1807 14.3036 27.3258 15.8677 30.8388C17.4318 34.3519 18.2401 38.1545 18.2401 42C18.2401 45.8455 17.4318 49.6481 15.8677 53.1612C14.3036 56.6742 12.0186 59.8193 9.16082 62.3925C8.07913 63.3665 6.65484 63.8709 5.20127 63.7947C3.7477 63.7185 2.38392 63.0681 1.40995 61.9864C0.435972 60.9047 -0.0684136 59.4804 0.00774961 58.0268C0.0839128 56.5733 0.734385 55.2095 1.81607 54.2355C3.53073 52.6916 4.90175 50.8045 5.84022 48.6967C6.77869 46.5889 7.26364 44.3073 7.26364 42C7.26364 39.6927 6.77869 37.4111 5.84022 35.3033C4.90175 33.1955 3.53073 31.3084 1.81607 29.7645C0.734385 28.7905 0.0839128 27.4267 0.00774961 25.9732C-0.0684136 24.5196 0.435972 23.0953 1.40995 22.0136C2.38392 20.9319 3.7477 20.2815 5.20127 20.2053C6.65484 20.1291 8.07913 20.6335 9.16082 21.6075Z"
        fill="#2F6BFF"
      />
      <path
        d="M24.0565 10.9871C31.9072 19.4059 36.2729 30.4888 36.2729 42C36.2729 53.5112 31.9072 64.5941 24.0565 73.0129C23.565 73.54 22.9744 73.9651 22.3186 74.264C21.6628 74.5629 20.9545 74.7297 20.2342 74.7548C19.514 74.78 18.7958 74.663 18.1207 74.4106C17.4456 74.1582 16.8269 73.7753 16.2998 73.2838C15.7727 72.7923 15.3475 72.2017 15.0487 71.5459C14.7498 70.8901 14.583 70.1818 14.5578 69.4615C14.507 68.0068 15.0362 66.5916 16.0289 65.527C21.9846 59.1404 25.2965 50.7327 25.2965 42C25.2965 33.2673 21.9846 24.8596 16.0289 18.473C15.0362 17.4084 14.507 15.9932 14.5578 14.5385C14.583 13.8182 14.7498 13.1099 15.0487 12.4541C15.3475 11.7983 15.7727 11.2077 16.2998 10.7162C16.8269 10.2247 17.4456 9.84179 18.1207 9.58939C18.7958 9.33699 19.514 9.22003 20.2342 9.24518C21.6889 9.29598 23.0638 9.92257 24.0565 10.9871Z"
        fill="#2F6BFF"
      />
      <path
        d="M40.1526 2.03432C49.309 13.3416 54.3052 27.4502 54.3052 42C54.3052 56.5498 49.309 70.6584 40.1526 81.9657C39.2365 83.0969 37.9086 83.8178 36.461 83.9699C35.0134 84.122 33.5646 83.6928 32.4334 82.7768C31.3023 81.8607 30.5813 80.5328 30.4292 79.0852C30.2771 77.6376 30.7063 76.1888 31.6224 75.0576C39.196 65.7047 43.3285 54.0348 43.3285 42C43.3285 29.9652 39.196 18.2953 31.6224 8.94236C30.7063 7.81119 30.2771 6.36244 30.4292 4.91482C30.5813 3.46721 31.3023 2.13931 32.4334 1.22324C33.5646 0.307178 35.0134 -0.122009 36.461 0.0300967C37.9086 0.182203 39.2365 0.903142 40.1526 2.03432Z"
        fill="#2F6BFF"
      />
    </svg>
  )
}

function StepArt({ kind }) {
  if (kind === 'tap') {
    return (
      <div className="how-art how-art-tap" aria-hidden="true">
        <span className="how-art-qr">
          <FontAwesomeIcon icon={faQrcode} />
        </span>
        <NfcWaves />
      </div>
    )
  }

  if (kind === 'review') {
    return (
      <div className="how-art how-art-stars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <FontAwesomeIcon key={index} icon={faStar} />
        ))}
      </div>
    )
  }

  return (
    <div className="how-art how-art-rank" aria-hidden="true">
      <span className="how-art-marker">
        <FontAwesomeIcon icon={faLocationDot} />
      </span>
      <span className="how-art-up">
        <FontAwesomeIcon icon={faArrowUp} />
      </span>
    </div>
  )
}

function StepCard({ step, headingId, showNumber = true }) {
  return (
    <article className="how-card">
      <div className="how-card-art">
        <StepArt kind={step.art} />
      </div>
      <div className="how-card-copy">
        <div className="how-card-title">
          {showNumber ? <span className="how-num">{step.tab}</span> : null}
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
        {STEPS.flatMap((item, index) => {
          const nodes = [<StepCard key={item.number} step={item} />]
          if (index < STEPS.length - 1) {
            nodes.push(<span className="how-gap-dots" aria-hidden="true" key={`dots-${item.number}`} />)
          }
          return nodes
        })}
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
          <StepCard step={active} headingId="how-panel-title" showNumber={false} />
        </div>
      </div>
    </>
  )
}
