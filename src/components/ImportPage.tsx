import { useState } from 'react'
import { ALL_ENTRIES } from '../data/collections'
import { getFinished, setFinished } from '../finished'
import { LEETCODE_DATA_URL, parseLeetCode } from '../leetcodeImport'

type Result = { error: string } | { solved: number; matched: number; added: string[]; undone?: boolean }

export function ImportPage() {
  const [result, setResult] = useState<Result>()

  const run = (text: string) => {
    const r = parseLeetCode(text)
    if (!r.ok) { setResult({ error: r.error }); return }
    const matched = r.solved.filter((s) => ALL_ENTRIES[s])
    const added = matched.filter((s) => !getFinished().has(s))
    setFinished(added, true)
    setResult({ solved: r.solved.length, matched: matched.length, added })
  }
  const undo = () => {
    if (!result || 'error' in result) return
    setFinished(result.added, false)
    setResult({ ...result, undone: true })
  }

  return (
    <div className="import">
      <header className="p-head rise">
        <div className="p-meta"><span className="p-cat">Progress</span></div>
        <h1>Import from LeetCode</h1>
        <p className="prompt">Mark everything you've already solved on LeetCode as finished here. You don't need to share your password, and what you paste stays in this browser.</p>
      </header>
      <ol className="steps rise">
        <li>Log in to <a href="https://leetcode.com/" target="_blank" rel="noreferrer">leetcode.com</a> in this browser.</li>
        <li>Open <a href={LEETCODE_DATA_URL} target="_blank" rel="noreferrer">your LeetCode problem data ↗</a>. It looks like a wall of text.</li>
        <li>Select all of it, copy it, and paste it into the box below. If copying is awkward, save the page as a file and choose that instead.</li>
      </ol>
      <div className="import-drop rise">
        {/* the data runs to megabytes, so it's read straight from the paste and never put in the box */}
        <textarea
          aria-label="Paste your LeetCode data"
          placeholder="Paste here"
          value=""
          onChange={() => {}}
          onPaste={(e) => { e.preventDefault(); run(e.clipboardData.getData('text')) }}
        />
        <label>
          or choose a saved file{' '}
          <input
            type="file"
            accept=".json,.txt,application/json,text/plain"
            onChange={async (e) => {
              const input = e.currentTarget
              const file = input.files?.[0]
              if (!file) return
              run(await file.text())
              input.value = '' // so the same file can be chosen again
            }}
          />
        </label>
      </div>
      <div role="status">
        {result && ('error' in result ? <p className="import-result bad">{result.error}</p> : (
          <div className="import-result">
            {result.undone ? <p>Undone. Those problems are no longer marked as finished.</p> : (
              <>
                <p><b>{result.added.length} newly marked as finished.</b> You've solved {result.solved} on LeetCode, and {result.matched} of those are in this notebook.</p>
                {result.added.length > 0 && <button className="chip-btn" onClick={undo}>Undo this import</button>}
              </>
            )}
          </div>
        ))}
      </div>
      <p className="import-foot">Importing only adds marks and never removes any. It doesn't stay in sync, so come back and repeat it whenever you like.</p>
    </div>
  )
}
