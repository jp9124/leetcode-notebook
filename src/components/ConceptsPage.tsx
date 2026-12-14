import { CONCEPTS } from '../data/concepts'
import { PROBLEMS } from '../problems'
import { ConceptLangPart } from './ConceptBody'
import { LangPicker, useLang } from '../lang'
import { Rich } from './Rich'

export function ConceptsPage({ focus }: { focus?: string }) {
  const lang = useLang()
  const shown = focus ? CONCEPTS.filter((c) => c.id === focus) : CONCEPTS
  return (
    <div className="concepts">
      <header className="p-head rise">
        <div className="p-meta"><span className="p-cat">Field guide</span>{focus && <a href="#/concepts">← all concepts</a>}</div>
        <h1>{focus ? shown[0]?.name ?? 'Not found' : 'The Toolbox'}</h1>
        {!focus && <p className="prompt">Data structures, techniques and built-ins that come up again and again in the solutions. Pick a language to see how to get each one from that language's standard library.</p>}
        <LangPicker />
      </header>
      <div className={focus ? 'concept-list single' : 'concept-list'}>
        {shown.map((c, i) => {
          const usedBy = PROBLEMS.filter((p) => p.concepts.includes(c.id))
          return (
            <section key={c.id} id={c.id} className="concept-card rise" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="kind">{lang !== 'python' && c.kind === 'Python built-in' ? 'Built-in' : c.kind}</div>
              <h2><a href={`#/concepts/${c.id}`}>{c.name}</a></h2>
              <p className="lead"><Rich text={c.summary} /></p>
              {c.body.map((b, k) => <p key={k}><Rich text={b} /></p>)}
              <ConceptLangPart c={c} lang={lang} />
              {usedBy.length > 0 && (
                <div className="used-by">Used in: {usedBy.map((p) => <a key={p.slug} href={`#/p/${p.slug}`}>{p.title}</a>)}</div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
