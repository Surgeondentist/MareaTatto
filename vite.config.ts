import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const rootDir = dirname(fileURLToPath(import.meta.url))

/** En local sirve el fallback; evita proxy a www.mareatattoo.shop (ENOTFOUND). */
function reviewsDevApi(): Plugin {
  return {
    name: 'reviews-dev-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url !== '/api/reviews') {
          next()
          return
        }

        try {
          const file = resolve(rootDir, 'public/reviews-fallback.json')
          const body = readFileSync(file, 'utf8')
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(body)
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(
            JSON.stringify({
              error: 'reviews fallback missing',
              detail: String(err),
            }),
          )
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), reviewsDevApi()],
})
