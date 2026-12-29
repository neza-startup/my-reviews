import nodemailer from 'nodemailer'
import { validateContactInquiry } from '../src/myreviews/contactInquiry.js'

const TO_EMAIL = 'contact@nezastartup.com'

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function smtpConfig(env) {
  const user = String(env.SMTP_USER || '').trim()
  const pass = String(env.SMTP_PASS || '').trim()
  const from = String(env.SMTP_FROM || '').trim()
  if (!user || !pass || !from) return null

  const port = Number(env.SMTP_PORT || 587)
  return {
    host: String(env.SMTP_HOST || 'smtp.mail.me.com').trim(),
    port: Number.isFinite(port) ? port : 587,
    secure: false,
    auth: { user, pass },
    from,
    to: String(env.NOTIFY_EMAIL || TO_EMAIL).trim() || TO_EMAIL,
  }
}

function inquiryEmail(values) {
  const message = values.message || '—'
  const text = [
    'Nueva solicitud myReviews',
    '',
    `Nombre: ${values.name}`,
    `Negocio: ${values.business}`,
    `WhatsApp: ${values.whatsapp}`,
    `Correo electrónico: ${values.email}`,
    `Tipo de negocio: ${values.businessType}`,
    `Mensaje: ${message}`,
  ].join('\n')

  const html = `
    <p>Nueva solicitud myReviews</p>
    <p>Nombre: <b>${escapeHtml(values.name)}</b></p>
    <p>Negocio: <b>${escapeHtml(values.business)}</b></p>
    <p>WhatsApp: <b>${escapeHtml(values.whatsapp)}</b></p>
    <p>Correo electrónico: <b>${escapeHtml(values.email)}</b></p>
    <p>Tipo de negocio: <b>${escapeHtml(values.businessType)}</b></p>
    <p>Mensaje:</p>
    <p>${escapeHtml(message).replaceAll('\n', '<br/>')}</p>
  `

  return {
    subject: `Nueva solicitud myReviews: ${values.business}`.replace(/[\r\n]+/g, ' '),
    text,
    html,
  }
}

export async function handleContactInquiry({ method, body, env = process.env, sendMail }) {
  if (method !== 'POST') {
    return { status: 405, body: { ok: false, error: 'Método no permitido.' } }
  }

  let data = body
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data || '')
    } catch {
      return { status: 400, body: { ok: false, error: 'No se pudo leer la solicitud.' } }
    }
  }

  const validated = validateContactInquiry(data)
  if (!validated.ok) {
    return { status: 400, body: { ok: false, error: 'Revisa el formulario e inténtalo de nuevo.', fields: validated.fields } }
  }

  const smtp = smtpConfig(env)
  if (!smtp) {
    console.error('contact inquiry: SMTP_USER, SMTP_PASS, or SMTP_FROM is not set')
    return { status: 503, body: { ok: false, error: 'No se pudo enviar la solicitud.' } }
  }

  const message = inquiryEmail(validated.values)
  try {
    const deliver = sendMail || ((mail) => {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: smtp.auth,
      })
      return transporter.sendMail(mail)
    })

    await deliver({
      from: smtp.from,
      to: smtp.to,
      replyTo: validated.values.email,
      subject: message.subject,
      text: message.text,
      html: message.html,
    })
    return { status: 200, body: { ok: true } }
  } catch (error) {
    console.error(`contact inquiry: email failed (${error?.name || 'Error'})`)
    return { status: 502, body: { ok: false, error: 'No se pudo enviar la solicitud.' } }
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    const result = await handleContactInquiry({
      method: req.method,
      body: req.body,
      env: process.env,
    })
    if (result.status === 405) res.setHeader('Allow', 'POST')
    res.status(result.status).json(result.body)
  } catch (error) {
    console.error(`contact inquiry: handler failed (${error?.name || 'Error'})`)
    res.status(500).json({ ok: false, error: 'No se pudo enviar la solicitud.' })
  }
}
