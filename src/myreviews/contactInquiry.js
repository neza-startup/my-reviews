const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const BUSINESS_TYPES = [
  'Restaurante',
  'Taquería',
  'Bar',
  'Cafetería',
  'Panadería',
  'Barbería',
  'Estética',
  'Consultorio',
  'Tienda',
  'Tour',
  'Otro',
]

export const EMPTY_INQUIRY = {
  name: '',
  business: '',
  whatsapp: '',
  email: '',
  businessType: '',
  message: '',
}

function asText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim()
}

export function validateContactInquiry(input) {
  const values = {
    name: asText(input?.name),
    business: asText(input?.business),
    whatsapp: asText(input?.whatsapp),
    email: asText(input?.email).toLowerCase(),
    businessType: asText(input?.businessType),
    message: String(input?.message ?? '').trim(),
  }
  const fields = {}

  if (!values.name) fields.name = 'Escribe tu nombre.'
  if (!values.business) fields.business = 'Escribe el nombre de tu negocio.'
  if (!values.whatsapp) fields.whatsapp = 'Escribe tu WhatsApp.'
  else if (values.whatsapp.replace(/\D/g, '').length < 7) {
    fields.whatsapp = 'Escribe un número de WhatsApp válido.'
  }
  if (!values.email) fields.email = 'Escribe tu correo electrónico.'
  else if (values.email.length > 120 || !EMAIL.test(values.email)) {
    fields.email = 'Escribe un correo electrónico válido.'
  }
  if (!values.businessType) fields.businessType = 'Elige el tipo de negocio.'
  else if (!BUSINESS_TYPES.includes(values.businessType)) {
    fields.businessType = 'Elige un tipo de negocio de la lista.'
  }
  if (values.message.length > 2000) fields.message = 'El mensaje es demasiado largo.'

  if (Object.keys(fields).length > 0) return { ok: false, fields, values }
  return { ok: true, values }
}

export async function submitContactInquiry(values) {
  const response = await fetch('/api/contact-inquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok || !data?.ok) {
    return { ok: false, fields: data?.fields }
  }
  return { ok: true }
}
