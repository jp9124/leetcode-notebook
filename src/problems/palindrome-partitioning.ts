import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const partition: Problem = {
  id: 131,
  slug: 'palindrome-partitioning',
  title: 'Palindrome Partitioning',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Split `s` into pieces that are all palindromes. Return every possible way to do it.',
  intuition: 'Choose the first piece: try every prefix s[start:end] that is a palindrome, then partition the rest the same way. When start reaches the end of the string, the path is a complete partition.',
  steps: ['bt(start): start == n → record path.', 'For each end: if s[start:end] is a palindrome, add it, recurse from end, then remove it.'],
  time: 'O(n · 2ⁿ)',
  space: 'O(n)',
  concepts: ['backtracking', 'dfs-recursion'],
  pitfalls: ['Precomputing a table of which s[i..j] are palindromes saves re-checking the same pieces.'],
  code: `def partition(s):
    res, path = [], []
    def bt(start):
        if start == len(s):
            res.append(path[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:      # only cut off palindromes
                path.append(piece)
                bt(end)
                path.pop()
    bt(0)
    return res`,
  examples: [{ label: 'aab', input: { s: 'aab' } }, { label: 'abba', input: { s: 'abba' } }],
  visualize(input) {
    const s = text(input, 's', 1, 5)
    const t = new DecisionTree('·')
    const { frames, push } = recorder()
    const res: string[] = [], path: string[] = [], nodePath = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number, w?: [number, number], bad = false) => push({ note, line, tries: [t.snap('each node = one palindromic piece', treeTones(nodePath, done))], array: { values: s.split(''), window: w, tones: w ? Object.fromEntries(Array.from({ length: w[1] - w[0] + 1 }, (_, k) => [w[0] + k, bad ? 'bad' : 'found'])) as Record<number, Tone> : {} }, aux: [{ kind: 'list', label: 'path', items: path }, { kind: 'list', label: 'res', items: res }] })
    const bt = (start: number) => {
      const here = nodePath[nodePath.length - 1]
      if (start === s.length) { res.push(`[${path.join('|')}]`); done[here] = 'found'; snap(`Reached the end: record ${path.join(' | ')}.`, 5); return }
      for (let end = start + 1; end <= s.length; end++) {
        const piece = s.slice(start, end)
        if (piece !== [...piece].reverse().join('')) { snap(`"${piece}" isn't a palindrome. Skip it.`, 9, [start, end - 1], true); continue }
        path.push(piece); nodePath.push(t.branch(here, piece))
        snap(`Cut off "${piece}".`, 10, [start, end - 1])
        bt(end)
        path.pop(); nodePath.pop()
      }
    }
    bt(0)
    snap(`${res.length} partition${res.length === 1 ? '' : 's'}.`, 14)
    frames[frames.length - 1].vars = { result: res.length }
    return frames
  },
}
