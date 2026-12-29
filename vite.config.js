import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { handleContactInquiry } from './api/contact-inquiry.js'

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function contactInquiryApi() {
  const attach = (server) => {
    server.middlewares.use('/api/contact-inquiry', async (req, res) => {
      const raw = req.method === 'POST' ? await readBody(req) : ''
      const result = await handleContactInquiry({
        method: req.method,
        body: raw,
        env: process.env,
      })
      res.statusCode = result.status
      res.setHeader('Content-Type', 'application/json')
      res.setHeader('Cache-Control', 'no-store')
      res.end(JSON.stringify(result.body))
    })
  }

  return {
    name: 'contact-inquiry-api',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    contactInquiryApi(),
  ],
})
