import type { ArrayState, Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const findDifference: Problem = {
  id: 2215,
  slug: 'find-the-difference-of-two-arrays',
  title: 'Find the Difference of Two Arrays',
  difficulty: 'Easy',
  category: 'Hash Map / Set',
  prompt: 'Return two lists: the distinct numbers of `nums1` that are not in `nums2`, and the distinct numbers of `nums2` that are not in `nums1`. Any order is accepted.',
  intuition: 'Turn each array into a set. That removes duplicates and makes every membership test O(1). Then keep each set\'s elements that the other set lacks. (In Python this is just `s1 - s2`.)',
  steps: ['s1 = set(nums1), s2 = set(nums2).', 'only1 = the elements of s1 that are not in s2.', 'only2 = the elements of s2 that are not in s1.'],
  time: 'O(m + n)',
  space: 'O(m + n)',
  concepts: ['hash-set'],
  pitfalls: ['Duplicates count once: [1, 1] against [] gives [1], not [1, 1].'],
  code: `def findDifference(nums1, nums2):
    s1, s2 = set(nums1), set(nums2)
    only1 = [x for x in s1 if x not in s2]
    only2 = [x for x in s2 if x not in s1]
    return [only1, only2]`,
  examples: [
    { label: 'Classic', input: { nums1: [1, 2, 3], nums2: [2, 4, 6] } },
    { label: 'Duplicates', input: { nums1: [1, 2, 3, 3], nums2: [1, 1, 2, 2] } },
  ],
  visualize(input) {
    const a = numArray(input, 'nums1', 1, 10), b = numArray(input, 'nums2', 1, 10)
    const { frames, push } = recorder()
    const s1 = [...new Set(a)], s2 = [...new Set(b)]
    const S1 = new Set(s1), S2 = new Set(s2)
    const only1: number[] = [], only2: number[] = []
    const arrs = (h1?: number, t1?: Tone, h2?: number, t2?: Tone): ArrayState[] => [
      { label: 'set(nums1)', values: s1, tones: { ...Object.fromEntries(only1.map((x) => [s1.indexOf(x), 'found'])), ...(h1 !== undefined ? { [h1]: t1 } : {}) } as Record<number, Tone> },
      { label: 'set(nums2)', values: s2, tones: { ...Object.fromEntries(only2.map((x) => [s2.indexOf(x), 'found'])), ...(h2 !== undefined ? { [h2]: t2 } : {}) } as Record<number, Tone> },
    ]
    push({ note: 'Turn both arrays into sets. Duplicates disappear and lookups become O(1).', line: 2, arrays: arrs() })
    s1.forEach((x, i) => {
      const keep = !S2.has(x)
      if (keep) only1.push(x)
      push({ note: keep ? `${x} isn't in set(nums2), so keep it.` : `${x} is in set(nums2), so drop it.`, line: 3, arrays: arrs(i, keep ? 'found' : 'muted'), aux: [{ kind: 'row', label: 'only1', values: [...only1] }] })
    })
    s2.forEach((x, i) => {
      const keep = !S1.has(x)
      if (keep) only2.push(x)
      push({ note: keep ? `${x} isn't in set(nums1), so keep it.` : `${x} is in set(nums1), so drop it.`, line: 4, arrays: arrs(undefined, undefined, i, keep ? 'found' : 'muted'), aux: [{ kind: 'row', label: 'only1', values: [...only1] }, { kind: 'row', label: 'only2', values: [...only2] }] })
    })
    const res = [[...only1].sort((x, y) => x - y), [...only2].sort((x, y) => x - y)]
    push({ note: `Answer: [${JSON.stringify(res[0])}, ${JSON.stringify(res[1])}] (any order is accepted).`, line: 5, arrays: arrs(), vars: { result: JSON.stringify(res) } })
    return frames
  },
}
