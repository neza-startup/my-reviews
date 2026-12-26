const STAR_LEFTS = [1.42, 22.15, 42.89, 63.62, 84.35]

const MARK = {
  190: { badge: 68, offset: 114, g: 42, border: 2, shadow: '0 3px 8px #0000002e' },
  150: { badge: 53.684, offset: 90, g: 33.158, border: 1.579, shadow: '0 2.368px 6.316px #0000002e' },
}

export function Scaled({ scale, className = '', children }) {
  return (
    <div className={`piece ${className}`} data-scale={scale}>
      <div className="piece-inner">{children}</div>
    </div>
  )
}

export function Stars({ theme = 'classic', width, height }) {
  return (
    <div className="stars" style={{ width, height }}>
      {STAR_LEFTS.map((left) => (
        <img key={left} alt="" src={`/myreviews/pieces/${theme}/star.svg`} style={{ left: `${left}%` }} />
      ))}
    </div>
  )
}

export function ReviewMark({ theme = 'classic', size = 190 }) {
  const mark = MARK[size]
  return (
    <div className="review-mark" style={{ width: size, height: size }}>
      <img className="review-circle" alt="" src={`/myreviews/pieces/${theme}/circle.svg`} />
      <img className="review-pin" alt="" src={`/myreviews/pieces/${theme}/pin.svg`} />
      <span
        className="g-badge"
        style={{
          width: mark.badge,
          height: mark.badge,
          left: mark.offset,
          top: mark.offset,
          borderWidth: mark.border,
          boxShadow: mark.shadow,
        }}
      >
        <img alt="" src="/myreviews/google-g.svg" style={{ width: mark.g, height: mark.g }} />
      </span>
    </div>
  )
}

export function Card({ theme = 'classic', business = 'Tu Negocio' }) {
  return (
    <div className="card" data-theme={theme}>
      <div className="card-mark">
        <img className="nfc" alt="" src={`/myreviews/pieces/${theme}/nfc.svg`} />
        <ReviewMark theme={theme} size={190} />
        <Stars theme={theme} width={199.143} height={34} />
      </div>
      <div className="card-copy">
        <p className="card-headline">
          <span>Review us</span>
          <span>on Google</span>
        </p>
        <span className="card-divider" />
        <p className="card-spanish">¡Déjanos tu reseña en Google!</p>
      </div>
      <p className="card-chip">{business}</p>
    </div>
  )
}

export function Stand({ business = 'Tu Negocio' }) {
  return (
    <div className="stand">
      <div className="acrylic">
        <div className="stand-mark">
          <img className="nfc" alt="" src="/myreviews/pieces/classic/nfc.svg" />
          <ReviewMark theme="classic" size={150} />
          <Stars theme="classic" width={187.429} height={32} />
        </div>
        <div className="stand-copy">
          <p className="stand-headline">
            <span>Review us</span>
            <span>on Google</span>
          </p>
          <p className="stand-spanish">¡Déjanos tu reseña en Google!</p>
        </div>
        <div className="qr-block">
          <div className="qr-frame">
            <img src="/myreviews/qr.svg" alt="" width="260" height="260" />
          </div>
          <p>Acerca tu celular o escanea el QR</p>
        </div>
        <div className="stand-credits">
          <p className="stand-chip">{business}</p>
          <p className="stand-by">by Neza Startup</p>
        </div>
      </div>
      <div className="stand-base" />
      <div className="stand-foot" />
    </div>
  )
}

const IPHONE_STARS = [1.42, 22.15, 42.89, 63.62, 84.35]

export function Phone() {
  return (
    <div className="iphone">
      <span className="iphone-key iphone-key-action" />
      <span className="iphone-key iphone-key-vol-up" />
      <span className="iphone-key iphone-key-vol-down" />
      <span className="iphone-key iphone-key-power" />
      <span className="iphone-key iphone-key-camera" />
      <div className="iphone-rim">
        <div className="iphone-bezel">
          <div className="iphone-screen">
            <div className="iphone-status">
              <p className="iphone-time">9:41</p>
              <span className="iphone-island">
                <img className="iphone-lens" src="/myreviews/iphone/camera.svg" alt="" width="11" height="11" />
              </span>
              <span className="iphone-sys">
                <img src="/myreviews/iphone/signal.svg" alt="" width="16.746" height="10.266" />
                <img src="/myreviews/iphone/wifi.svg" alt="" width="15.654" height="11.5035" />
                <img src="/myreviews/iphone/battery.svg" alt="" width="25.4835" height="12.0135" />
              </span>
            </div>
            <div className="iphone-nav">
              <p>Google Maps</p>
            </div>
            <img className="iphone-mark" src="/myreviews/logo-mark.svg" alt="" width="114.542" height="114.542" />
            <p className="iphone-biz">Tu Negocio</p>
            <div className="iphone-stars">
              {IPHONE_STARS.map((left) => (
                <img
                  key={left}
                  alt=""
                  src="/myreviews/pieces/classic/star.svg"
                  width="34.0276"
                  height="32.3603"
                  style={{ left: `${left}%` }}
                />
              ))}
            </div>
            <p className="iphone-q">¿Qué tal tu experiencia?</p>
            <div className="iphone-comment">
              <p>¡Excelente atención! Muy recomendados.</p>
              <span>38/500</span>
            </div>
            <div className="iphone-cta">Publicar reseña</div>
            <span className="iphone-home" />
          </div>
        </div>
      </div>
    </div>
  )
}
