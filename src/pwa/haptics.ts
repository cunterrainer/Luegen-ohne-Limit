export function pulse(pattern: number | number[] = 16): void {
  if (typeof navigator.vibrate !== 'function') return
  try {
    navigator.vibrate(pattern)
  } catch {
    // Haptics are optional. iPhone Safari does not implement vibrate.
  }
}
