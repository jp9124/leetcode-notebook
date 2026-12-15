import { useSyncExternalStore } from 'react'

export interface Theme {
  id: string
  name: string
  blurb: string
  /** Google Fonts stylesheet for this theme (the default's fonts are in index.html). */
  fonts?: string
  /** paper, ink, accent, found, highlight */
  swatch: [string, string, string, string, string]
}

const gf = (families: string) => `https://fonts.googleapis.com/css2?${families}&display=swap`

export const THEMES: Theme[] = [
  { id: 'notebook', name: 'Notebook', blurb: 'Warm graph paper, ink and a red pen.', swatch: ['#f3eee2', '#1e1c17', '#e0492b', '#1f7a72', '#e9b949'] },
  { id: 'terminal', name: 'Phosphor', blurb: 'A green-screen terminal with scanlines and amber highlights.', fonts: gf('family=JetBrains+Mono:wght@400;600;800&family=IBM+Plex+Sans:wght@400;600'), swatch: ['#0c100e', '#cfe8d4', '#ffb000', '#3ddc84', '#e6db74'] },
  { id: 'blueprint', name: 'Blueprint', blurb: 'Drafting-table blue with white linework.', fonts: gf('family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;600&family=IBM+Plex+Mono:wght@400;600'), swatch: ['#123a63', '#e8f1ff', '#ff7a59', '#5fe0c0', '#ffd166'] },
  { id: 'riso', name: 'Riso Zine', blurb: 'Fluorescent pink and blue ink on cream stock, slightly misregistered.', fonts: gf('family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Work+Sans:wght@400;600&family=Space+Mono:wght@400;700'), swatch: ['#f6efe0', '#23264f', '#ff48b0', '#00a95c', '#ffe800'] },
  { id: 'swiss', name: 'Swiss', blurb: 'A strict grid, square corners, black, signal red and Klein blue.', fonts: gf('family=Archivo:wght@400;600;800&family=IBM+Plex+Mono:wght@400;600'), swatch: ['#f4f4f1', '#111111', '#ff3b1f', '#1f3fff', '#ffd400'] },
  { id: 'dusk', name: 'Dusk', blurb: 'Low-light plum with soft coral and sage, for late sessions.', fonts: gf('family=Newsreader:opsz,wght@6..72,400;6..72,600;6..72,800&family=Figtree:wght@400;600&family=Fira+Code:wght@400;600'), swatch: ['#1b1925', '#ece6f5', '#ff8a7a', '#7fd1b9', '#f5c977'] },
]

const KEY = 'theme'
const subs = new Set<() => void>()
let current: string = (() => {
  // ?theme=dusk previews a theme without changing the saved choice
  const q = new URLSearchParams(window.location.search).get('theme')
  if (q && THEMES.some((t) => t.id === q)) return q
  try { const v = localStorage.getItem(KEY); return THEMES.some((t) => t.id === v) ? v! : 'notebook' } catch { return 'notebook' }
})()

function apply(t: Theme) {
  const root = document.documentElement
  if (t.id === 'notebook') delete root.dataset.theme
  else root.dataset.theme = t.id
  let link = document.getElementById('theme-fonts') as HTMLLinkElement | null
  if (t.fonts) {
    if (!link) { link = document.createElement('link'); link.id = 'theme-fonts'; link.rel = 'stylesheet'; document.head.appendChild(link) }
    if (link.href !== t.fonts) link.href = t.fonts
  } else link?.remove()
}

export function setTheme(id: string) {
  const t = THEMES.find((x) => x.id === id) ?? THEMES[0]
  current = t.id
  const root = document.documentElement
  root.classList.add('theme-switching')
  apply(t)
  window.setTimeout(() => root.classList.remove('theme-switching'), 350)
  try { localStorage.setItem(KEY, t.id); localStorage.setItem('theme-fonts', t.fonts ?? '') } catch { /* private mode */ }
  subs.forEach((f) => f())
}

export function useTheme(): string {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => current, () => 'notebook')
}

/** Re-apply the stored theme once the app loads (index.html already set it before first paint). */
export function initTheme() { apply(THEMES.find((x) => x.id === current)!) }
