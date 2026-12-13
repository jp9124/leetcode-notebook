import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const isNStraightHand: Problem = {
  id: 846,
  slug: 'hand-of-straights',
  title: 'Hand of Straights',
  difficulty: 'Medium',
  category: 'Greedy',
  prompt: 'Can the cards be rearranged into groups of `groupSize` consecutive values?',
  intuition: 'The smallest remaining card can\'t be in the middle or at the end of a group, because nothing smaller is left. So it must start a group. If it appears n times, it starts n groups, and each of the next groupSize − 1 values must appear at least n times. Walk the distinct values in sorted order and subtract.',
  steps: ['The length isn\'t divisible by groupSize → False.', 'Count the cards.', 'For each value x in sorted order with count n > 0: take n from each of x … x + groupSize − 1.', 'Any shortfall → False.'],
  time: 'O(n log n)',
  space: 'O(n)',
  concepts: ['greedy', 'counter', 'sorting'],
  pitfalls: ['Read n before the inner loop. The loop decrements count[x] itself.'],
  code: `from collections import Counter

def isNStraightHand(hand, groupSize):
    if len(hand) % groupSize:
        return False
    count = Counter(hand)
    for x in sorted(count):
        n = count[x]
        if n:                          # x must start n groups
            for v in range(x, x + groupSize):
                if count[v] < n:
                    return False
                count[v] -= n
    return True`,
  examples: [{ label: 'Yes', input: { hand: [1, 2, 3, 6, 2, 3, 4, 7, 8], groupSize: 3 } }, { label: 'No', input: { hand: [1, 2, 3, 4, 5], groupSize: 4 } }, { label: 'Gap', input: { hand: [1, 1, 2, 2, 3, 4], groupSize: 3 } }],
  visualize(input) {
    const hand = numArray(input, 'hand', 1, 14)
    const k = integer(input, 'groupSize', 1, 6)
    const { frames, push } = recorder()
    const count = new Map<number, number>()
    hand.forEach((x) => count.set(x, (count.get(x) ?? 0) + 1))
    const keys = [...count.keys()].sort((a, b) => a - b)
    const groups: string[] = []
    const snap = (note: string, line: number, hot?: number) => push({ note, line, aux: [{ kind: 'map', label: 'count', entries: [...count].sort((a, b) => a[0] - b[0]).map(([x, c]) => [String(x), c] as [string, number]), hot: hot !== undefined ? String(hot) : undefined }, { kind: 'list', label: 'groups formed', items: [...groups] }] })
    if (hand.length % k) { snap(`${hand.length} cards don't split into groups of ${k}.`, 5); frames[0].vars = { result: 'False' }; return frames }
    snap('Count the cards and walk the values from smallest to largest.', 6)
    for (const x of keys) {
      const n = count.get(x)!
      if (!n) continue
      for (let v = x; v < x + k; v++) {
        if ((count.get(v) ?? 0) < n) { snap(`${x} starts ${n} group(s), but there ${(count.get(v) ?? 0) === 1 ? 'is' : 'are'} only ${count.get(v) ?? 0} of ${v}.`, 12, v); frames[frames.length - 1].vars = { result: 'False' }; return frames }
        count.set(v, count.get(v)! - n)
      }
      for (let g = 0; g < n; g++) groups.push(Array.from({ length: k }, (_, d) => x + d).join(','))
      snap(`${x} is the smallest left, so it starts ${n} group${n > 1 ? 's' : ''}: ${x}…${x + k - 1}.`, 13, x)
    }
    snap('Every card fits into a group.', 14)
    frames[frames.length - 1].vars = { result: 'True' }
    return frames
  },
}
