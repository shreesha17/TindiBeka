import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const geminiKey =
    env.GEMINI_API_KEY || env.GOOGLE_API_KEY || env.VITE_GEMINI_API_KEY || ''

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: geminiKey
        ? {
            '/api/gemini': {
              target: 'https://generativelanguage.googleapis.com',
              changeOrigin: true,
              rewrite: (path) => path.replace(/^\/api\/gemini/, ''),
              configure: (proxy) => {
                proxy.on('proxyReq', (proxyReq) => {
                  if (!proxyReq.getHeader('x-goog-api-key')) {
                    proxyReq.setHeader('x-goog-api-key', geminiKey)
                  }
                })
              },
            },
          }
        : {},
    },
  }
})
