import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChartSimple,
  faDisplay,
  faLink,
  faLocationDot,
  faMapLocationDot,
  faPalette,
  faQrcode,
  faStar,
  faWifi,
} from '@fortawesome/free-solid-svg-icons'

const ITEMS = [
  { name: 'Reseñas en Google', icon: faStar },
  { name: 'NFC', icon: faWifi, iconClass: 'marquee-icon-nfc' },
  { name: 'Código QR', icon: faQrcode },
  { name: 'Tarjetas personalizadas', icon: faPalette },
  { name: 'Stands de mesa', icon: faDisplay },
  { name: 'Estadísticas', icon: faChartSimple },
  { name: 'Cambia el enlace cuando quieras', icon: faLink },
  { name: 'Google Maps', icon: faMapLocationDot },
  { name: 'Cuernavaca y CDMX', icon: faLocationDot },
]

const COPIES = 4

function MarqueeItems() {
  return ITEMS.map((item) => (
    <div className="marquee-item" key={item.name}>
      <span className={`marquee-icon ${item.iconClass || ''}`.trim()} aria-hidden="true">
        <FontAwesomeIcon icon={item.icon} />
      </span>
      <p>{item.name}</p>
    </div>
  ))
}

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 0 ? undefined : true}
          >
            <MarqueeItems />
          </div>
        ))}
      </div>
      <div className="marquee-fade marquee-fade-left" aria-hidden="true" />
      <div className="marquee-fade marquee-fade-right" aria-hidden="true" />
    </div>
  )
}
