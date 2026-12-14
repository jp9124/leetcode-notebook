import type { Problem, Tone } from '../types'
import { recorder, text, wordList } from '../viz/helpers'
import { TrieBuilder } from '../viz/trie'

export const suggestedProducts: Problem = {
  id: 1268,
  slug: 'search-suggestions-system',
  title: 'Search Suggestions System',
  difficulty: 'Medium',
  category: 'Trie',
  prompt: 'After each character of `searchWord` is typed, suggest up to three products that start with the prefix typed so far, choosing the lexicographically smallest. Return the list of suggestions for every prefix.',
  intuition: 'Build a trie of the products, inserted in sorted order. Each node stores the first three words that pass through it, and because the words arrive sorted, those are the three smallest with that prefix. Typing is then a walk down the trie: one step per character, reading off that node\'s list. Once the prefix falls off the trie, every later list is empty.',
  steps: ['Sort the products.', 'Insert each word. At every node on its path, append the word to that node\'s list if it has fewer than 3.', 'Walk down by searchWord\'s characters. Each step\'s node gives a list, or [] once off the trie.'],
  time: 'O(total product length × log n) to sort and build, then O(|searchWord|) to answer',
  space: 'O(total product length)',
  concepts: ['trie', 'sorting'],
  pitfalls: ['Sort before inserting. The first 3 words to reach a node are only the smallest if the words arrive in order.', 'Once a prefix misses, don\'t stop: the answer still needs one empty list for every remaining character.'],
  code: `def suggestedProducts(products, searchWord):
    products.sort()
    root = {}
    for w in products:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
            node.setdefault('$', [])
            if len(node['$']) < 3:      # sorted order: the first 3 are the smallest
                node['$'].append(w)
    out, node = [], root
    for ch in searchWord:
        node = node.get(ch, {})         # {} once the prefix falls off the trie
        out.append(node.get('$', []))
    return out`,
  examples: [
    { label: 'mouse', input: { products: ['mobile', 'mouse', 'moneypot', 'monitor', 'mousepad'], searchWord: 'mouse' } },
    { label: 'bags', input: { products: ['bags', 'baggage', 'banner', 'box', 'cloths'], searchWord: 'bags' } },
    { label: 'No match', input: { products: ['havana'], searchWord: 'tatiana' } },
  ],
  visualize(input) {
    const products = wordList(input, 'products', 1, 6, 8)
    const sw = text(input, 'searchWord', 1, 8)
    if (!/^[a-z]+$/.test(sw) || products.some((w) => !/^[a-z]+$/.test(w))) throw new Error('use lowercase letters only')
    products.sort()
    const { frames, push } = recorder()
    const t = new TrieBuilder()
    const sugg: Record<number, string[]> = {}
    const lists = (id: number | null) => (id === null ? [] : sugg[id] ?? [])
    for (const w of products) {
      let id = 0
      const path: number[] = []
      for (const ch of w) {
        id = t.child(id, ch) ?? t.add(id, ch)
        path.push(id)
        sugg[id] ??= []
        if (sugg[id].length < 3) sugg[id].push(w)
      }
      t.nodes[id].end = true
      push({ note: `Insert "${w}". Each node on its path adds it to its list if the list has fewer than 3 words.`, line: 10, tries: [t.snap('trie (sorted inserts)', Object.fromEntries(path.map((p) => [p, 'active'])) as Record<number, Tone>)], aux: [{ kind: 'list', label: 'sorted products', items: products, hot: [products.indexOf(w)] }] })
    }
    const out: string[][] = []
    let node: number | null = 0
    const walked: number[] = []
    for (let i = 0; i < sw.length; i++) {
      const ch = sw[i]
      node = node === null ? null : t.child(node, ch) ?? null
      if (node !== null) walked.push(node)
      out.push([...lists(node)])
      const tones: Record<number, Tone> = Object.fromEntries(walked.map((p) => [p, 'compare']))
      if (node !== null) tones[node] = 'found'
      push({ note: node === null ? `"${sw.slice(0, i + 1)}" isn't in the trie, so suggest [].` : `"${sw.slice(0, i + 1)}": that node's list is [${lists(node).join(', ')}].`, line: 14, tries: [t.snap('trie', tones)], aux: [{ kind: 'list', label: `typed "${sw.slice(0, i + 1)}"`, items: lists(node) }, { kind: 'list', label: 'answers so far', items: out.map((l) => `[${l.join(', ')}]`) }] })
    }
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
