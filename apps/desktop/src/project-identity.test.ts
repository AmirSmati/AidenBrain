import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import { resolve } from 'path'

const read = (p: string): string => readFileSync(resolve(__dirname, '..', p), 'utf8')

describe('project identity', () => {
  it('declares the AidenBrain app user model id in the main process', () => {
    expect(read('src/main/index.ts')).toContain("setAppUserModelId('com.aidenbrain.app')")
  })

  it('titles the window AidenBrain, not Electron', () => {
    expect(read('src/renderer/index.html')).toContain('<title>AidenBrain</title>')
  })

  it('carries no electron-vite template residue in renderer sources', () => {
    const residue = [
      "keep or delete the template's existing content",
      'com.electron',
      'example.com'
    ]
    const sources = ['src/main/index.ts', 'src/renderer/index.html', 'src/renderer/src/App.tsx']
    for (const source of sources) {
      const text = read(source)
      for (const marker of residue) {
        expect(`${source}: ${text.includes(marker)}`).toBe(`${source}: false`)
      }
    }
  })
})
