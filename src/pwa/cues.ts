import { pulse } from './haptics'

let sharedAudio: AudioContext | null = null

function audioContext(): AudioContext | null {
  const Ctx = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  sharedAudio ??= new Ctx()
  return sharedAudio
}

export function unlockTimerCue(): void {
  const context = audioContext()
  if (!context) return
  void context.resume().catch(() => {})
}

function tone(frequency: number, durationMs: number, delaySeconds = 0): void {
  const context = audioContext()
  if (!context || context.state !== 'running') return
  const start = context.currentTime + delaySeconds
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.22, start + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationMs / 1000)
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(start)
  oscillator.stop(start + durationMs / 1000 + 0.02)
}

export function cueLastSeconds(): void {
  pulse(70)
  tone(880, 80)
}

export function cueTimeUp(): void {
  pulse([220, 90, 220, 90, 420])
  tone(523, 150)
  tone(659, 150, 0.18)
  tone(784, 380, 0.36)
}

export function cueForSecond(second: number): 'tick' | 'done' | null {
  if (second <= 0) return 'done'
  if (second <= 5) return 'tick'
  return null
}
