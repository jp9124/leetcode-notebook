import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { DecisionTree, treeTones } from '../viz/trie'

export const combinationSum3: Problem = {
  id: 216,
  slug: 'combination-sum-iii',
  title: 'Combination Sum III',
  difficulty: 'Medium',
  category: 'Backtracking',
  prompt: 'Find all combinations of `k` distinct digits from 1 to 9 that add up to `n`. Each combination is a set, so order within it doesn\'t matter.',
  intuition: 'Choose digits in increasing order, so each set is built exactly once (1, 2, 4 but never 2, 1, 4). At each level, try every digit larger than the last one chosen. Two prunes keep the tree small. Stop once the path has k digits, whether or not the sum hit n. And because digits only increase, once a digit exceeds the remaining sum, every later one does too, so break.',
  steps: ['bt(start, remaining). If the path has k digits: record it if remaining == 0, and return either way.', 'For d from start to 9: break if d > remaining. Otherwise choose d, recurse with (d + 1, remaining − d), and un-choose it.', 'Start with bt(1, n).'],
  time: 'O(C(9, k) × k)',
  space: 'O(k) recursion',
  concepts: ['backtracking', 'recursion'],
  pitfalls: ['Pass d + 1 (not d) as the next start. Each digit can be used at most once.', 'Copy the path when recording it (`path[:]`). The list keeps changing afterwards.'],
  code: `def combinationSum3(k, n):
    res, path = [], []
    def bt(start, remaining):
        if len(path) == k:
            if remaining == 0:
                res.append(path[:])    # k digits that hit the target
            return
        for d in range(start, 10):
            if d > remaining:          # digits only grow from here
                break
            path.append(d)
            bt(d + 1, remaining - d)
            path.pop()
    bt(1, n)
    return res`,
  examples: [
    { label: 'k = 3, n = 7', input: { k: 3, n: 7 } },
    { label: 'k = 3, n = 9', input: { k: 3, n: 9 } },
    { label: 'Impossible', input: { k: 4, n: 1 } },
  ],
  visualize(input) {
    const k = integer(input, 'k', 1, 4), n = integer(input, 'n', 1, 12)
    const t = new DecisionTree(String(n))
    const { frames, push } = recorder()
    const res: string[] = [], path: number[] = [], nodePath = [0]
    const done: Record<number, Tone> = {}
    const snap = (note: string, line: number, rem: number) => push({ note, line, vars: { remaining: rem }, tries: [t.snap('decision tree (each node = the digit added)', treeTones(nodePath, done))], aux: [{ kind: 'list', label: 'path', items: path.map(String) }, { kind: 'list', label: 'res', items: res }] })
    const bt = (start: number, rem: number) => {
      const here = nodePath[nodePath.length - 1]
      if (path.length === k) {
        if (rem === 0) { res.push(`[${path.join(',')}]`); done[here] = 'found'; snap(`${k} digits summing to ${n}: record [${path.join(', ')}].`, 6, rem) }
        else { done[here] = 'bad'; snap(`${k} digits already, but ${rem} is still left over: dead end.`, 7, rem) }
        return
      }
      for (let d = start; d <= 9; d++) {
        if (d > rem) {
          if (d === start) done[here] = 'bad'
          snap(`${d} > remaining ${rem}. Every later digit is bigger too, so stop here.`, 10, rem)
          break
        }
        nodePath.push(t.branch(here, String(d))); path.push(d)
        snap(`Choose ${d}. Remaining ${rem - d}.`, 11, rem - d)
        bt(d + 1, rem - d)
        nodePath.pop(); path.pop()
      }
    }
    snap(`Pick ${k} distinct digits from 1 to 9 that sum to ${n}.`, 14, n)
    bt(1, n)
    snap(`${res.length} combination${res.length === 1 ? '' : 's'}.`, 15, 0)
    frames[frames.length - 1].vars = { result: `[${res.join(',')}]` }
    return frames
  },
}
