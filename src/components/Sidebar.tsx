import { useMemo, useState } from 'react'
import { collectionById, COLLECTIONS } from '../data/collections'
import { problemBySlug } from '../problems'
import { setFinished, useFinished } from '../finished'
import { LANGS, setLang, useLang, type Lang } from '../lang'

interface Props { collectionId: string; current?: string; section?: string; open: boolean; onNavigate: () => void }

export function Sidebar({ collectionId, current, section, open, onNavigate }: Props) {
  const [q, setQ] = useState('')
  const [hideFinished, setHideFinished] = useState(false)
  const lang = useLang()
  const finished = useFinished()
  const col = collectionById[collectionId] ?? COLLECTIONS[0]
  const entries = col.entries ?? []
  const list = useMemo(
    () => entries.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()) && !(hideFinished && finished.has(c.slug))),
    [entries, q, hideFinished, finished],
  )
  const done = entries.filter((e) => finished.has(e.slug)).length
  return (
    <nav className={'sidebar' + (open ? ' open' : '')} onClick={(e) => (e.target as HTMLElement).closest('a') && onNavigate()}>
      <a href="#/" className="brand">
        <span className="brand-mark">LC</span>
        <span className="brand-text">Algorithm<em>Notebook</em></span>
      </a>
      <label className="col-pick">
        <span>Collection</span>
        <select value={col.id} onChange={(e) => { window.location.hash = `#/c/${e.target.value}` }}>
          {COLLECTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}{c.status === 'placeholder' ? ' (soon)' : ''}</option>)}
        </select>
      </label>
      <label className="col-pick">
        <span>Solution language</span>
        <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
          {LANGS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
      </label>
      <div className="progress">
        <div className="progress-bar"><div style={{ width: `${(done / col.size) * 100}%` }} /></div>
        <a href={`#/c/${col.id}`}>{done} / {col.size} finished · overview</a>
        <a href="#/import" className={section === 'import' ? 'on' : ''}>↓ Import from LeetCode</a>
      </div>
      <a href="#/concepts" className={'nav-concepts' + (section === 'concepts' ? ' on' : '')}>⚙ The Toolbox: data structures &amp; techniques</a>
      <a href="#/phrasebook" className={'nav-concepts' + (section === 'phrasebook' ? ' on' : '')}>⇄ Phrasebook: the same idea in every language</a>
      {col.status === 'placeholder' ? (
        <p className="nav-empty">The {col.name} list hasn't been added yet.</p>
      ) : (
        <>
          <input className="search" placeholder="Search problems…" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="toggle"><input type="checkbox" checked={hideFinished} onChange={(e) => setHideFinished(e.target.checked)} /> Hide finished</label>
          <div className="nav-groups">
            {list.length === 0 && <p className="nav-empty">{hideFinished && !q && done === entries.length ? `You've finished all of ${col.name}!` : 'No problems match.'}</p>}
            {(col.categories ?? []).map((cat) => {
              const items = list.filter((c) => c.category === cat)
              if (!items.length) return null
              const all = entries.filter((c) => c.category === cat)
              return (
                <div key={cat} className="nav-group">
                  <div className="nav-cat">{cat}<span>{all.filter((c) => finished.has(c.slug)).length}/{all.length}</span></div>
                  {items.map((c) => (
                    <div key={c.slug} className={'nav-item' + (problemBySlug[c.slug] ? ' ready' : ' pending') + (current === c.slug ? ' on' : '') + (finished.has(c.slug) ? ' finished' : '')}>
                      <a href={`#/p/${c.slug}`}><i className={`dot d-${c.difficulty}`} />{c.title}</a>
                      <label title={finished.has(c.slug) ? 'Finished' : 'Mark as finished'}>
                        <input type="checkbox" className="tick" aria-label={`${c.title}: finished`} checked={finished.has(c.slug)} onChange={(e) => setFinished([c.slug], e.target.checked)} />
                      </label>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </>
      )}
    </nav>
  )
}
