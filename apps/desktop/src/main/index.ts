import { app, shell, BrowserWindow, Menu, protocol, net, ipcMain, screen } from 'electron'
import { join, resolve, sep } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { pathToFileURL } from 'url'
import { authClient } from './lib/auth-client'

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true
    }
  }
])
function createWindow(): void {
  // Create the browser window.
  const { width, height } = screen.getPrimaryDisplay().workAreaSize

  const mainWindow = new BrowserWindow({
    width,
    height,
    show: false,

    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })
  if (!app.isPackaged) {
    mainWindow.webContents.on('context-menu', (_event, params) => {
      const menu = Menu.buildFromTemplate([
        {
          label: 'Inspect Element',
          click: () => {
            mainWindow.webContents.inspectElement(params.x, params.y)
          }
        },
        {
          label: 'Toggle Developer Tools',
          click: () => {
            mainWindow.webContents.toggleDevTools()
          }
        }
      ])

      menu.popup()
    })
  }

  mainWindow.on('ready-to-show', () => {
    if (is.dev) {
      mainWindow.showInactive()
    } else {
      mainWindow.show()
    }
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    // mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
    mainWindow.loadURL('app://bundle/index.html')
  }
}
authClient.setupMain()

ipcMain.handle('auth:get-session', async () => {
  const result = await authClient.getSession({
    query: {}
  })

  if (result.error || !result.data) return null

  return {
    user: result.data.user
  }
})
ipcMain.handle('auth:sign-in', async (_event, credentials) => {
  const { email, password, rememberMe } = credentials

  return authClient.signIn.email({
    email,
    password,
    rememberMe
  })
})
ipcMain.handle(
  'auth:sign-up',
  async (
    _event,
    input: {
      name: string
      email: string
      password: string
    }
  ) => {
    const { error } = await authClient.signUp.email(input)

    if (error) {
      return { error: { message: error.message } }
    }

    return { error: null }
  }
)
ipcMain.handle('auth:sign-out', async () => {
  try {
    const { error } = await authClient.signOut()

    if (error) {
      throw new Error(error.message)
    }

    return { success: true }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Sign out failed'
    }
  }
})
// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  const rendererPath = resolve(__dirname, '../renderer')

  protocol.handle('app', (request) => {
    const pathname = decodeURIComponent(new URL(request.url).pathname)

    const filePath = resolve(rendererPath, pathname === '/' ? 'index.html' : `.${pathname}`)

    if (filePath !== rendererPath && !filePath.startsWith(rendererPath + sep)) {
      return new Response('Not found', { status: 404 })
    }

    return net.fetch(pathToFileURL(filePath).toString())
  })

  // IPC test
  // ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
