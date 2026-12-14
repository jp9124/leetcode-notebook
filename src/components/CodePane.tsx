import { useMemo } from 'react'
import type { Problem } from '../types'
import { IMPLS } from '../code'
import { LANGS, parseImpl, setLang, useLang, langName } from '../lang'
import { CodeBlock } from './CodeBlock'
import { Rich } from './Rich'

export function CodePane({ problem, line }: { problem: Problem; line?: number }) {
  const lang = useLang()
  const entry = IMPLS[problem.slug]
  const parsed = useMemo(() => {
    const src = lang === 'python' ? undefined : entry?.[lang]
    return src ? parseImpl(src) : null
  }, [entry, lang])
  const missing = lang !== 'python' && !parsed
  const shownLang = parsed ? lang : 'python'
  const active = line === undefined ? undefined : parsed ? parsed.map.get(line) ?? [] : line
  const note = entry?.notes?.[lang]
  return (
    <div className="code-pane">
      <div className="pane-tabs" role="tablist" aria-label="Solution language">
        {LANGS.map((l) => {
          const has = l.id === 'python' || !!entry?.[l.id]
          return (
            <button key={l.id} role="tab" aria-selected={lang === l.id} className={'pane-tab' + (lang === l.id ? ' on' : '') + (has ? '' : ' none')} onClick={() => setLang(l.id)} title={has ? l.name : `${l.name}: not written yet`}>
              {l.file}
            </button>
          )
        })}
      </div>
      {missing && <div className="pane-note">There's no {langName(lang)} version of this one yet, so the Python is shown instead.</div>}
      <CodeBlock code={parsed ? parsed.text : problem.code} active={active} lang={shownLang} />
      {note && <div className="pane-note lang-note"><b>{langName(lang)} notes</b> <Rich text={note} /></div>}
    </div>
  )
}
