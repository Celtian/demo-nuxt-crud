// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  modules: ['@nuxt/eslint'],
  runtimeConfig: {
    public: {
      postsApiBaseUrl: 'https://jsonplaceholder.typicode.com'
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
})
