import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

const PHONE: Record<string, string> = { '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl', '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz' }

export const letterCombinations: Problem = {
  id: 17,
  slug: 'letter-combinations-of-a-phone-number',
  title: 'Letter Combinations of a Phone Number',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Given a string of digits 2–9, return every letter string they could represent on a phone keypad.',
  intuition: 'Each digit is one level of the decision tree, with one branch per letter on its key. DFS down the tree, building the string as you go. Every leaf is one combination.',
  steps: ['bt(i, cur): i == len(digits) → record cur.', 'For each letter on key digits[i]: bt(i + 1, cur + letter).'],
  time: 'O(4ⁿ · n)',
  space: 'O(n)',
  concepts: ['backtracking', 'hash-map'],
  pitfalls: ['Empty input should return [], not [""].'],
  code: `def letterCombinations(digits):
    if not digits:
        return []
    phone = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
             '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}
    res = []
    def bt(i, cur):
        if i == len(digits):
            res.append(cur)
            return
        for ch in phone[digits[i]]:
            bt(i + 1, cur + ch)
    bt(0, '')
    return res`,
  examples: [{ label: '"23"', input: { digits: '23' } }, { label: '"7"', input: { digits: '7' } }],
  visualize(input) {
    const digits = text(input, 'digits', 1, 2)
    if (!/^[2-9]+$/.test(digits)) throw new Error('digits must be 2–9')
    const t = new DecisionTree('""')
    const { frames, push } = recorder()
    const res: string[] = [], nodePath = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number, i: number) => push({ note, line, tries: [t.snap('one level per digit', treeTones(nodePath, done))], array: { values: digits.split(''), tones: i < digits.length ? { [i]: 'active' } : {} }, aux: [{ kind: 'list', label: 'res', items: res }] })
    const bt = (i: number, cur: string) => {
      const here = nodePath[nodePath.length - 1]
      if (i === digits.length) { res.push(cur); done[here] = 'found'; snap(`"${cur}" is complete.`, 9, i); return }
      for (const ch of PHONE[digits[i]]) {
        nodePath.push(t.branch(here, ch))
        snap(`Digit ${digits[i]} → try '${ch}'.`, 12, i)
        bt(i + 1, cur + ch)
        nodePath.pop()
      }
    }
    bt(0, '')
    snap(`${res.length} combinations.`, 14, digits.length)
    frames[frames.length - 1].vars = { result: JSON.stringify(res) }
    return frames
  },
}
