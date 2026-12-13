import { ipcMain, dialog, BrowserWindow } from 'electron'
import { writeFile } from 'node:fs/promises'

export function registerExportIpc() {
  ipcMain.handle('students:export', async (event, csv: string) => {
    const parentWindow = BrowserWindow.fromWebContents(event.sender)

    const options = {
      title: 'تصدير المتدربين',
      defaultPath: 'students.csv',
      filters: [{ name: 'CSV Files', extensions: ['csv'] }]
    }

    const { canceled, filePath } = parentWindow
      ? await dialog.showSaveDialog(parentWindow, options)
      : await dialog.showSaveDialog(options)

    if (canceled || !filePath) {
      return {
        success: false,
        canceled: true
      }
    }

    await writeFile(filePath, `\uFEFF${csv}`, 'utf-8')

    return {
      success: true,
      canceled: false
    }
  })
}
