import type { Problem, Tone } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const successfulPairs: Problem = {
  id: 2300,
  slug: 'successful-pairs-of-spells-and-potions',
  title: 'Successful Pairs of Spells and Potions',
  difficulty: 'Medium',
  category: 'Binary Search',
  prompt: 'A spell and a potion form a successful pair if their product is at least `success`. For each spell, return how many potions it pairs with successfully.',
  intuition: 'Once the potions are sorted, the potions that work with a given spell form a suffix: if p works, every larger potion does too. Binary search for the first potion where spell × potion ≥ success, and the count is everything from there to the end. Sort once, then do one O(log m) search per spell.',
  steps: ['Sort the potions.', 'For each spell, binary search for the first index lo with spell × potions[lo] ≥ success.', 'That spell\'s count is m − lo.'],
  time: 'O((n + m) log m)',
  space: 'O(1) extra, apart from the sort',
  concepts: ['binary-search', 'sorting'],
  pitfalls: ['This is the lower-bound search: `hi = mid` (not mid − 1) when mid works, and hi starts at m so "no potion works" gives 0.', 'In Java and C++, spell × potion can exceed 32 bits. Use a long.'],
  code: `def successfulPairs(spells, potions, success):
    potions.sort()
    m = len(potions)
    out = []
    for s in spells:
        lo, hi = 0, m                  # find the first potion with s * p >= success
        while lo < hi:
            mid = (lo + hi) // 2
            if s * potions[mid] >= success:
                hi = mid
            else:
                lo = mid + 1
        out.append(m - lo)             # everything from lo onward works
    return out`,
  examples: [
    { label: 'LeetCode 1', input: { spells: [5, 1, 3], potions: [1, 2, 3, 4, 5], success: 7 } },
    { label: 'LeetCode 2', input: { spells: [3, 1, 2], potions: [8, 5, 8], success: 16 } },
  ],
  visualize(input) {
    const spells = numArray(input, 'spells', 1, 6), potions = numArray(input, 'potions', 1, 12)
    const success = integer(input, 'success', 1, 1e9)
    const { frames, push } = recorder()
    potions.sort((a, b) => a - b)
    const m = potions.length, out: number[] = []
    const snap = (note: string, line: number, si: number, lo: number, hi: number, mid?: number, done = false) => {
      const tones: Record<number, Tone> = {}
      potions.forEach((_, x) => { tones[x] = done ? (x >= lo ? 'found' : 'muted') : x < lo || x >= hi ? 'muted' : 'default' as Tone })
      if (mid !== undefined) tones[mid] = 'active'
      push({ note, line, arrays: [{ label: 'spells', values: spells, tones: si >= 0 ? { [si]: 'active' } : {} }, { label: 'potions (sorted)', values: potions, tones, pointers: si < 0 ? {} : { lo, ...(hi < m ? { hi } : {}), ...(mid !== undefined ? { mid } : {}) } }], aux: [{ kind: 'row', label: 'out', values: [...out] }], vars: si >= 0 ? { spell: spells[si], success } : { success } })
    }
    snap('Sort the potions. For any spell, the potions that work then form a suffix.', 2, -1, 0, m)
    spells.forEach((s, si) => {
      let lo = 0, hi = m
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2)
        if (s * potions[mid] >= success) { snap(`${s} × ${potions[mid]} = ${s * potions[mid]} ≥ ${success}: it works, so the first working potion is at mid or to its left.`, 10, si, lo, hi, mid); hi = mid }
        else { snap(`${s} × ${potions[mid]} = ${s * potions[mid]} < ${success}: too weak, so look right of mid.`, 12, si, lo, hi, mid); lo = mid + 1 }
      }
      out.push(m - lo)
      snap(`Spell ${s}: potions from index ${lo} onward work, so ${m - lo} pair${m - lo === 1 ? '' : 's'}.`, 13, si, lo, hi, undefined, true)
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
