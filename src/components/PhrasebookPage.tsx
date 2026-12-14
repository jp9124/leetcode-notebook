import { Fragment } from 'react'
import { PHRASEBOOK } from '../data/phrasebook'
import { LANGS, LangPicker, useLang } from '../lang'
import { Rich } from './Rich'

export function PhrasebookPage() {
  const lang = useLang()
  return (
    <div className="concepts">
      <header className="p-head rise">
        <div className="p-meta"><span className="p-cat">Phrasebook</span></div>
        <h1>The same idea in every language</h1>
        <p className="prompt">The built-ins the solutions lean on, side by side. Your chosen language's column is highlighted. The notes cover the traps that catch people switching languages.</p>
        <LangPicker />
      </header>
      <div className="phrasebook rise">
        <table>
          <thead><tr><th>Task</th>{LANGS.map((l) => <th key={l.id} className={l.id === lang ? 'on' : ''}>{l.name}</th>)}</tr></thead>
          <tbody>
            {PHRASEBOOK.map((g) => (
              <Fragment key={g.group}>
                <tr className="group"><td colSpan={LANGS.length + 1}>{g.group}</td></tr>
                {g.rows.map((r) => (
                  <tr key={r.task}>
                    <td className="task">{r.task}{r.note && <div className="pb-note"><Rich text={r.note} /></div>}</td>
                    {LANGS.map((l) => <td key={l.id} className={l.id === lang ? 'on' : ''}><code>{r[l.id]}</code></td>)}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
