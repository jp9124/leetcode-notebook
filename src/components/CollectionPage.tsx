import type { Collection } from '../data/collections'
import { problemBySlug } from '../problems'
import { useFinished } from '../finished'
import { conceptById } from '../data/concepts'

export function CollectionPage({ c }: { c: Collection }) {
  const finished = useFinished()
  if (c.status === 'placeholder' || !c.entries) {
    return (
      <div className="collection">
        <header className="p-head rise">
          <div className="p-meta"><span className="p-cat">Collection · {c.size} problems</span><span className="badge-soon">coming soon</span></div>
          <h1>{c.name}</h1>
          <p className="prompt">{c.description}</p>
        </header>
        <div className="placeholder-box rise" style={{ animationDelay: '80ms' }}>
          <div className="ph-grid">{Array.from({ length: c.size }, (_, i) => <i key={i} style={{ animationDelay: `${i * 6}ms` }} />)}</div>
          <p>The problem list for this collection hasn't been added yet. Write-ups are shared across collections, so any problem already done in Blind 75 will show up here automatically once the list exists.</p>
          <a href="#/c/blind-75">Practise Blind 75 meanwhile →</a>
        </div>
      </div>
    )
  }
  const done = c.entries.filter((e) => finished.has(e.slug)).length
  return (
    <div className="collection">
      <header className="p-head rise">
        <div className="p-meta"><span className="p-cat">Collection · {c.size} problems</span><span>{done}/{c.entries.length} finished</span></div>
        <h1>{c.name}</h1>
        <p className="prompt">{c.description}</p>
      </header>
      {(c.categories ?? []).map((cat, ci) => {
        const items = c.entries!.filter((e) => e.category === cat)
        return (
          <section key={cat} className="cat-block rise" style={{ animationDelay: `${60 + ci * 40}ms` }}>
            <h2 className="section-h">{cat}<span>{items.filter((e) => finished.has(e.slug)).length}/{items.length}</span></h2>
            <div className="cards">
              {items.map((e) => {
                const p = problemBySlug[e.slug]
                return (
                  <a key={e.slug} href={`#/p/${e.slug}`} className={'card' + (p ? '' : ' card-pending')}>
                    <div className="card-top"><span>{p ? `#${p.id}` : 'soon'}{finished.has(e.slug) && <b className="card-done">✓ finished</b>}</span><span className={`diff d-${e.difficulty}`}>{e.difficulty}</span></div>
                    <h3>{e.title}</h3>
                    <div className="card-tags">{p?.concepts.slice(0, 2).map((id) => <span key={id}>{conceptById[id]?.name}</span>)}</div>
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
