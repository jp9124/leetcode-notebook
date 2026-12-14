import type { Concept } from '../types'
import { CONCEPT_LANGS } from '../data/conceptLangs'
import { langName, type Lang } from '../lang'
import { CodeBlock } from './CodeBlock'
import { Rich } from './Rich'

/** A concept's ops table and snippet in the chosen language, with that language's notes. */
export function ConceptLangPart({ c, lang, mini }: { c: Concept; lang: Lang; mini?: boolean }) {
  const l = lang === 'python' ? undefined : CONCEPT_LANGS[c.id]?.[lang]
  if (lang === 'python' || !l) {
    return (
      <>
        {!mini && lang !== 'python' && <p className="muted-note">No {langName(lang)} notes for this one yet. Showing Python.</p>}
        {!mini && c.ops && <OpsTable ops={c.ops} />}
        <CodeBlock code={c.snippet} lang="python" />
      </>
    )
  }
  return (
    <div className={mini ? '' : 'lang-block'}>
      {!mini && <h3>In {langName(lang)}</h3>}
      {(mini ? l.body.slice(0, 1) : l.body).map((b, k) => <p key={k}><Rich text={b} /></p>)}
      {!mini && l.ops && <OpsTable ops={l.ops} />}
      <CodeBlock code={l.snippet} lang={lang} />
    </div>
  )
}

function OpsTable({ ops }: { ops: [string, string][] }) {
  return <table className="ops"><tbody>{ops.map(([op, cost]) => <tr key={op}><td><code>{op}</code></td><td>{cost}</td></tr>)}</tbody></table>
}
