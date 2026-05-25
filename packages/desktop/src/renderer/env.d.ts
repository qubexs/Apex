import type { ElectronAPI } from "../preload/types"

declare global {
  interface Window {
    api: ElectronAPI
    __Apex__?: {
      deepLinks?: string[]
    }
  }
}
