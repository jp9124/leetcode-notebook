import { useMemo, useState } from 'react'
import { collectionById, COLLECTIONS } from '../data/collections'
import { problemBySlug } from '../problems'
import { LANGS, setLang, useLang, type Lang } from '../lang'
import { setTheme, THEMES, useTheme } from '../theme'

interface Props { collectionId: string; current?: string; section?: string; open: boolean; onNavigate: () => void }

export function Sidebar({ collectionId, current, section, open, onNavigate }: Props) {
  const [q, setQ] = useState('')
  const [onlyDone, setOnlyDone] = useState(false)
  const lang = useLang()
  const theme = useTheme()
  const col = collectionById[collectionId] ?? COLLECTIONS[0]
  const entries = col.entries ?? []
  const list = useMemo(
    () => entries.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()) && (!onlyDone || problemBySlug[c.slug])),
    [entries, q, onlyDone],
  )
  const done = entries.filter((e) => problemBySlug[e.slug]).length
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
      <div className="theme-pick" role="radiogroup" aria-label="Theme">
        <span>Theme</span>
        <div>
          {THEMES.map((t) => (
            <button key={t.id} role="radio" aria-checked={theme === t.id} className={theme === t.id ? 'on' : ''} title={t.blurb} onClick={() => setTheme(t.id)}>
              <i style={{ background: t.swatch[0], borderColor: t.swatch[1] }}>
                {t.swatch.slice(2).map((c) => <b key={c} style={{ background: c }} />)}
              </i>
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <div className="progress">
        <div className="progress-bar"><div style={{ width: `${(done / col.size) * 100}%` }} /></div>
        <a href={`#/c/${col.id}`}>{done} / {col.size} written up · overview</a>
      </div>
      <a href="#/concepts" className={'nav-concepts' + (section === 'concepts' ? ' on' : '')}>⚙ The Toolbox: data structures &amp; techniques</a>
      <a href="#/phrasebook" className={'nav-concepts' + (section === 'phrasebook' ? ' on' : '')}>⇄ Phrasebook: the same idea in every language</a>
      {col.status === 'placeholder' ? (
        <p className="nav-empty">The {col.name} list hasn't been added yet.</p>
      ) : (
        <>
          <input className="search" placeholder="Search problems…" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="toggle"><input type="checkbox" checked={onlyDone} onChange={(e) => setOnlyDone(e.target.checked)} /> Only show written-up</label>
          <div className="nav-groups">
            {(col.categories ?? []).map((cat) => {
              const items = list.filter((c) => c.category === cat)
              if (!items.length) return null
              return (
                <div key={cat} className="nav-group">
                  <div className="nav-cat">{cat}<span>{items.filter((c) => problemBySlug[c.slug]).length}/{items.length}</span></div>
                  {items.map((c) => (
                    <a key={c.slug} href={`#/p/${c.slug}`} className={'nav-item' + (problemBySlug[c.slug] ? ' ready' : ' pending') + (current === c.slug ? ' on' : '')}>
                      <i className={`dot d-${c.difficulty}`} />{c.title}
                    </a>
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
