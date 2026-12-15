import { useSyncExternalStore } from 'react'

/** Slugs of the problems marked as finished. Saved in this browser; shared by every collection that lists the problem. */
const KEY = 'notebook.finished'
const read = (): ReadonlySet<string> => {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return new Set(Array.isArray(v) ? v.filter((s) => typeof s === 'string') : [])
  } catch {
    return new Set()
  }
}

let current = read()
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())

// keep other open tabs in step
window.addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) { current = read(); emit() } })

export function setFinished(slugs: string[], finished: boolean) {
  const next = new Set(current)
  for (const s of slugs) if (finished) next.add(s); else next.delete(s)
  current = next
  try { localStorage.setItem(KEY, JSON.stringify([...next])) } catch { /* private mode */ }
  emit()
}

export const getFinished = () => current

export function useFinished(): ReadonlySet<string> {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, getFinished)
}
