import { mount } from 'svelte'
import '@fontsource/cairo/400.css'
import '@fontsource/cairo/500.css'
import '@fontsource/cairo/600.css'
import '@fontsource/cairo/700.css'
import './assets/main.css'

import App from './App.svelte'
import { initializeApi } from './lib/api'

await initializeApi()

const app = mount(App, {
  target: document.getElementById('app')!
})

export default app
