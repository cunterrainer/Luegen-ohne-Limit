export function normalizeBase(input: string | undefined): string {
  if (!input || input === '/' || input === './') return '/'
  const trimmed = input.trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}
