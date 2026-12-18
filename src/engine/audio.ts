let context: AudioContext | undefined
let utterance: SpeechSynthesisUtterance | undefined
const tones = new Set<OscillatorNode>()

export function silence() {
  if (utterance) {
    utterance.onerror = null
    window.speechSynthesis?.cancel()
    utterance = undefined
  }
  for (const tone of tones) tone.stop()
  tones.clear()
}

export function unlock(onInterrupt: () => void, onUnavailable: () => void) {
  silence()
  try {
    context ??= new AudioContext()
    const audio = context
    audio.onstatechange = () => {
      if (audio.state !== 'running') onInterrupt()
    }
    void audio.resume().catch(onUnavailable)
    return audio
  } catch {
    onUnavailable()
  }
}

function playTones(
  count: number,
  frequency: number,
  onUnavailable: () => void,
) {
  const audio = context
  try {
    // The first tick may be queued while the user gesture resumes Web Audio.
    if (audio && audio.state !== 'closed') {
      for (let i = 0; i < count; i++) {
        const start = audio.currentTime + i * 0.24
        const tone = audio.createOscillator()
        const gain = audio.createGain()
        tone.frequency.value = frequency
        gain.gain.setValueAtTime(0, start)
        gain.gain.linearRampToValueAtTime(0.07, start + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.19)
        tone.connect(gain).connect(audio.destination)
        tones.add(tone)
        tone.onended = () => tones.delete(tone)
        tone.start(start)
        tone.stop(start + 0.2)
      }
    } else onUnavailable()
  } catch {
    onUnavailable()
  }
}

export function speak(message: string, onUnavailable: () => void) {
  try {
    utterance = new SpeechSynthesisUtterance(message)
    utterance.lang = 'zh-CN'
    utterance.onerror = onUnavailable
    window.speechSynthesis.speak(utterance)
  } catch {
    onUnavailable()
  }
}

export function countdownTick(onUnavailable: () => void) {
  playTones(1, 330, onUnavailable)
}

export function guide(
  message: string,
  count: number,
  onUnavailable: () => void,
) {
  silence()
  playTones(count, 523, onUnavailable)
  speak(message, onUnavailable)
}
