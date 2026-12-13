import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { charGrid, DIRS } from '../viz/graph'
import { TrieBuilder } from '../viz/trie'

export const findWords: Problem = {
  id: 212,
  slug: 'word-search-ii',
  title: 'Word Search II',
  difficulty: 'Hard',
  category: 'Tree',
  prompt: 'Given a letter grid `board` and a list of `words`, return every word that can be traced through adjacent cells (each cell used at most once per word).',
  intuition: 'Running Word Search once per word repeats the same grid walks over and over. Put all the words in a trie instead and do a single backtracking DFS from every cell, walking the trie in step with the grid. A path continues only while it is still a prefix of some word, which prunes almost everything. When the trie node holds a word, record it.',
  steps: [
    'Build a trie of all words. Store the full word on its final node.',
    'DFS from every cell, carrying the current trie node.',
    'Stop if the cell\'s letter isn\'t a child of the current node. Otherwise step into that child.',
    'If the node has a word, record it and clear it so it isn\'t reported twice.',
    'Mark the cell, explore its neighbours, then unmark it.',
  ],
  time: 'O(R·C·4·3^(L−1)) worst case, though trie pruning makes it far faster in practice',
  space: 'O(total letters in words)',
  concepts: ['trie', 'backtracking', 'grid-dfs'],
  pitfalls: ['Clear node.word after recording it, or the same word is found again from other paths.', 'Optimisation: delete trie leaves that have been fully used, so later searches skip dead branches.'],
  code: `def findWords(board, words):
    root = TrieNode()
    for w in words:                       # build a trie of all words
        node = root
        for ch in w:
            node = node.children.setdefault(ch, TrieNode())
        node.word = w
    R, C, found = len(board), len(board[0]), []
    def dfs(r, c, node):
        ch = board[r][c]
        if ch not in node.children:
            return
        node = node.children[ch]
        if node.word:
            found.append(node.word)
            node.word = None              # report each word once
        board[r][c] = '#'
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and board[nr][nc] != '#':
                dfs(nr, nc, node)
        board[r][c] = ch
    for r in range(R):
        for c in range(C):
            dfs(r, c, root)
    return found`,
  examples: [
    { label: 'Classic', input: { board: ['oaan', 'etae', 'ihkr', 'iflv'], words: ['oath', 'pea', 'eat', 'rain'] } },
    { label: 'Small', input: { board: ['ab', 'cd'], words: ['abdc', 'acd', 'ba', 'bd'] } },
  ],
  visualize(input) {
    const b = charGrid(input, 'board', 4, 5)
    const words = input?.words
    if (!Array.isArray(words) || words.length < 1 || words.length > 6 || !words.every((w) => typeof w === 'string' && /^[a-z]{1,6}$/.test(w))) throw new Error('"words" must be 1–6 lowercase words of up to 6 letters')
    const t = new TrieBuilder()
    for (const w of words) {
      let id = 0
      for (const ch of w) id = t.child(id, ch) ?? t.add(id, ch)
      t.nodes[id].end = true
      t.nodes[id].word = w
    }
    const R = b.length, C = b[0].length
    const { frames, push } = recorder()
    const found: string[] = []
    const cells: [number, number][] = []
    const tpath: number[] = [0]
    const snap = (note: string, line: number, last: Tone = 'active') => {
      const gt: Record<string, Tone> = {}
      cells.forEach(([r, c], k) => (gt[`${r},${c}`] = k === cells.length - 1 ? last : 'compare'))
      const tt: Record<number, Tone> = Object.fromEntries(tpath.map((p) => [p, 'compare' as Tone]))
      tt[tpath[tpath.length - 1]] = last
      push({ note, line, grids: [{ label: 'board', cells: b, tones: gt }], tries: [t.snap('trie of words', tt)], aux: [{ kind: 'list', label: 'found', items: found }] })
    }
    snap('Every word goes into one trie. Now DFS from each cell, walking the trie in step.', 8)
    const dfs = (r: number, c: number, node: number) => {
      const ch = b[r][c]
      const k = t.child(node, ch)
      if (k === undefined) return
      cells.push([r, c]); tpath.push(k)
      const prefix = cells.map(([y, x]) => b[y][x]).join('')
      const w = t.nodes[k].word
      if (w) {
        found.push(w)
        t.nodes[k].word = null
        snap(`"${prefix}" is a whole word! Record it and clear it from the trie node.`, 16, 'found')
      } else snap(`"${prefix}" is still a prefix of some word. Keep going.`, 13)
      b[r][c] = '#'
      for (const [dr, dc] of DIRS) {
        const nr = r + dr, nc = c + dc
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && b[nr][nc] !== '#') dfs(nr, nc, k)
      }
      b[r][c] = ch
      cells.pop(); tpath.pop()
    }
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) dfs(r, c, 0)
    snap(`Found ${found.length}: ${found.join(', ') || 'none'}.`, 26)
    frames[frames.length - 1].vars = { result: JSON.stringify(found) }
    return frames
  },
}
