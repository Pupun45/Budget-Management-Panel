import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { spawn } from 'child_process'

let serverProcess = null

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'start-backend-server',
      configureServer() {
        if (!serverProcess) {
          try {
            serverProcess = spawn('node', ['server.js'], {
              stdio: 'inherit',
              shell: true,
            })
            const killServer = () => {
              if (serverProcess) {
                try {
                  serverProcess.kill()
                } catch {}
                serverProcess = null
              }
            }
            process.on('exit', killServer)
            process.on('SIGINT', killServer)
            process.on('SIGTERM', killServer)
          } catch (e) {
            console.warn('[vite] Could not auto-spawn server.js:', e.message)
          }
        }
      },
    },
  ],
  server: {
    port: 5174,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
})

