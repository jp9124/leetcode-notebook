import { useEffect, useMemo, useState } from 'react'
import type { Frame, Problem } from '../types'
import { ArrayView, AuxView, ListView, TreeView } from './views'
import { ChainView, GraphView, GridView, IntervalView, TrieView } from './views2'
import { CodePane } from './CodePane'

const SPEEDS = [0.5, 1, 2, 4]

export function Visualizer({ problem }: { problem: Problem }) {
  const [inputText, setInputText] = useState(() => JSON.stringify(problem.examples[0].input))
  const [draft, setDraft] = useState(inputText)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  const result = useMemo((): { frames: Frame[]; error?: string } => {
    try {
      return { frames: problem.visualize(JSON.parse(inputText)) }
    } catch (e) {
      return { frames: [], error: e instanceof SyntaxError ? 'Input is not valid JSON' : (e as Error).message }
    }
  }, [problem, inputText])

  const { frames } = result
  const last = frames.length - 1
  const frame = frames[Math.min(step, Math.max(last, 0))]

  useEffect(() => { setStep(0); setPlaying(false) }, [inputText])

  useEffect(() => {
    if (!playing) return
    if (step >= last) { setPlaying(false); return }
    const t = setTimeout(() => setStep((s) => s + 1), 1100 / speed)
    return () => clearTimeout(t)
  }, [playing, step, last, speed])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input:not([type=checkbox]), textarea')) return
      if (e.key === ' ' && el.closest('input')) return // space ticks the focused checkbox
      if (e.key === 'ArrowRight') setStep((s) => Math.min(s + 1, last))
      else if (e.key === 'ArrowLeft') setStep((s) => Math.max(s - 1, 0))
      else if (e.key === ' ') { e.preventDefault(); setPlaying((p) => !p) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [last])

  const run = (text: string) => { setDraft(text); setInputText(text) }

  return (
    <section className="viz">
      <div className="viz-inputs">
        <span className="label">Try it</span>
        {problem.examples.map((ex) => {
          const t = JSON.stringify(ex.input)
          return (
            <button key={ex.label} className={'chip-btn' + (t === inputText ? ' on' : '')} onClick={() => run(t)}>
              {ex.label}
            </button>
          )
        })}
        <form className="custom" onSubmit={(e) => { e.preventDefault(); run(draft) }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} spellCheck={false} aria-label="Custom input as JSON" />
          <button type="submit">Run</button>
        </form>
      </div>

      <div className="viz-grid">
        <div className="stage">
          {result.error ? (
            <div className="stage-error">⚠ {result.error}</div>
          ) : frame && (
            <>
              <div className="stage-canvas">
                {[...(frame.array ? [frame.array] : []), ...(frame.arrays ?? [])].map((a, i) => (
                  <div key={i}>{a.label && <div className="aux-label">{a.label}</div>}<ArrayView a={a} /></div>
                ))}
                {frame.chains?.map((c, i) => <ChainView key={i} c={c} />)}
                {frame.intervals?.map((v, i) => <IntervalView key={i} v={v} />)}
                {(frame.trees || frame.tries || frame.graphs || frame.grids) && (
                  <div className="tree-wrap">
                    {frame.trees?.map((t, i) => <TreeView key={'t' + i} t={t} />)}
                    {frame.tries?.map((t, i) => <TrieView key={'r' + i} t={t} />)}
                    {frame.graphs?.map((g, i) => <GraphView key={'g' + i} g={g} />)}
                    {frame.grids?.map((g, i) => <GridView key={'m' + i} g={g} />)}
                  </div>
                )}
                {frame.list && <ListView l={frame.list} />}
                {frame.aux && <div className="aux-wrap">{frame.aux.map((x, i) => <AuxView key={i} x={x} />)}</div>}
              </div>
              {frame.vars && (
                <div className="vars">
                  {Object.entries(frame.vars).map(([k, v]) => (
                    <span key={k} className={k === 'result' ? 'var result' : 'var'}><b>{k}</b> = {String(v)}</span>
                  ))}
                </div>
              )}
              <p className="note" key={step}>
                <span className="note-step">{String(step + 1).padStart(2, '0')}</span>{frame.note}
              </p>
            </>
          )}
          <div className="controls">
            <button onClick={() => setStep(0)} title="Restart" disabled={!frames.length}>⏮</button>
            <button onClick={() => setStep((s) => Math.max(s - 1, 0))} title="Back (←)" disabled={!frames.length}>◀</button>
            <button className="play" onClick={() => { if (step >= last) setStep(0); setPlaying((p) => !p) }} title="Play / pause (space)" disabled={!frames.length}>
              {playing ? '❚❚' : '▶'}
            </button>
            <button onClick={() => setStep((s) => Math.min(s + 1, last))} title="Forward (→)" disabled={!frames.length}>▶|</button>
            <input type="range" min={0} max={Math.max(last, 0)} value={Math.min(step, Math.max(last, 0))} onChange={(e) => { setPlaying(false); setStep(+e.target.value) }} aria-label="Step" />
            <span className="counter">{frames.length ? `${Math.min(step, last) + 1}/${frames.length}` : '—'}</span>
            <select value={speed} onChange={(e) => setSpeed(+e.target.value)} aria-label="Speed">
              {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
            </select>
          </div>
        </div>
        <CodePane problem={problem} line={frame?.line} />
      </div>
    </section>
  )
}
