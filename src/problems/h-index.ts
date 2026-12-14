import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const hIndex: Problem = {
  id: 274,
  slug: 'h-index',
  title: 'H-Index',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Return the h-index: the largest h such that the researcher has at least h papers with at least h citations each.',
  intuition: 'Sort the papers by citations, highest first. The first h papers are then the h most cited, and the weakest of them is the one at index h − 1. h works exactly when that paper has at least h citations. Keep growing h while the next paper (index h) has more than h citations, which is enough for h + 1.',
  steps: ['Sort the citations in descending order.', 'h = 0. While h < n and citations[h] > h: h += 1.', 'Return h.'],
  time: 'O(n log n), or O(n) with counting sort since h ≤ n',
  space: 'O(1) extra',
  concepts: ['sorting', 'counter'],
  pitfalls: ['The test is citations[h] > h, because index h is paper number h + 1, which needs at least h + 1 citations.', 'A bucket count with buckets 0…n (anything above n capped at n) avoids the sort.'],
  code: `def hIndex(citations):
    citations.sort(reverse=True)
    h = 0
    while h < len(citations) and citations[h] > h:   # paper h+1 has at least h+1 citations
        h += 1
    return h`,
  examples: [
    { label: 'Classic', input: { citations: [3, 0, 6, 1, 5] } },
    { label: 'Small', input: { citations: [1, 3, 1] } },
    { label: 'All high', input: { citations: [10, 8, 9] } },
  ],
  visualize(input) {
    const c = numArray(input, 'citations', 1, 14)
    if (c.some((x) => x < 0)) throw new Error('citations must be ≥ 0')
    const { frames, push } = recorder()
    c.sort((a, b) => b - a)
    let h = 0
    const snap = (note: string, line: number, extra: Record<number, Tone> = {}) => push({ note, line, array: { label: 'citations (sorted ↓)', values: c, bars: true, tones: { ...Object.fromEntries(c.map((_, x) => [x, x < h ? 'found' : 'default'])), ...extra }, pointers: h < c.length ? { h } : {} }, vars: { h } })
    snap('Sort the papers from most cited to least cited.', 2)
    while (h < c.length && c[h] > h) { h++; snap(`Paper #${h} has ${c[h - 1]} ≥ ${h} citations, so h = ${h} works.`, 5) }
    snap(h < c.length ? `Paper #${h + 1} has only ${c[h]} citation${c[h] === 1 ? '' : 's'}, not enough for h = ${h + 1}. The h-index is ${h}.` : `Every paper qualifies, so h = ${h}.`, 6, h < c.length ? { [h]: 'bad' } : {})
    frames[frames.length - 1].vars = { h, result: h }
    return frames
  },
}
