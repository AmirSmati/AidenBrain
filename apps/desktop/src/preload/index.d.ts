import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      health: () => Promise<{ status: string; version: string }> // a func that takes nothing but promises strings in a dict back
    }
  }
}
