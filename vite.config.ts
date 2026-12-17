import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import ordersHandler from './netlify/functions/orders'

function localOrdersApi(): Plugin {
  return {
    name: 'local-orders-api',
    configureServer(server) {
      server.middlewares.use('/api/orders', (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        void (async () => {
          try {
            const chunks: Buffer[] = []
            for await (const chunk of req) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
            }
            const response = await ordersHandler(
              new Request('http://localhost/api/orders', {
                method: req.method,
                headers: { 'Content-Type': req.headers['content-type'] ?? 'application/json' },
                body: Buffer.concat(chunks).toString('utf8'),
              }),
            )
            res.statusCode = response.status
            response.headers.forEach((value, key) => res.setHeader(key, value))
            res.end(await response.text())
          } catch (error) {
            server.config.logger.error('Local order request failed', {
              error: error instanceof Error ? error : new Error(String(error)),
            })
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: 'Could not place your order. Please try again.' }))
          }
        })()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localOrdersApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2023',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('react/')) {
              return 'vendor-react'
            }
            if (id.includes('@supabase') || id.includes('@tanstack')) {
              return 'vendor-data'
            }
            if (id.includes('framer-motion')) {
              return 'vendor-motion'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
            return 'vendor'
          }
          return undefined
        },
      },
    },
  },
})
