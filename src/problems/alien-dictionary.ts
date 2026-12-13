import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const alienOrder: Problem = {
  id: 269,
  slug: 'alien-dictionary',
  title: 'Alien Dictionary',
  difficulty: 'Hard',
  category: 'Graph',
  prompt: 'An alien language uses lowercase English letters in an unknown order. Given a list of `words` sorted in that language\'s order, return a string of its letters in a valid order, or "" if the ordering is contradictory.',
  intuition: 'Two neighbouring words in the sorted list reveal one fact: at the first position where they differ, the letter in the earlier word comes first. Each fact is an edge x → y. Collect them all, then a topological sort of the letters gives an order. A cycle means the facts contradict each other.',
  steps: [
    'Make every letter a node.',
    'For each adjacent pair of words, find the first differing letters x, y and add the edge x → y.',
    'Edge case: if word a is longer than b but b is a prefix of a (e.g. "abc" before "ab"), the input is invalid.',
    'Run Kahn\'s topological sort. If not every letter is output, there is a cycle → "".',
  ],
  time: 'O(C): C = the total length of all the words',
  space: 'O(1): at most 26 letters and 26² edges',
  concepts: ['topological-sort', 'graph', 'hash-set', 'deque'],
  pitfalls: [
    'Only the first difference in each pair tells you anything. Letters after it say nothing about the order.',
    'The prefix case ("abc" before "ab") must return "".',
  ],
  code: `from collections import deque

def alienOrder(words):
    adj = {c: set() for w in words for c in w}
    indeg = {c: 0 for c in adj}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if y not in adj[x]:
                    adj[x].add(y)
                    indeg[y] += 1
                break
        else:
            if len(a) > len(b):
                return ""
    q = deque(c for c in indeg if indeg[c] == 0)
    order = []
    while q:
        c = q.popleft()
        order.append(c)
        for d in adj[c]:
            indeg[d] -= 1
            if indeg[d] == 0:
                q.append(d)
    return "".join(order) if len(order) == len(indeg) else ""`,
  examples: [
    { label: 'Classic', input: { words: ['wrt', 'wrf', 'er', 'ett', 'rftt'] } },
    { label: 'Contradiction', input: { words: ['z', 'x', 'z'] } },
    { label: 'Bad prefix', input: { words: ['abc', 'ab'] } },
  ],
  visualize(input) {
    const words = input?.words
    if (!Array.isArray(words) || words.length < 1 || words.length > 8 || !words.every((w) => typeof w === 'string' && /^[a-z]{1,6}$/.test(w)))
      throw new Error('"words" must be 1–8 lowercase words of up to 6 letters')
    const { frames, push } = recorder()
    const adj = new Map<string, Set<string>>()
    words.forEach((w: string) => w.split('').forEach((c) => { if (!adj.has(c)) adj.set(c, new Set()) }))
    const letters = [...adj.keys()]
    if (letters.length > 9) throw new Error('use at most 9 distinct letters so the graph stays readable')
    const indeg = new Map(letters.map((c) => [c, 0]))
    const edges: [string, string][] = []
    const tones: Record<string, Tone> = {}
    const et: Record<string, Tone> = {}
    let q: string[] = []
    const order: string[] = []
    const snap = (note: string, line: number, pair?: number) =>
      push({
        note, line,
        graphs: [{ label: 'letter graph (x → y means x comes first)', nodes: letters, edges, directed: true, tones, edgeTones: et, badges: Object.fromEntries(letters.map((c) => [c, `in ${indeg.get(c)}`])) }],
        aux: [{ kind: 'list', label: 'words (in alien order)', items: words, hot: pair !== undefined ? [pair, pair + 1] : [] }, { kind: 'list', label: 'q', items: q }, { kind: 'list', label: 'order', items: order }],
      })
    snap('Every letter is a node. Compare neighbouring words to discover edges.', 5)
    for (let i = 0; i + 1 < words.length; i++) {
      const a: string = words[i], b: string = words[i + 1]
      let found = false
      for (let k = 0; k < Math.min(a.length, b.length); k++) {
        if (a[k] !== b[k]) {
          const x = a[k], y = b[k]
          found = true
          if (!adj.get(x)!.has(y)) {
            adj.get(x)!.add(y); edges.push([x, y]); indeg.set(y, indeg.get(y)! + 1)
            snap(`"${a}" vs "${b}": the first difference is at position ${k}: '${x}' before '${y}'. Add edge ${x} → ${y}.`, 11, i)
          } else snap(`"${a}" vs "${b}": '${x}' before '${y}', which we already knew.`, 12, i)
          break
        }
      }
      if (!found && a.length > b.length) {
        snap(`"${a}" comes before its own prefix "${b}". That is impossible in any order, so return "".`, 15, i)
        frames[frames.length - 1].vars = { result: '""' }
        return frames
      }
      if (!found) snap(`"${a}" is a prefix of "${b}": no information.`, 13, i)
    }
    q = letters.filter((c) => indeg.get(c) === 0)
    q.forEach((c) => (tones[c] = 'compare'))
    snap(`Topological sort. Letters with nothing before them: ${q.join(', ') || 'none'}.`, 16)
    while (q.length) {
      const c = q.shift()!
      order.push(c)
      tones[c] = 'found'
      snap(`Output '${c}'.`, 20)
      for (const d of adj.get(c)!) {
        indeg.set(d, indeg.get(d)! - 1)
        et[`${c}-${d}`] = 'muted'
        if (indeg.get(d) === 0) { q.push(d); tones[d] = 'compare'; snap(`'${d}' has nothing left before it. Queue it.`, 24) }
      }
    }
    const ok = order.length === letters.length
    if (!ok) letters.forEach((c) => { if (tones[c] !== 'found') tones[c] = 'bad' })
    snap(ok ? `Order: "${order.join('')}".` : 'Some letters are stuck in a cycle: the rules contradict each other. Return "".', 25)
    frames[frames.length - 1].vars = { result: ok ? `"${order.join('')}"` : '""' }
    return frames
  },
}
