import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const ladderLength: Problem = {
  id: 127,
  slug: 'word-ladder',
  title: 'Word Ladder',
  difficulty: 'Hard',
  category: 'Graphs',
  prompt: 'Transform `beginWord` into `endWord` by changing one letter at a time, where every intermediate word must be in `wordList`. Return the number of words in the shortest such sequence, or 0 if there is none.',
  intuition: 'Words are nodes, and two words are connected if they differ in exactly one letter. "Shortest sequence" on an unweighted graph means BFS. To find a word\'s neighbours, try all 26 letters at each position and keep the results that are in the word set. That avoids comparing every pair of words.',
  steps: ['Put wordList in a set. If endWord is missing, return 0.', 'BFS from (beginWord, 1).', 'For each position and each letter a–z, form the new word. If it is in the set and unseen, queue it with steps + 1.', 'The first time endWord is popped, return its steps.'],
  time: 'O(N · L · 26) for N words of length L',
  space: 'O(N)',
  concepts: ['bfs', 'graph', 'hash-set', 'deque'],
  pitfalls: ['Mark words as seen when you enqueue them, not when you dequeue them, or the queue fills with duplicates.', 'The count includes both beginWord and endWord.'],
  code: `from collections import deque

def ladderLength(beginWord, endWord, wordList):
    words = set(wordList)
    if endWord not in words:
        return 0
    q, seen = deque([(beginWord, 1)]), {beginWord}
    while q:
        w, steps = q.popleft()
        if w == endWord:
            return steps
        for i in range(len(w)):
            for ch in 'abcdefghijklmnopqrstuvwxyz':
                nxt = w[:i] + ch + w[i + 1:]
                if nxt in words and nxt not in seen:
                    seen.add(nxt)
                    q.append((nxt, steps + 1))
    return 0`,
  examples: [{ label: 'hit → cog', input: { beginWord: 'hit', endWord: 'cog', wordList: ['hot', 'dot', 'dog', 'lot', 'log', 'cog'] } }, { label: 'No route', input: { beginWord: 'hit', endWord: 'cog', wordList: ['hot', 'dot', 'dog', 'lot', 'log'] } }],
  visualize(input) {
    const { beginWord: b, endWord: e, wordList } = input ?? {}
    if (typeof b !== 'string' || typeof e !== 'string' || !Array.isArray(wordList) || wordList.length > 9 || ![b, e, ...wordList].every((w) => typeof w === 'string' && /^[a-z]{1,5}$/.test(w) && w.length === b.length))
      throw new Error('words must be lowercase, all the same length (≤ 5), with at most 9 in wordList')
    const words = new Set<string>(wordList)
    const nodes = [...new Set([b, ...wordList])]
    const diff1 = (x: string, y: string) => [...x].filter((c, i) => c !== y[i]).length === 1
    const edges: [string, string][] = []
    nodes.forEach((x, i) => nodes.slice(i + 1).forEach((y) => { if (diff1(x, y)) edges.push([x, y]) }))
    const { frames, push } = recorder()
    const tones: Record<string, Tone> = {}
    const badges: Record<string, string> = {}
    const q: [string, number][] = []
    const snap = (note: string, line: number, cur?: string) => push({ note, line, graphs: [{ label: 'words one letter apart are connected', nodes, edges, tones: { ...tones, ...(cur ? { [cur]: 'active' as Tone } : {}) }, badges }], aux: [{ kind: 'list', label: 'q (word, steps)', items: q.map(([w, s]) => `${w}:${s}`) }] })
    if (!words.has(e)) { snap(`"${e}" isn't in the word list, so no ladder can end there.`, 6); frames[0].vars = { result: 0 }; return frames }
    q.push([b, 1]); tones[b] = 'compare'; badges[b] = '1'
    snap(`BFS from "${b}".`, 7)
    const seen = new Set([b])
    while (q.length) {
      const [w, steps] = q.shift()!
      if (w === e) { tones[w] = 'found'; snap(`Reached "${e}" in ${steps} words.`, 11, w); frames[frames.length - 1].vars = { result: steps }; return frames }
      const found: string[] = []
      for (let i = 0; i < w.length; i++) for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
        const nx = w.slice(0, i) + ch + w.slice(i + 1)
        if (words.has(nx) && !seen.has(nx)) { seen.add(nx); q.push([nx, steps + 1]); tones[nx] = 'compare'; badges[nx] = String(steps + 1); found.push(nx) }
      }
      tones[w] = 'muted'
      snap(found.length ? `"${w}" (step ${steps}) → newly reached: ${found.join(', ')}.` : `"${w}" leads nowhere new.`, 17, w)
    }
    snap(`"${e}" is unreachable.`, 18)
    frames[frames.length - 1].vars = { result: 0 }
    return frames
  },
}
