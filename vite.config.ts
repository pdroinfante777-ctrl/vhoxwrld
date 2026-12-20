import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode, isSsrBuild }) => {
  // loadEnv reads .env, .env.local and .env.[mode] as well as the process
  // environment, so the token works locally and on Hostinger alike.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const verification = env.VITE_GOOGLE_SITE_VERIFICATION?.trim()

  return {
    plugins: [
      react(),
      {
        name: 'vhox-google-site-verification',
        transformIndexHtml() {
          return verification
            ? [{ tag: 'meta', attrs: { name: 'google-site-verification', content: verification }, injectTo: 'head' as const }]
            : []
        },
      },
    ],
    build: {
      target: 'es2020',
      // The server build only feeds the prerender step; it needs no public files.
      copyPublicDir: !isSsrBuild,
      cssCodeSplit: true,
      sourcemap: false,
    },
    preview: { host: true },
  }
})
