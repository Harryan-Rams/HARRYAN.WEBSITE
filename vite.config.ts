import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'node:path'

/** Public routes included in the sitemap (owner-only routes are excluded). */
const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/story',
  '/projects',
  '/media',
  '/gallery',
  '/achievements',
  '/blog',
  '/contact',
  '/our-story',
]

/**
 * Emits `robots.txt` and `sitemap.xml` at build time and replaces the
 * `__SITE_URL__` token in index.html, all derived from a single site URL so
 * SEO metadata stays consistent with the deployed domain.
 */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'harryan-seo-files',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, siteUrl)
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = PUBLIC_ROUTES.map(
        (route) =>
          `  <url>\n    <loc>${siteUrl}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>`,
      ).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /private\nDisallow: /login\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL?.trim() || 'https://harryan-website.vercel.app').replace(
    /\/+$/,
    '',
  )

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        includeAssets: ['favicon.svg', 'favicon.png', 'apple-touch-icon.png'],
        manifest: {
          name: 'Harryan Rams — My Personal World',
          short_name: 'Harryan Rams',
          description:
            'The official website of Harryan Rams: biography, life story, projects, media, gallery, achievements and blog.',
          theme_color: '#090909',
          background_color: '#090909',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          categories: ['personal', 'portfolio'],
          icons: [
            { src: '/pwa-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' },
            { src: '/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,ico,woff,woff2}'],
          navigateFallback: '/index.html',
          cleanupOutdatedCaches: true,
          clientsClaim: true,
        },
        devOptions: { enabled: false },
      }),
      seoFiles(siteUrl),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173,
      host: true,
    },
  }
})
