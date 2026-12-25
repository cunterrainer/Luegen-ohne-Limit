export function pulse(milliseconds = 16): void {
  if (typeof navigator.vibrate !== 'function') return
  try {
    navigator.vibrate(milliseconds)
  } catch {
    // Haptics are optional. Core play never depends on them.
  }
}
