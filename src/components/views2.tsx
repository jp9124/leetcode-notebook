import type React from 'react'
import type { ChainState, GraphState, GridState, IntervalState, TrieState } from '../types'

const Label = ({ text }: { text?: string }) => (text ? <div className="aux-label">{text}</div> : null)

export function GridView({ g }: { g: GridState }) {
  const ptrAt: Record<string, string[]> = {}
  Object.entries(g.pointers ?? {}).forEach(([n, [r, c]]) => (ptrAt[`${r},${c}`] ??= []).push(n))
  const cols = g.cells[0]?.length ?? 0
  return (
    <div className="grid-view">
      <Label text={g.label} />
      <div className="gv" style={{ gridTemplateColumns: `${g.rowHead ? 'auto ' : ''}repeat(${cols}, 40px)` }}>
        {g.colHead && (
          <>
            {g.rowHead && <span />}
            {g.colHead.map((h, c) => <span key={c} className="gv-head">{h}</span>)}
          </>
        )}
        {g.cells.map((row, r) => (
          <div key={r} style={{ display: 'contents' }}>
            {g.rowHead && <span className="gv-head row">{g.rowHead[r]}</span>}
            {row.map((v, c) => (
              <div key={c} className={`gcell tone-${g.tones?.[`${r},${c}`] ?? 'none'}${v === null ? ' blank' : ''}`}>
                {v ?? ''}
                {ptrAt[`${r},${c}`] && <i className="gtag">{ptrAt[`${r},${c}`].join(' ')}</i>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function GraphView({ g }: { g: GraphState }) {
  const n = g.nodes.length
  const R = Math.max(60, n * 15)
  const size = 2 * R + 64
  const pos: Record<string, { x: number; y: number }> = {}
  if (g.pos) {
    const pts = Object.values(g.pos)
    const [x0, x1] = [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0]))]
    const [y0, y1] = [Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))]
    const span = Math.max(x1 - x0, y1 - y0, 1)
    g.nodes.forEach((id) => {
      const [x, y] = g.pos![String(id)] ?? [x0, y0]
      pos[String(id)] = { x: 32 + ((x - x0) / span) * (size - 64), y: size - 32 - ((y - y0) / span) * (size - 64) }
    })
  } else
    g.nodes.forEach((id, i) => {
      const a = (i / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2
      pos[String(id)] = { x: size / 2 + R * Math.cos(a), y: size / 2 + R * Math.sin(a) }
    })
  const tagsAt: Record<string, string[]> = {}
  Object.entries(g.tags ?? {}).forEach(([name, id]) => (tagsAt[String(id)] ??= []).push(name))
  return (
    <div className="graph-view">
      <Label text={g.label} />
      <div className="tree-canvas" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="graph-edges">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
            </marker>
          </defs>
          {g.edges.map(([a, b]) => {
            const p = pos[String(a)], q = pos[String(b)]
            if (!p || !q) return null
            const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1
            const k = 21 / len
            const tone = g.edgeTones?.[`${a}-${b}`] ?? (g.directed ? undefined : g.edgeTones?.[`${b}-${a}`])
            const w = g.weights?.[`${a}-${b}`] ?? (g.directed ? undefined : g.weights?.[`${b}-${a}`])
            // offset label to the side so two-way edges don't collide
            const mx = (p.x + q.x) / 2 - (dy / len) * 10, my = (p.y + q.y) / 2 + (dx / len) * 10
            return (
              <g key={`${a}-${b}`}>
                <line x1={p.x + dx * k} y1={p.y + dy * k} x2={q.x - dx * k} y2={q.y - dy * k}
                  className={`gedge ${tone ? 'e-' + tone : ''}`} markerEnd={g.directed ? 'url(#arrow)' : undefined} />
                {w !== undefined && <text x={mx} y={my} className="gweight" textAnchor="middle" dominantBaseline="middle">{w}</text>}
              </g>
            )
          })}
        </svg>
        {g.nodes.map((id) => {
          const p = pos[String(id)]
          return (
            <div key={String(id)} className="tslot" style={{ transform: `translate(${p.x - 20}px, ${p.y - 20}px)` }}>
              <div className={`tnode tone-${g.tones?.[String(id)] ?? 'none'}`}>{id}</div>
              {tagsAt[String(id)] && <div className="ttags">{tagsAt[String(id)].map((t) => <span key={t}>{t}</span>)}</div>}
              {g.badges?.[String(id)] && <div className="tbadge">{g.badges[String(id)]}</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function IntervalView({ v }: { v: IntervalState }) {
  const all = v.items.flat()
  const [lo, hi] = v.range ?? [Math.min(0, ...all), Math.max(1, ...all)]
  const W = 420
  const x = (t: number) => ((t - lo) / (hi - lo || 1)) * W
  const ticks = Array.from({ length: Math.min(hi - lo, 20) + 1 }, (_, i) => lo + Math.round((i * (hi - lo)) / Math.min(hi - lo || 1, 20)))
  return (
    <div className="ivl">
      <Label text={v.label} />
      <div className="ivl-lanes" style={{ width: W + 60 }}>
        {v.items.length === 0 && <span className="empty">[ ]</span>}
        {v.items.map(([s, e], i) => (
          <div key={i} className="ivl-lane">
            <div className={`ivl-bar tone-${v.tones?.[i] ?? 'none'}`} style={{ left: x(s), width: Math.max(x(e) - x(s), 3) }}>
              <span>[{s},{e}]</span>
            </div>
            {v.tags?.[i] && <em className="ivl-tag" style={{ left: x(e) + 8 }}>{v.tags[i]}</em>}
          </div>
        ))}
        <div className="ivl-axis" style={{ width: W }}>
          {[...new Set(ticks)].map((t) => <span key={t} style={{ left: x(t) }}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}

export function ChainView({ c }: { c: ChainState }) {
  const at: Record<number, string[]> = {}
  Object.entries(c.pointers ?? {}).forEach(([n, i]) => (at[i] ??= []).push(n))
  const slots = [...c.vals.map((v, i) => ({ v, i })), { v: 'None', i: c.vals.length }]
  return (
    <div className="chain">
      <Label text={c.label} />
      <div className="chain-row">
        {slots.map(({ v, i }) => {
          const none = i === c.vals.length
          if (none && c.cycleTo !== undefined) return null
          return (
            <div key={i} className="chain-slot">
              <div className={`chain-node ${none ? 'none' : ''} tone-${c.tones?.[i] ?? 'none'}`}>{v}</div>
              {!none && (i < c.vals.length - 1 || c.cycleTo === undefined) && <span className="chain-arrow">→</span>}
              {!none && i === c.vals.length - 1 && c.cycleTo !== undefined && <span className="chain-arrow cyc">↩ {c.vals[c.cycleTo]}</span>}
              <div className="chain-ptrs">{(at[i] ?? []).map((n) => <span key={n} className="ptr-tag p-curr">▲ {n}</span>)}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function TrieView({ t }: { t: TrieState }) {
  const pos: Record<number, { x: number; y: number }> = {}
  let leaf = 0
  let maxD = 0
  const place = (id: number, d: number): number => {
    const kids = t.nodes[id].kids
    maxD = Math.max(maxD, d)
    const x = kids.length ? kids.map((k) => place(k, d + 1)).reduce((a, b) => a + b, 0) / kids.length : leaf++ * 44 + 22
    pos[id] = { x, y: d * 58 + 30 }
    return x
  }
  place(0, 0)
  const width = Math.max(leaf * 44, 80), height = (maxD + 1) * 58 + 16
  const ids = Object.keys(pos).map(Number)
  const tagsAt: Record<number, string[]> = {}
  Object.entries(t.tags ?? {}).forEach(([n, id]) => (tagsAt[id] ??= []).push(n))
  return (
    <div className="tree">
      <Label text={t.label} />
      <div className="tree-canvas" style={{ width, height }}>
        <svg width={width} height={height} className="tree-edges">
          {ids.flatMap((id) => t.nodes[id].kids.map((k) => (
            <path key={k} className={t.tones?.[k] && t.tones[k] !== 'muted' ? 'hot' : ''} style={{ d: `path("M ${pos[id].x} ${pos[id].y} L ${pos[k].x} ${pos[k].y}")` } as React.CSSProperties} />
          )))}
        </svg>
        {ids.map((id) => (
          <div key={id} className="tslot" style={{ transform: `translate(${pos[id].x - 17}px, ${pos[id].y - 17}px)`, width: 34, height: 34 }}>
            <div className={`tnode small tone-${t.tones?.[id] ?? 'none'}${t.nodes[id].end ? ' end' : ''}`}>{id === 0 ? t.nodes[0].ch || '·' : t.nodes[id].ch}</div>
            {tagsAt[id] && <div className="ttags">{tagsAt[id].map((n) => <span key={n}>{n}</span>)}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
