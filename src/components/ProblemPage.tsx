import type { Problem } from '../types'
import { conceptById } from '../data/concepts'
import { Visualizer } from './Visualizer'
import { Rich } from './Rich'
import { ConceptLangPart } from './ConceptBody'
import { useLang } from '../lang'
import { setFinished, useFinished } from '../finished'

export function ProblemPage({ p }: { p: Problem }) {
  const lang = useLang()
  const done = useFinished().has(p.slug)
  return (
    <article className="problem" key={p.slug}>
      <header className="p-head rise">
        <div className="p-meta">
          <span className="p-num">#{p.id}</span>
          <span className={`diff d-${p.difficulty}`}>{p.difficulty}</span>
          <span className="p-cat">{p.category}</span>
          <a className="lc-link" href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noreferrer">open on LeetCode ↗</a>
          <label className={'finish' + (done ? ' on' : '')}>
            <input type="checkbox" className="tick" checked={done} onChange={(e) => setFinished([p.slug], e.target.checked)} />
            {done ? 'Finished' : 'Mark as finished'}
          </label>
        </div>
        <h1>{p.title}</h1>
        <p className="prompt"><Rich text={p.prompt} /></p>
      </header>

      <div className="rise" style={{ animationDelay: '80ms' }}>
        <Visualizer key={p.slug} problem={p} />
      </div>

      <div className="explain rise" style={{ animationDelay: '160ms' }}>
        <section className="ex-main">
          <h2><span className="h-mark">01</span>Intuition</h2>
          <p className="lead"><Rich text={p.intuition} /></p>
          <h2><span className="h-mark">02</span>Approach</h2>
          <ol className="steps">{p.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
          {p.pitfalls && (
            <>
              <h2><span className="h-mark">03</span>Pitfalls</h2>
              <ul className="pitfalls">{p.pitfalls.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ul>
            </>
          )}
        </section>
        <aside className="ex-side">
          <div className="complexity">
            <div><span>Time</span><b>{p.time}</b></div>
            <div><span>Space</span><b>{p.space}</b></div>
          </div>
          <h3>Toolbox used here</h3>
          {p.concepts.map((id) => {
            const c = conceptById[id]
            if (!c) return null
            return (
              <details key={id} className="concept-mini">
                <summary><span className="kind">{c.kind}</span>{c.name}</summary>
                <p><Rich text={c.summary} /></p>
                <ConceptLangPart c={c} lang={lang} mini />
                <a href={`#/concepts/${c.id}`}>Full explanation →</a>
              </details>
            )
          })}
        </aside>
      </div>
    </article>
  )
}
