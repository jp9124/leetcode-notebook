import type { ArrayState, Aux, ListState, TreeState } from '../types'
import type React from 'react'

const CELL = 52 // cell width + gap, keep in sync with --cell in CSS

export function ArrayView({ a }: { a: ArrayState }) {
  const max = Math.max(1, ...a.values.map((v) => (typeof v === 'number' ? Math.abs(v) : 0)))
  const stacked: Record<number, number> = {}
  const ptrs = Object.entries(a.pointers ?? {}).map(([name, idx]) => {
    const row = (stacked[idx] = (stacked[idx] ?? -1) + 1)
    return { name, idx, row }
  })
  return (
    <div className="arr" style={{ width: a.values.length * CELL }}>
      {a.window && (
        <div className="arr-window" style={{ transform: `translateX(${a.window[0] * CELL - 4}px)`, width: (a.window[1] - a.window[0] + 1) * CELL }} />
      )}
      <div className={'arr-cells' + (a.bars ? ' bars' : '')}>
        {a.values.map((v, i) => (
          <div key={i} className={`cell tone-${a.tones?.[i] ?? 'none'}`}>
            {a.bars && <div className="bar" style={{ height: `${(Number(v) / max) * 100}%` }} />}
            <span className="cell-val">{String(v)}</span>
            <span className="cell-idx">{i}</span>
          </div>
        ))}
      </div>
      <div className="ptr-lane" style={{ height: 22 + Math.max(0, ...ptrs.map((p) => p.row)) * 20 }}>
        {ptrs.map((p) => (
          <div key={p.name} className="ptr" style={{ transform: `translate(${p.idx * CELL}px, ${p.row * 20}px)` }}>
            <span>▲</span>{p.name}
          </div>
        ))}
      </div>
    </div>
  )
}

export function ListView({ l }: { l: ListState }) {
  const n = l.nodes.length
  const slots = Array.from({ length: n + 2 }, (_, k) => k - 1) // -1 .. n
  const SLOT = 92
  const byIdx: Record<number, string[]> = {}
  Object.entries(l.pointers).forEach(([name, i]) => (byIdx[i] ??= []).push(name))
  return (
    <div className="ll" style={{ width: (n + 2) * SLOT }}>
      <div className="ll-row">
        {slots.map((s) => {
          if (s < 0 || s >= n) return <div key={s} className="ll-node none" style={{ width: SLOT }}><div className="box">None</div></div>
          const nx = l.next[s]
          const dir = nx === s + 1 ? 'right' : nx === s - 1 ? 'left' : nx === null ? (s === 0 ? 'left' : s === n - 1 ? 'right' : 'none') : 'none'
          return (
            <div key={s} className="ll-node" style={{ width: SLOT }}>
              <div className="box">{l.nodes[s]}</div>
              <div className={`ll-arrow ${dir}`} />
            </div>
          )
        })}
      </div>
      <div className="ll-ptrs">
        {slots.map((s) => (
          <div key={s} style={{ width: SLOT }} className="ll-ptrcol">
            {(byIdx[s] ?? []).map((name) => <span key={name} className={`ptr-tag p-${name}`}>▲ {name}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

export function AuxView({ x }: { x: Aux }) {
  switch (x.kind) {
    case 'map':
      return (
        <div className="aux">
          <div className="aux-label">{x.label}</div>
          <div className="aux-map">
            {x.entries.length === 0 && <span className="empty">{'{ }'}</span>}
            {x.entries.map(([k, v]) => (
              <div key={k} className={'kv' + (x.hot === k ? ' hot' : '')}><b>{k}</b><i>→</i>{v}</div>
            ))}
          </div>
        </div>
      )
    case 'set':
      return (
        <div className="aux">
          <div className="aux-label">{x.label}</div>
          <div className="aux-map">
            {x.items.length === 0 && <span className="empty">set()</span>}
            {x.items.map((v) => <div key={String(v)} className={'kv chip' + (x.hot === v ? ' hot' : '')}>{v}</div>)}
          </div>
        </div>
      )
    case 'stack':
      return (
        <div className="aux">
          <div className="aux-label">{x.label} <small>(top ↑)</small></div>
          <div className="aux-stack">
            {x.items.length === 0 && <span className="empty">[ ]</span>}
            {[...x.items].reverse().map((v, i) => (
              <div key={x.items.length - i} className={'stack-item' + (i === 0 && x.hot === 'push' ? ' hot' : '')}>{v}</div>
            ))}
            {x.hot === 'pop' && <div className="stack-ghost">popped</div>}
          </div>
        </div>
      )
    case 'row':
      return (
        <div className="aux">
          <div className="aux-label">{x.label}</div>
          <div className="aux-row">
            {x.values.map((v, i) => (
              <div key={i} className={'rcell' + (x.hot === i ? ' hot' : '') + (v === null ? ' blank' : '')}>
                <span>{v ?? '·'}</span>
                <small>{x.index?.[i] ?? i}</small>
              </div>
            ))}
          </div>
        </div>
      )
    case 'list':
      return (
        <div className="aux">
          <div className="aux-label">{x.label}</div>
          <div className="aux-map">
            {x.items.length === 0 && <span className="empty">[ ]</span>}
            {x.items.map((v, i) => <div key={i} className={'kv chip' + (x.hot ? (x.hot.includes(i) ? ' hot' : '') : i === x.items.length - 1 ? ' fresh' : '')}>{v}</div>)}
          </div>
        </div>
      )
  }
}

const SP = 50 // horizontal slot per node
const LV = 66 // vertical distance per level

export function TreeView({ t }: { t: TreeState }) {
  const pos: Record<number, { x: number; y: number }> = {}
  let order = 0
  let depth = 0
  const walk = (id: number | null, d: number) => {
    if (id === null) return
    walk(t.nodes[id].left, d + 1)
    pos[id] = { x: order++ * SP + SP / 2, y: d * LV + 34 }
    depth = Math.max(depth, d)
    walk(t.nodes[id].right, d + 1)
  }
  walk(t.root, 0)
  const ids = Object.keys(pos).map(Number)
  const width = Math.max(order * SP, 120)
  const height = (depth + 1) * LV + 20
  const tagsAt: Record<number, string[]> = {}
  Object.entries(t.tags ?? {}).forEach(([name, id]) => (tagsAt[id] ??= []).push(name))

  return (
    <div className="tree">
      {t.label && <div className="aux-label">{t.label}</div>}
      {t.root === null ? <div className="empty tree-empty">(empty tree)</div> : (
        <div className="tree-canvas" style={{ width, height }}>
          <svg width={width} height={height} className="tree-edges">
            {ids.flatMap((id) =>
              (['left', 'right'] as const).map((side) => {
                const c = t.nodes[id][side]
                if (c === null || !pos[c]) return null
                const d = `path("M ${pos[id].x} ${pos[id].y} L ${pos[c].x} ${pos[c].y}")`
                const hot = t.tones?.[c] && t.tones?.[id] && t.tones[c] !== 'muted'
                return <path key={c} className={hot ? 'hot' : ''} style={{ d } as React.CSSProperties} />
              }),
            )}
          </svg>
          {ids.map((id) => (
            <div key={id} className="tslot" style={{ transform: `translate(${pos[id].x - 20}px, ${pos[id].y - 20}px)` }}>
              <div className={`tnode tone-${t.tones?.[id] ?? 'none'}`}>{String(t.nodes[id].val)}</div>
              {tagsAt[id] && <div className="ttags">{tagsAt[id].map((n) => <span key={n}>{n}</span>)}</div>}
              {t.badges?.[id] && <div className="tbadge">{t.badges[id]}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
