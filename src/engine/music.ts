import { eyeRest } from '../exercises/eyeRest'

let selected: string | undefined
let buffer: AudioBuffer | undefined
let loading: Promise<void> | undefined
let playback:
  | {
      source: AudioBufferSourceNode
      gain: GainNode
      origin: number
      volume: number
    }
  | undefined

export function loadMusic(audio: AudioContext, track = eyeRest.track) {
  if (track !== selected) {
    stopMusic()
    selected = track
    buffer = undefined
    loading = undefined
  }
  if (!loading) {
    loading = fetch(track)
      .then((response) => {
        if (!response.ok) throw new Error('Track unavailable')
        return response.arrayBuffer()
      })
      .then((data) => audio.decodeAudioData(data))
      .then((decoded) => {
        if (selected === track) buffer = decoded
      })
      .catch((error) => {
        if (selected === track) loading = undefined
        throw error
      })
  }
  return loading
}

export function stopMusic() {
  if (!playback) return
  playback.source.stop()
  playback.source.disconnect()
  playback.gain.disconnect()
  playback = undefined
}

export function syncMusic(
  audio: AudioContext,
  seconds: number,
  volume: number,
) {
  if (
    !buffer ||
    audio.state !== 'running' ||
    seconds >= buffer.duration ||
    !volume
  ) {
    stopMusic()
    return
  }
  const origin = audio.currentTime - seconds
  if (playback && Math.abs(origin - playback.origin) > 0.15) stopMusic()
  if (!playback) {
    const source = audio.createBufferSource()
    source.buffer = buffer
    const gain = audio.createGain()
    gain.gain.value = 0
    source.connect(gain).connect(audio.destination)
    source.start(0, seconds)
    playback = { source, gain, origin, volume: 0 }
  }
  if (playback.volume === volume) return
  playback.volume = volume
  playback.gain.gain.setTargetAtTime(volume, audio.currentTime, 0.04)
}
