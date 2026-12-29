import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { handleContactInquiry } from './contact-inquiry.js'
import { validateContactInquiry } from '../src/myreviews/contactInquiry.js'

const VALID = {
  name: 'Carlos Méndez',
  business: 'Café Central',
  whatsapp: '777 123 4567',
  email: 'carlos@negocio.com',
  businessType: 'Cafetería',
  message: 'Tenemos dos sucursales.',
}

const SMTP_ENV = {
  SMTP_USER: 'user@example.com',
  SMTP_PASS: 'secret',
  SMTP_FROM: 'Neza <noreply@example.com>',
}

describe('validateContactInquiry', () => {
  it('accepts a complete inquiry and trims fields', () => {
    const result = validateContactInquiry({
      ...VALID,
      name: '  Carlos Méndez  ',
      email: 'Carlos@Negocio.com',
    })
    assert.equal(result.ok, true)
    assert.equal(result.values.name, 'Carlos Méndez')
    assert.equal(result.values.email, 'carlos@negocio.com')
  })

  it('requires every field except the message', () => {
    const result = validateContactInquiry({ message: 'Hola' })
    assert.equal(result.ok, false)
    assert.equal(result.fields.name, 'Escribe tu nombre.')
    assert.equal(result.fields.business, 'Escribe el nombre de tu negocio.')
    assert.equal(result.fields.whatsapp, 'Escribe tu teléfono.')
    assert.equal(result.fields.email, 'Escribe tu correo electrónico.')
    assert.equal(result.fields.businessType, 'Elige el tipo de negocio.')
    assert.equal(result.fields.message, undefined)
  })

  it('rejects a bad email, a short phone number, and a long message', () => {
    const result = validateContactInquiry({
      ...VALID,
      email: 'no-es-correo',
      whatsapp: '123',
      message: 'x'.repeat(2001),
    })
    assert.equal(result.ok, false)
    assert.equal(result.fields.email, 'Escribe un correo electrónico válido.')
    assert.equal(result.fields.whatsapp, 'Escribe un número de teléfono válido.')
    assert.equal(result.fields.message, 'El mensaje es demasiado largo.')
  })
})

describe('handleContactInquiry', () => {
  it('rejects non-POST methods', async () => {
    const result = await handleContactInquiry({ method: 'GET', body: VALID, env: SMTP_ENV })
    assert.equal(result.status, 405)
  })

  it('returns 400 when the payload is invalid', async () => {
    const result = await handleContactInquiry({
      method: 'POST',
      body: { ...VALID, email: 'malo' },
      env: SMTP_ENV,
      sendMail: async () => {},
    })
    assert.equal(result.status, 400)
    assert.equal(result.body.fields.email, 'Escribe un correo electrónico válido.')
  })

  it('returns 503 when SMTP credentials are missing', async () => {
    const result = await handleContactInquiry({
      method: 'POST',
      body: VALID,
      env: {},
      sendMail: async () => {},
    })
    assert.equal(result.status, 503)
  })

  it('sends a Spanish email with Reply-To and escaped HTML', async () => {
    const sent = []
    const result = await handleContactInquiry({
      method: 'POST',
      body: {
        ...VALID,
        business: 'Café <Central>',
        message: 'Hola <script>alert(1)</script>',
      },
      env: SMTP_ENV,
      sendMail: async (mail) => {
        sent.push(mail)
      },
    })

    assert.equal(result.status, 200)
    assert.equal(sent.length, 1)
    assert.equal(sent[0].to, 'contact@nezastartup.com')
    assert.equal(sent[0].replyTo, 'carlos@negocio.com')
    assert.equal(sent[0].subject, 'Nueva solicitud myReviews: Café <Central>')
    assert.match(sent[0].text, /Tipo de negocio: Cafetería/)
    assert.match(sent[0].text, /Teléfono: 777 123 4567/)
    assert.match(sent[0].html, /Teléfono: <b>777 123 4567<\/b>/)
    assert.doesNotMatch(sent[0].text, /WhatsApp:/)
    assert.doesNotMatch(sent[0].html, /WhatsApp:/)
    assert.match(sent[0].html, /Café &lt;Central&gt;/)
    assert.match(sent[0].html, /Hola &lt;script&gt;alert\(1\)&lt;\/script&gt;/)
    assert.doesNotMatch(sent[0].html, /<script>/)
  })

  it('returns 502 when sendMail fails', async () => {
    const result = await handleContactInquiry({
      method: 'POST',
      body: VALID,
      env: SMTP_ENV,
      sendMail: async () => {
        throw new Error('smtp down')
      },
    })
    assert.equal(result.status, 502)
  })
})
