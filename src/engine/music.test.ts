import { expect, it, vi } from 'vitest'
import { loadMusic, stopMusic, syncMusic } from './music'

it('retries failed downloads, adjusts gain without restarting and resumes at the engine offset', async () => {
  const start = vi.fn()
  const stop = vi.fn()
  const setTargetAtTime = vi.fn()
  const audio = {
    state: 'running',
    currentTime: 10,
    decodeAudioData: async () => ({ duration: 60 }),
    createBufferSource: () => ({
      start,
      stop,
      connect: () => ({ connect: vi.fn() }),
      disconnect: vi.fn(),
    }),
    createGain: () => ({ gain: { setTargetAtTime }, disconnect: vi.fn() }),
  } as unknown as AudioContext
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValue(new Response('audio')),
  )
  try {
    await expect(loadMusic(audio)).rejects.toThrow()
    await loadMusic(audio)
    syncMusic(audio, 3, 0.35)
    syncMusic(audio, 3, 0.6)
    expect(start).toHaveBeenCalledTimes(1)
    expect(setTargetAtTime).toHaveBeenLastCalledWith(0.6, 10, 0.04)
    syncMusic(audio, 3, 0)
    expect(stop).toHaveBeenCalledTimes(1)
    syncMusic(audio, 15, 0.35)
    expect(start).toHaveBeenLastCalledWith(0, 15)
    syncMusic(audio, 60, 0.35)
    expect(stop).toHaveBeenCalledTimes(2)
  } finally {
    stopMusic()
    vi.unstubAllGlobals()
  }
})
