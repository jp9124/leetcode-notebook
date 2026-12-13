import { CONCEPTS } from '../data/concepts'
import { PROBLEMS } from '../problems'
import { CodeBlock } from './CodeBlock'
import { Rich } from './Rich'

export function ConceptsPage({ focus }: { focus?: string }) {
  const shown = focus ? CONCEPTS.filter((c) => c.id === focus) : CONCEPTS
  return (
    <div className="concepts">
      <header className="p-head rise">
        <div className="p-meta"><span className="p-cat">Field guide</span>{focus && <a href="#/concepts">← all concepts</a>}</div>
        <h1>{focus ? shown[0]?.name ?? 'Not found' : 'The Toolbox'}</h1>
        {!focus && <p className="prompt">Data structures, techniques and Python built-ins that come up again and again in the solutions.</p>}
      </header>
      <div className={focus ? 'concept-list single' : 'concept-list'}>
        {shown.map((c, i) => {
          const usedBy = PROBLEMS.filter((p) => p.concepts.includes(c.id))
          return (
            <section key={c.id} id={c.id} className="concept-card rise" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="kind">{c.kind}</div>
              <h2><a href={`#/concepts/${c.id}`}>{c.name}</a></h2>
              <p className="lead"><Rich text={c.summary} /></p>
              {c.body.map((b, k) => <p key={k}><Rich text={b} /></p>)}
              {c.ops && (
                <table className="ops"><tbody>{c.ops.map(([op, cost]) => <tr key={op}><td><code>{op}</code></td><td>{cost}</td></tr>)}</tbody></table>
              )}
              <CodeBlock code={c.snippet} />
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
