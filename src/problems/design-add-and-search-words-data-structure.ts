import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { callStack } from '../viz/tree'
import { opsList, TrieBuilder } from '../viz/trie'

export const wordDictionary: Problem = {
  id: 211,
  slug: 'design-add-and-search-words-data-structure',
  title: 'Design Add and Search Words Data Structure',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Support `addWord(word)` and `search(word)`, where the search pattern may contain `.` meaning "any single letter".',
  intuition: 'Store the words in a trie. Searching for a normal letter follows one child. A "." can be any letter, so it branches into every child, which is a DFS. The search succeeds if any branch reaches the end of the pattern on a node marked as a word end.',
  steps: [
    'addWord: the usual trie insert.',
    'search: dfs(node, i). At the end of the pattern, return node.end.',
    'Letter: follow that child, or fail if it is missing.',
    '".": try every child; succeed if any branch does.',
  ],
  time: 'add: O(L). search: O(L) without dots, up to O(26^dots · L) with them',
  space: 'O(total characters)',
  concepts: ['trie', 'dfs-recursion', 'backtracking'],
  pitfalls: ['`any(...)` short-circuits, so it stops at the first branch that succeeds.'],
  code: `class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.end = True

    def search(self, word):
        def dfs(node, i):
            if i == len(word):
                return node.end
            ch = word[i]
            if ch == '.':
                return any(dfs(child, i + 1) for child in node.children.values())
            if ch not in node.children:
                return False
            return dfs(node.children[ch], i + 1)
        return dfs(self.root, 0)`,
  examples: [
    { label: 'Classic', input: { ops: [['addWord', 'bad'], ['addWord', 'dad'], ['addWord', 'mad'], ['search', 'pad'], ['search', 'bad'], ['search', '.ad'], ['search', 'b..']] } },
    { label: 'Backtracking', input: { ops: [['addWord', 'cab'], ['addWord', 'cot'], ['addWord', 'cut'], ['search', 'c.t'], ['search', '..b'], ['search', '.o.e']] } },
  ],
  visualize(input) {
    const ops = opsList(input, ['addWord', 'search'])
    const t = new TrieBuilder()
    const { frames, push } = recorder()
    const results: string[] = []
    const calls: string[] = []
    const snap = (note: string, line: number, path: number[] = [], last: Tone = 'active', op?: number, hot?: 'push' | 'pop') =>
      push({ note, line, tries: [t.snap('trie', { ...Object.fromEntries(path.map((p) => [p, 'compare' as Tone])), ...(path.length ? { [path[path.length - 1]]: last } : {}) }, path.length ? { node: path[path.length - 1] } : {})], aux: [{ kind: 'list', label: 'operations', items: ops.map(([o, w]) => `${o}("${w}")`), hot: op !== undefined ? [op] : [] }, callStack(calls, hot), { kind: 'list', label: 'results', items: results }] })
    ops.forEach(([op, w], oi) => {
      if (op === 'addWord') {
        if (w.includes('.')) throw new Error('addWord words cannot contain "."')
        let id = 0
        const path = [0]
        for (const ch of w) { id = t.child(id, ch) ?? t.add(id, ch); path.push(id) }
        t.nodes[id].end = true
        results.push('null')
        snap(`addWord("${w}").`, 9, path, 'found', oi)
        return
      }
      const path: number[] = []
      const dfs = (id: number, i: number): boolean => {
        path.push(id)
        calls.push(`dfs('${id ? t.nodes[id].ch : 'root'}', ${i})`)
        let ok: boolean
        if (i === w.length) {
          ok = t.nodes[id].end
          snap(ok ? `The whole pattern is matched and this node ends a word.` : `The pattern ran out, but this node doesn't end a word.`, 14, path, ok ? 'found' : 'bad', oi, 'push')
        } else if (w[i] === '.') {
          snap(`'.' matches any letter: try each child (${t.nodes[id].kids.map((k) => t.nodes[k].ch).join(', ') || 'none'}).`, 17, path, 'active', oi, 'push')
          ok = t.nodes[id].kids.some((k) => dfs(k, i + 1))
        } else {
          const k = t.child(id, w[i])
          if (k === undefined) { ok = false; snap(`No '${w[i]}' child here. This branch fails.`, 19, path, 'bad', oi, 'push') }
          else { snap(`Follow '${w[i]}'.`, 20, path, 'active', oi, 'push'); ok = dfs(k, i + 1) }
        }
        calls.pop()
        path.pop()
        return ok
      }
      const ok = dfs(0, 0)
      results.push(ok ? 'true' : 'false')
      snap(`search("${w}") → ${ok}.`, 21, [], 'active', oi)
    })
    frames[frames.length - 1].vars = { result: `[${results.join(', ')}]` }
    return frames
  },
}
