import type { Problem, Tone } from '../types'
import { numGrid } from '../viz/graph'
import { recorder } from '../viz/helpers'

export const equalPairs: Problem = {
  id: 2352,
  slug: 'equal-row-and-column-pairs',
  title: 'Equal Row and Column Pairs',
  difficulty: 'Medium',
  category: 'Hash Map / Set',
  prompt: 'Given an n × n `grid`, count the pairs (row r, column c) where row r and column c contain the same values in the same order.',
  intuition: 'Comparing every row with every column costs O(n³). Instead, hash the rows: count how many times each row (as a tuple) appears. Then each column, read top to bottom, matches exactly `rows[column]` rows, a single O(n) lookup.',
  steps: ['rows = Counter of each row as a tuple.', 'For each column (zip(*grid) yields the columns as tuples), add rows[column].', 'Return the total.'],
  time: 'O(n²)',
  space: 'O(n²)',
  concepts: ['counter', 'hash-map'],
  pitfalls: ['Lists can\'t be dict keys in Python, so use tuples. Duplicate rows count separately, which is why this is a Counter and not a set.'],
  code: `from collections import Counter

def equalPairs(grid):
    rows = Counter(tuple(row) for row in grid)
    pairs = 0
    for col in zip(*grid):
        pairs += rows[col]
    return pairs`,
  examples: [
    { label: 'One pair', input: { grid: [[3, 2, 1], [1, 7, 6], [2, 7, 7]] } },
    { label: 'Duplicate rows', input: { grid: [[3, 1, 2, 2], [1, 4, 4, 5], [2, 4, 2, 2], [2, 4, 2, 2]] } },
  ],
  visualize(input) {
    const g = numGrid(input, 'grid', 5, 5)
    const n = g.length
    if (g[0].length !== n) throw new Error('"grid" must be square')
    const { frames, push } = recorder()
    const rows = new Map<string, number>()
    const key = (v: number[]) => '(' + v.join(',') + ')'
    const tone = (cells: [number, number][], t: Tone) => Object.fromEntries(cells.map(([r, c]) => [`${r},${c}`, t])) as Record<string, Tone>
    g.forEach((row, r) => {
      rows.set(key(row), (rows.get(key(row)) ?? 0) + 1)
      push({ note: `Hash row ${r} as ${key(row)}.`, line: 4, grids: [{ cells: g, tones: tone(row.map((_, c) => [r, c]), 'active') }], aux: [{ kind: 'map', label: 'row counts', entries: [...rows], hot: key(row) }] })
    })
    let pairs = 0
    for (let c = 0; c < n; c++) {
      const col = g.map((row) => row[c]), hits = rows.get(key(col)) ?? 0
      pairs += hits
      const matching: [number, number][] = []
      if (hits) g.forEach((row, r) => { if (key(row) === key(col)) row.forEach((_, cc) => matching.push([r, cc])) })
      push({ note: hits ? `Column ${c} = ${key(col)} matches ${hits} row${hits > 1 ? 's' : ''}. pairs = ${pairs}.` : `Column ${c} = ${key(col)} matches no row.`, line: 7, grids: [{ cells: g, tones: { ...tone(matching, 'found'), ...tone(col.map((_, r) => [r, c]), hits ? 'compare' : 'bad') } }], aux: [{ kind: 'map', label: 'row counts', entries: [...rows], hot: key(col) }], vars: { pairs } })
    }
    push({ note: `${pairs} equal row/column pair${pairs === 1 ? '' : 's'}.`, line: 8, grids: [{ cells: g }], vars: { result: pairs } })
    return frames
  },
}
