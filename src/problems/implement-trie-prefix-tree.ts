import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { opsList, TrieBuilder } from '../viz/trie'

export const trie: Problem = {
  id: 208,
  slug: 'implement-trie-prefix-tree',
  title: 'Implement Trie (Prefix Tree)',
  difficulty: 'Medium',
  category: 'Tree',
  prompt: 'Implement a Trie with `insert(word)`, `search(word)` (is this exact word stored?) and `startsWith(prefix)` (is any stored word starting with it?).',
  intuition: 'Store words as paths of characters from a shared root. Inserting walks the path and creates any missing nodes, then marks the last node as the end of a word. search and startsWith walk the same way. Both fail if a character is missing, but search also needs the final node to be marked as an end. That flag is the only difference between "app is a word" and "app is a prefix of apple".',
  steps: [
    'TrieNode: a `children` dict and an `end` flag.',
    'insert: for each character, create the child if it is missing, then step into it. Set end = True on the last node.',
    '_find(s): follow the characters. Return None if one is missing.',
    'search = found and end; startsWith = found.',
  ],
  time: 'O(L) per operation',
  space: 'O(total characters inserted)',
  concepts: ['trie', 'hash-map'],
  pitfalls: ['Without the end flag, search("app") would wrongly succeed after only inserting "apple".'],
  code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.end = True

    def search(self, word):
        node = self._find(word)
        return node is not None and node.end

    def startsWith(self, prefix):
        return self._find(prefix) is not None

    def _find(self, s):
        node = self.root
        for ch in s:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node`,
  examples: [
    { label: 'apple / app', input: { ops: [['insert', 'apple'], ['search', 'apple'], ['search', 'app'], ['startsWith', 'app'], ['insert', 'app'], ['search', 'app']] } },
    { label: 'Shared prefixes', input: { ops: [['insert', 'car'], ['insert', 'cart'], ['insert', 'care'], ['insert', 'dog'], ['startsWith', 'ca'], ['search', 'ca'], ['search', 'dot']] } },
  ],
  visualize(input) {
    const ops = opsList(input, ['insert', 'search', 'startsWith'])
    if (ops.some(([, w]) => w.includes('.'))) throw new Error('wildcards are not supported here')
    const t = new TrieBuilder()
    const { frames, push } = recorder()
    const results: string[] = []
    const snap = (note: string, line: number, path: number[] = [], last: Tone = 'active', op?: number) =>
      push({ note, line, tries: [t.snap('trie (double ring = end of word)', { ...Object.fromEntries(path.map((p) => [p, 'compare' as Tone])), ...(path.length ? { [path[path.length - 1]]: last } : {}) }, path.length ? { node: path[path.length - 1] } : {})], aux: [{ kind: 'list', label: 'operations', items: ops.map(([o, w]) => `${o}("${w}")`), hot: op !== undefined ? [op] : [] }, { kind: 'list', label: 'results', items: results }] })
    snap('An empty trie: just the root.', 8)
    ops.forEach(([op, w], oi) => {
      const path = [0]
      if (op === 'insert') {
        for (const ch of w) {
          let k = t.child(path[path.length - 1], ch)
          if (k === undefined) { k = t.add(path[path.length - 1], ch); path.push(k); snap(`insert("${w}"): '${ch}' is missing, so create it.`, 14, path, 'found', oi) }
          else { path.push(k); snap(`insert("${w}"): '${ch}' already exists (a shared prefix). Step into it.`, 15, path, 'active', oi) }
        }
        t.nodes[path[path.length - 1]].end = true
        results.push('null')
        snap(`Mark the last node as the end of "${w}".`, 16, path, 'found', oi)
        return
      }
      let ok = true
      for (const ch of w) {
        const k = t.child(path[path.length - 1], ch)
        if (k === undefined) { ok = false; snap(`${op}("${w}"): no '${ch}' child. Return None.`, 29, path, 'bad', oi); break }
        path.push(k)
        snap(`${op}("${w}"): follow '${ch}'.`, 30, path, 'active', oi)
      }
      const endNode = t.nodes[path[path.length - 1]]
      const res = op === 'search' ? ok && endNode.end : ok
      results.push(res ? 'true' : 'false')
      snap(op === 'search' ? (ok ? (endNode.end ? `The path exists and ends a word: true.` : `The path exists, but "${w}" isn't marked as a word: false.`) : 'The path breaks: false.') : ok ? `The prefix path exists: true.` : 'The prefix path breaks: false.', op === 'search' ? 20 : 23, path, res ? 'found' : 'bad', oi)
    })
    snap('All operations done.', 23)
    frames[frames.length - 1].vars = { result: `[${results.join(', ')}]` }
    return frames
  },
}
