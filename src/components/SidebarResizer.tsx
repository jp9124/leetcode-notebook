import { useLayoutEffect, useState, type KeyboardEvent, type PointerEvent } from 'react'

const KEY = 'notebook.sidebarWidth'
const DEFAULT = 300
const MIN = 220
const MAX = 560
/** Never more than half the window (styles.css applies the same cap if the window shrinks later). */
const clamp = (w: number) => Math.round(Math.max(MIN, Math.min(w, MAX, window.innerWidth / 2)))

function read(): number {
  try {
    const w = Number(localStorage.getItem(KEY))
    return w >= MIN && w <= MAX ? w : DEFAULT
  } catch {
    return DEFAULT
  }
}

/** The draggable edge of the sidebar. Sets --sidebar-w directly, so dragging doesn't re-render the page. */
export function SidebarResizer() {
  const [width, setWidth] = useState(read)
  useLayoutEffect(() => {
    document.documentElement.style.setProperty('--sidebar-w', `${width}px`)
    try { localStorage.setItem(KEY, String(width)) } catch { /* private mode */ }
  }, [width])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button === 0) e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) setWidth(clamp(e.clientX))
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    e.stopPropagation() // the arrow keys also step the animation
    setWidth(clamp(clamp(width) + (e.key === 'ArrowRight' ? 20 : -20)))
  }
  return (
    <div
      className="sidebar-resizer"
      role="separator"
      aria-orientation="vertical"
      aria-label="Sidebar width"
      aria-valuemin={MIN}
      aria-valuemax={MAX}
      aria-valuenow={width}
      tabIndex={0}
      title="Drag to resize, double-click to reset"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onDoubleClick={() => setWidth(DEFAULT)}
      onKeyDown={onKeyDown}
    />
  )
}
