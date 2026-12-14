import { useSyncExternalStore } from 'react'

export type Lang = 'python' | 'cpp' | 'java' | 'js' | 'rust'

export const LANGS: { id: Lang; name: string; file: string }[] = [
  { id: 'python', name: 'Python', file: 'solution.py' },
  { id: 'cpp', name: 'C++', file: 'solution.cpp' },
  { id: 'java', name: 'Java', file: 'Solution.java' },
  { id: 'js', name: 'JavaScript', file: 'solution.js' },
  { id: 'rust', name: 'Rust', file: 'lib.rs' },
]
export const langName = (l: Lang) => LANGS.find((x) => x.id === l)!.name

/**
 * Translations of a problem's Python solution. Each translated line may end in a marker
 * `@@3` or `@@3,4`, naming the Python line(s) it corresponds to, so that the animation's
 * highlighted Python line can be mirrored. Markers are stripped before display.
 */
export interface ImplEntry {
  cpp?: string
  java?: string
  js?: string
  rust?: string
  /** Short, language-specific remarks about built-ins or idioms used in that translation. */
  notes?: Partial<Record<Lang, string>>
}
export type ImplTable = Record<string, ImplEntry>

const MARK = /[ \t]*@@([\d,]+)[ \t]*$/

export function parseImpl(src: string): { text: string; map: Map<number, number[]> } {
  const map = new Map<number, number[]>()
  const lines = src.split('\n').map((line, i) => {
    const m = line.match(MARK)
    if (!m) return line
    for (const n of m[1].split(',').filter(Boolean).map(Number)) {
      if (!map.has(n)) map.set(n, [])
      map.get(n)!.push(i + 1)
    }
    return line.replace(MARK, '')
  })
  return { text: lines.join('\n'), map }
}

// ---- global language preference (localStorage + subscribers) ----
const KEY = 'notebook.lang'
const read = (): Lang => {
  try {
    const v = localStorage.getItem(KEY)
    return LANGS.some((l) => l.id === v) ? (v as Lang) : 'python'
  } catch {
    return 'python'
  }
}
let current: Lang = typeof window === 'undefined' ? 'python' : read()
const subs = new Set<() => void>()
export function setLang(l: Lang) {
  current = l
  try { localStorage.setItem(KEY, l) } catch { /* private mode */ }
  subs.forEach((f) => f())
}
export function useLang(): Lang {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => current, () => 'python')
}

export function LangPicker({ compact }: { compact?: boolean }) {
  const lang = useLang()
  return (
    <div className={'lang-picker' + (compact ? ' compact' : '')} role="tablist" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l.id} role="tab" aria-selected={lang === l.id} className={lang === l.id ? 'on' : ''} onClick={() => setLang(l.id)}>{l.name}</button>
      ))}
    </div>
  )
}
