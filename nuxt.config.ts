// https://nuxt.com/docs/api/configuration/nuxt-config
const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  tailwindcss: {
    cssPath: '~/assets/css/main.css'
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Happy Birthday, Daddy — A Family Love Letter',
      meta: [
        { name: 'description', content: 'A little corner of the internet built with love to celebrate Daddy — seven love letters, a crown game, and a soundtrack.' },
        { name: 'theme-color', content: '#F8F6F1' },
        { property: 'og:title', content: 'Happy Birthday, Daddy — A Family Love Letter' },
        { property: 'og:description', content: 'Seven love letters, one birthday game, and a soundtrack for the king. Happy birthday, Daddy.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'images/family-six.webp' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'favicon.svg' },
        { rel: 'preload', as: 'image', href: 'images/family-six.webp', type: 'image/webp' },
        { rel: 'preconnect', href: 'https://www.youtube.com' },
        { rel: 'preconnect', href: 'https://www.youtube-nocookie.com' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=DM+Sans:opsz,wght@9..40,300..700&family=Instrument+Serif:ital@0;1&display=swap' }
      ]
    }
  }
})
