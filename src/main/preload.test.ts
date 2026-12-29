import { EventEmitter } from 'node:events'
import { describe, expect, it, vi } from 'vitest'

const exposed: Record<string, any> = {}
const ipcRenderer = new EventEmitter()

vi.mock('electron', () => ({
    contextBridge: {
        exposeInMainWorld: (key: string, api: unknown) => {
            exposed[key] = api
        },
    },
    ipcRenderer,
}))

await import('./preload')

describe('preload ipcRenderer.on', () => {
    it('retourne une fonction qui retire réellement l’écouteur', () => {
        const listener = vi.fn()
        const unsubscribe = exposed.ipcRenderer.on('chan', listener)

        ipcRenderer.emit('chan', {}, 'msg')
        unsubscribe()
        ipcRenderer.emit('chan', {}, 'msg')

        expect(listener).toHaveBeenCalledTimes(1)
        expect(ipcRenderer.listenerCount('chan')).toBe(0)
    })
})
