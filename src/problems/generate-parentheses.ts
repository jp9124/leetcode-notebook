import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { DecisionTree } from '../viz/trie'

export const generateParenthesis: Problem = {
  id: 22,
  slug: 'generate-parentheses',
  title: 'Generate Parentheses',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Given `n`, generate every combination of n pairs of well-formed parentheses.',
  intuition: 'Build the string one character at a time and only make moves that can still lead to a valid result. You may add "(" while fewer than n have been opened, and ")" only while there are unclosed "(" (closed < opened). Every complete string built under those two rules is valid, so nothing has to be filtered afterwards.',
  steps: ['bt(cur, opened, closed).', 'Length 2n → record it.', 'opened < n → try adding "(".', 'closed < opened → try adding ")".'],
  time: 'O(4ⁿ / √n): the number of valid strings (the Catalan numbers)',
  space: 'O(n) recursion depth',
  concepts: ['backtracking', 'dfs-recursion'],
  pitfalls: ['Generating all 2^(2n) strings and filtering them is far slower. Prune while building.'],
  code: `def generateParenthesis(n):
    res = []
    def bt(cur, opened, closed):
        if len(cur) == 2 * n:
            res.append(cur)
            return
        if opened < n:
            bt(cur + '(', opened + 1, closed)
        if closed < opened:
            bt(cur + ')', opened, closed + 1)
    bt('', 0, 0)
    return res`,
  examples: [{ label: 'n = 3', input: { n: 3 } }, { label: 'n = 2', input: { n: 2 } }],
  visualize(input) {
    const n = integer(input, 'n', 1, 4)
    const t = new DecisionTree('""')
    const { frames, push } = recorder()
    const res: string[] = []
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number, node: number, cur: string) => push({ note, line, tries: [t.snap('decision tree (each node = the character added)', { ...tones, [node]: tones[node] === 'found' ? 'found' : 'active' }, { cur: node })], aux: [{ kind: 'list', label: 'res', items: res }], vars: { cur: `"${cur}"` } })
    const bt = (node: number, cur: string, o: number, c: number) => {
      if (cur.length === 2 * n) { res.push(cur); tones[node] = 'found'; snap(`"${cur}" is complete. Record it.`, 5, node, cur); return }
      if (o < n) { const k = t.branch(node, '('); tones[k] = 'compare'; snap(`opened ${o} < ${n}: add "(".`, 8, k, cur + '('); bt(k, cur + '(', o + 1, c) }
      if (c < o) { const k = t.branch(node, ')'); tones[k] = 'compare'; snap(`closed ${c} < opened ${o}: add ")".`, 10, k, cur + ')'); bt(k, cur + ')', o, c + 1) }
    }
    snap('Start with an empty string.', 11, 0, '')
    bt(0, '', 0, 0)
    push({ note: `${res.length} valid combinations.`, line: 12, tries: [t.snap('decision tree', tones)], aux: [{ kind: 'list', label: 'res', items: res }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
