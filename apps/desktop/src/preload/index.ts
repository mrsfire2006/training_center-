import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { setupRenderer } from '@better-auth/electron/preload'
setupRenderer()

contextBridge.exposeInMainWorld('auth', {
  getSession: () => ipcRenderer.invoke('auth:get-session'),

  signIn: (credentials: { email: string; password: string; rememberMe: boolean }) =>
    ipcRenderer.invoke('auth:sign-in', credentials),
  signUp: (input: { name: string; email: string; password: string }) =>
    ipcRenderer.invoke('auth:sign-up', input),
  signOut: () => ipcRenderer.invoke('auth:sign-out')
})

// Custom APIs for renderer
const api = {
  getApiUrl: () => ipcRenderer.invoke('server:get-url'),
  apiFetch: (
    path: string,
    options?: {
      method?: string
      headers?: Record<string, string>
      body?: unknown
    }
  ) => ipcRenderer.invoke('api:fetch', path, options),
  exportStudents: (csv: string) => ipcRenderer.invoke('students:export', csv)
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
