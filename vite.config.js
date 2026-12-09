import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function localApiPlugin() {
  return {
    name: 'local-vercel-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        try {
          const env = loadEnv('development', __dirname, '')
          for (const [key, val] of Object.entries(env)) {
            if (val !== undefined && val !== '') {
              process.env[key] = val
            }
          }
          const { default: contactHandler } = await server.ssrLoadModule('/api/contact.js')
          await contactHandler(req, res)
        } catch (err) {
          next(err)
        }
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiPlugin()]
})
