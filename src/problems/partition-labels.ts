import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const partitionLabels: Problem = {
  id: 763,
  slug: 'partition-labels',
  title: 'Partition Labels',
  difficulty: 'Medium',
  category: 'Greedy',
  prompt: 'Split `s` into as many parts as possible so that each letter appears in at most one part. Return the part sizes.',
  intuition: 'Once a part contains a letter, it must stretch to that letter\'s last occurrence. Scan from the left and keep `end` = the largest last-occurrence of any letter seen in the current part. When i reaches end, nothing in the part appears later, so cut there. That gives the most cuts.',
  steps: ['last[ch] = the final index of ch.', 'end = max(end, last[s[i]]).', 'If i == end: record the size and start the next part.'],
  time: 'O(n)',
  space: 'O(1) (26 letters)',
  concepts: ['greedy', 'hash-map', 'intervals'],
  code: `def partitionLabels(s):
    last = {ch: i for i, ch in enumerate(s)}
    sizes, start, end = [], 0, 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])       # this part must reach ch's last spot
        if i == end:
            sizes.append(end - start + 1)
            start = i + 1
    return sizes`,
  examples: [{ label: 'Classic', input: { s: 'ababcbacadefegdehijhklij' } }, { label: 'One part', input: { s: 'eccbbbbdec' } }],
  visualize(input) {
    const s = text(input, 's', 1, 24)
    const last: Record<string, number> = {}
    ;[...s].forEach((c, i) => (last[c] = i))
    const sizes: number[] = []
    let start = 0, end = 0
    const done: Record<number, Tone> = {}
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number) => push({ note, line, array: { values: s.split(''), window: [start, Math.max(start, Math.min(end, s.length - 1))], pointers: i !== undefined ? { i, end } : {}, tones: { ...done, ...(i !== undefined ? { [i]: 'active' as Tone, [last[s[i]]]: 'compare' as Tone } : {}) } }, vars: { sizes: `[${sizes.join(', ')}]` } })
    snap('Record each letter\'s last position.', 2)
    for (let i = 0; i < s.length; i++) {
      end = Math.max(end, last[s[i]])
      if (i === end) {
        sizes.push(end - start + 1)
        for (let k = start; k <= end; k++) done[k] = sizes.length % 2 ? 'found' : 'muted'
        snap(`i reached end = ${end}: cut here. Part size ${end - start + 1}.`, 7, i)
        start = i + 1
      } else snap(`'${s[i]}' last appears at ${last[s[i]]}, so the part must reach at least ${end}.`, 5, i)
    }
    snap(`Sizes: [${sizes.join(', ')}].`, 9)
    frames[frames.length - 1].vars = { result: `[${sizes.join(', ')}]` }
    return frames
  },
}
