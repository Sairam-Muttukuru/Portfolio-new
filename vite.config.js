import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function localApiPlugin() {
  return {
    name: 'local-vercel-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        try {
          const env = loadEnv('development', process.cwd(), '')
          for (const [key, val] of Object.entries(env)) {
            if (!process.env[key]) {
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
