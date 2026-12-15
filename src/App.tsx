import { useEffect, useState } from 'react'
import { useRoute } from './router'
import { PhrasebookPage } from './components/PhrasebookPage'
import { problemBySlug } from './problems'
import { Sidebar } from './components/Sidebar'
import { SidebarResizer } from './components/SidebarResizer'
import { Home } from './components/Home'
import { ProblemPage } from './components/ProblemPage'
import { ConceptsPage } from './components/ConceptsPage'
import { ImportPage } from './components/ImportPage'
import { CollectionPage } from './components/CollectionPage'
import { ALL_ENTRIES, collectionById, DEFAULT_COLLECTION } from './data/collections'

const KEY = 'notebook.collection'

export function App() {
  const [section, a] = useRoute()
  const [navOpen, setNavOpen] = useState(false)
  const [collectionId, setCollectionId] = useState(() => localStorage.getItem(KEY) ?? DEFAULT_COLLECTION)

  useEffect(() => {
    if (section === 'c' && a && collectionById[a]) {
      setCollectionId(a)
      localStorage.setItem(KEY, a)
    }
  }, [section, a])

  let page
  if (section === 'p' && a) {
    const p = problemBySlug[a]
    const entry = ALL_ENTRIES[a]
    page = p ? <ProblemPage key={a} p={p} /> : (
      <div className="soon rise">
        <span className="p-cat">{entry?.category}</span>
        <h1>{entry?.title ?? 'Unknown problem'}</h1>
        <p>This write-up hasn't been made yet. It's on the list.</p>
        <a href="#/">← back home</a>
      </div>
    )
  } else if (section === 'c' && a && collectionById[a]) page = <CollectionPage key={a} c={collectionById[a]} />
  else if (section === 'phrasebook') page = <PhrasebookPage />
  else if (section === 'import') page = <ImportPage />
  else if (section === 'concepts') page = <ConceptsPage key={a ?? 'all'} focus={a} />
  else page = <Home />

  return (
    <div className="shell">
      <button className="nav-toggle" onClick={() => setNavOpen((o) => !o)} aria-label="Toggle problem list">☰</button>
      <Sidebar collectionId={collectionId} current={section === 'p' ? a : undefined} section={section} open={navOpen} onNavigate={() => setNavOpen(false)} />
      <SidebarResizer />
      <main className="main">{page}</main>
    </div>
  )
}
