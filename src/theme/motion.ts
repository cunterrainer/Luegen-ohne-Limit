export function enterMotion(reduce: boolean | null): {
  initial: false | { opacity: number; y: number }
  transition: { duration: number; ease?: 'easeOut' }
} {
  if (reduce) {
    return { initial: false, transition: { duration: 0 } }
  }
  return {
    initial: { opacity: 0, y: 10 },
    transition: { duration: 0.35, ease: 'easeOut' },
  }
}
