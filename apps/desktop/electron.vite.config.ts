import { defineConfig } from 'electron-vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { router } from 'sv-router/vite-plugin'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

const libPath = fileURLToPath(new URL('./src/renderer/src/lib', import.meta.url))
export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        $lib: libPath
      }
    },
    plugins: [
      svelte(),
      tailwindcss(),
      router({
        base: '#',
        path: 'src/renderer/src/routes'
      })
    ]
  }
})
