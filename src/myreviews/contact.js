// Quote buttons have no destination in the Figma file.
// DrinkIn sends its contact CTA to https://www.nezastartup.com/#contact.
// mySellos sends its Spanish contact CTA to Neza's WhatsApp (the same
// number the main site uses). myReviews quotes are in Spanish, so they
// use that WhatsApp thread with a myReviews message.
const WHATSAPP_NUMBER = '527774447232'

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_URL = whatsappUrl('Hola, quiero una tarjeta o stand myReviews para mi negocio.')

export const PLACA_WHATSAPP_URL = whatsappUrl('Hola, quiero una placa adherible myReviews para mi negocio.')

export const TARJETA_WHATSAPP_URL = whatsappUrl('Hola, quiero una tarjeta NFC + QR myReviews para mi negocio.')

export const STAND_WHATSAPP_URL = whatsappUrl('Hola, quiero un stand de mostrador myReviews para mi negocio.')

export const KIT_WHATSAPP_URL = whatsappUrl('Hola, quiero el kit tarjeta + stand myReviews para mi negocio.')

export const PANEL_WHATSAPP_URL = whatsappUrl('Hola, quiero el panel myReviews para mi negocio.')

export const CHOOSE_WHATSAPP_URL = whatsappUrl('Hola, no sé cuál formato myReviews me conviene. ¿Me ayudan a elegir?')

export const SITE_URL = 'https://myreviews.nezastartup.com'
export const SITE_HOST = 'myreviews.nezastartup.com'
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Cuernavaca%20y%20CDMX'
export const PHONE_TEL = 'tel:+527774447232'
export const PHONE_LABEL = '+52 777 444 7232'
export const EMAIL_MAILTO = 'mailto:contact@nezastartup.com'
export const EMAIL_LABEL = 'contact@nezastartup.com'
export const NEZA_URL = 'https://nezastartup.com'
export const NEZA_HOST = 'nezastartup.com'
export const DEMO_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const INSTAGRAM_URL = 'https://www.instagram.com/neza.startup'
export const FACEBOOK_URL = 'https://www.facebook.com/neza.startup'
export const WHATSAPP_FOOTER_URL = 'https://wa.me/527774447232'
export const LINK_IN_BIO_URL = 'https://www.nezastartup.com/link-in-bio'
export const CONTACT_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Cuernavaca%20y%20CDMX%2C%20M%C3%A9xico'
