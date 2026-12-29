import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'

export default function ContactOptions() {
  return (
    <p className="contact-options">
      <span>¿Prefieres otra forma de contactarnos?</span>
      <a className="contact-options-link" href="#contacto">
        <span>Ver todas las opciones</span>
        <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" />
      </a>
    </p>
  )
}
