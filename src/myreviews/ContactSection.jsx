import { useId, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBagShopping,
  faBellConcierge,
  faBreadSlice,
  faLocationDot,
  faMartiniGlass,
  faMugHot,
  faPaperPlane,
  faPlus,
  faScissors,
  faStethoscope,
  faUtensils,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { WHATSAPP_FOOTER_URL } from './contact.js'
import {
  BUSINESS_TYPES,
  EMPTY_INQUIRY,
  submitContactInquiry,
  validateContactInquiry,
} from './contactInquiry.js'
import ExternalArrow from './ExternalArrow.jsx'

const BUSINESS_ICONS = {
  Restaurante: faUtensils,
  Taquería: faBellConcierge,
  Bar: faMartiniGlass,
  Cafetería: faMugHot,
  Panadería: faBreadSlice,
  Barbería: faScissors,
  Estética: faWandMagicSparkles,
  Consultorio: faStethoscope,
  Tienda: faBagShopping,
  Tour: faLocationDot,
  Otro: faPlus,
}

const FIELDS = [
  { name: 'name', label: 'Tu nombre', placeholder: 'Ej. Carlos Méndez', autoComplete: 'name', type: 'text' },
  { name: 'business', label: 'Nombre de tu negocio', placeholder: 'Ej. Café Central', autoComplete: 'organization', type: 'text' },
  { name: 'whatsapp', label: 'WhatsApp', placeholder: 'Ej. 777 123 4567', autoComplete: 'tel', type: 'tel' },
  { name: 'email', label: 'Correo electrónico', placeholder: 'tu@negocio.com', autoComplete: 'email', type: 'email' },
]

function Field({ field, value, error, onChange }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="contact-field">
      <label className="contact-label" htmlFor={id}>{field.label}</label>
      <input
        id={id}
        className={error ? 'contact-input is-invalid' : 'contact-input'}
        name={field.name}
        type={field.type}
        autoComplete={field.autoComplete}
        placeholder={field.placeholder}
        value={value}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(field.name, event.target.value)}
      />
      {error ? <p className="contact-error" id={errorId} role="alert">{error}</p> : null}
    </div>
  )
}

export default function ContactSection() {
  const messageId = useId()
  const typeErrorId = useId()
  const [values, setValues] = useState(EMPTY_INQUIRY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const onChange = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[name]
        return next
      })
    }
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const result = validateContactInquiry(values)
    if (!result.ok) {
      setErrors(result.fields)
      setStatus('idle')
      return
    }

    setErrors({})
    setStatus('sending')
    try {
      const submitted = await submitContactInquiry(result.values)
      if (!submitted?.ok) {
        if (submitted?.fields) setErrors(submitted.fields)
        setStatus('error')
        return
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-header">
          <h2>Empieza a recibir más reseñas en Google</h2>
          <p>Cuéntanos de tu negocio y te preparamos una tarjeta o stand personalizado con tu marca.</p>
        </div>

        <div className="contact-card">
          {status === 'success' ? (
            <div className="contact-success" role="status">
              <p className="contact-success-title">Listo, recibimos tu solicitud.</p>
              <p className="contact-success-copy">Te respondemos en menos de 24 horas para preparar tu tarjeta o stand personalizado.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="contact-grid">
                {FIELDS.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    value={values[field.name]}
                    error={errors[field.name]}
                    onChange={onChange}
                  />
                ))}
              </div>

              <fieldset className={errors.businessType ? 'contact-types is-invalid' : 'contact-types'}>
                <legend className="contact-label">¿Qué tipo de negocio tienes?</legend>
                <div
                  className="contact-pills"
                  role="radiogroup"
                  aria-invalid={errors.businessType ? 'true' : undefined}
                  aria-describedby={errors.businessType ? typeErrorId : undefined}
                >
                  {BUSINESS_TYPES.map((type) => {
                    const selected = values.businessType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        className={selected ? 'contact-pill is-selected' : 'contact-pill'}
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange('businessType', type)}
                      >
                        <FontAwesomeIcon icon={BUSINESS_ICONS[type]} aria-hidden="true" />
                        <span>{type}</span>
                      </button>
                    )
                  })}
                </div>
                {errors.businessType ? (
                  <p className="contact-error" id={typeErrorId} role="alert">{errors.businessType}</p>
                ) : null}
              </fieldset>

              <div className="contact-field contact-field-message">
                <label className="contact-label" htmlFor={messageId}>Mensaje (opcional)</label>
                <textarea
                  id={messageId}
                  className={errors.message ? 'contact-input contact-textarea is-invalid' : 'contact-input contact-textarea'}
                  name="message"
                  placeholder="Cuéntanos un poco sobre tu negocio o cuántas sucursales tienes..."
                  value={values.message}
                  maxLength={2000}
                  aria-invalid={errors.message ? 'true' : undefined}
                  onChange={(event) => onChange('message', event.target.value)}
                />
                {errors.message ? <p className="contact-error" role="alert">{errors.message}</p> : null}
              </div>

              <button className="contact-submit" type="submit" disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Enviando…' : 'Enviar solicitud'}</span>
                <FontAwesomeIcon className="contact-submit-icon" icon={faPaperPlane} aria-hidden="true" />
              </button>

              {status === 'error' ? (
                <p className="contact-error contact-form-error" role="alert">No pudimos enviar tu solicitud. Inténtalo de nuevo en un momento.</p>
              ) : (
                <p className="contact-micro">Sin compromiso, te respondemos en menos de 24 horas</p>
              )}
            </form>
          )}
        </div>

        <p className="contact-wa">
          <span>¿Prefieres mandarnos mensaje?</span>
          <a href={WHATSAPP_FOOTER_URL} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            <span>WhatsApp</span>
            <ExternalArrow />
          </a>
        </p>
      </div>
    </section>
  )
}
