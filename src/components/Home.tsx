import { COLLECTIONS } from '../data/collections'
import { PROBLEMS } from '../problems'
import { useFinished } from '../finished'
import { CONCEPTS } from '../data/concepts'

export function Home() {
  const finished = useFinished()
  return (
    <div className="home">
      <header className="hero rise">
        <p className="eyebrow">An animated field notebook</p>
        <h1>See the algorithm <em>move</em>.</h1>
        <p className="hero-sub">
          Interview problems you can step through one line at a time. Every animation is synced to the highlighted line of Python, and every data structure used links to a plain-English explanation.
        </p>
        <div className="hero-how">
          <span><kbd>←</kbd><kbd>→</kbd> step</span>
          <span><kbd>space</kbd> play / pause</span>
          <span>Edit the JSON input to try your own cases</span>
        </div>
      </header>

      <h2 className="section-h rise" style={{ animationDelay: '60ms' }}>Collections</h2>
      <div className="shelf">
        {COLLECTIONS.map((c, i) => {
          const done = c.entries ? c.entries.filter((e) => finished.has(e.slug)).length : 0
          return (
            <a key={c.id} href={`#/c/${c.id}`} className={'book rise' + (c.status === 'placeholder' ? ' ph' : '')} style={{ animationDelay: `${100 + i * 60}ms` }}>
              <span className="book-size">{c.size}</span>
              <h3>{c.name}</h3>
              <p>{c.tagline}</p>
              <div className="book-foot">
                {c.status === 'ready' ? (
                  <>
                    <div className="progress-bar light"><div style={{ width: `${(done / c.size) * 100}%` }} /></div>
                    <span>{done}/{c.size} finished</span>
                  </>
                ) : <span className="badge-soon">coming soon</span>}
              </div>
            </a>
          )
        })}
      </div>

      <div className="stats rise" style={{ animationDelay: '400ms' }}>
        <div><b>{PROBLEMS.length}</b><span>animated problems</span></div>
        <div><b>{CONCEPTS.length}</b><span>concepts in <a href="#/concepts">the toolbox</a></span></div>
        <div><b>{COLLECTIONS.length}</b><span>collections</span></div>
      </div>
    </div>
  )
}
