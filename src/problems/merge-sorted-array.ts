import type { ArrayState, Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'

export const mergeSortedArray: Problem = {
  id: 88,
  slug: 'merge-sorted-array',
  title: 'Merge Sorted Array',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: '`nums1` has length m + n: its first m values are sorted and the last n slots are empty (0). Merge the sorted array `nums2` into it in place.',
  intuition: 'Filling from the front would overwrite values of nums1 that haven\'t been placed yet. Fill from the back instead. The free space is at the end of nums1, so write the larger of the two last unplaced values into the last free slot. The write position k never passes i, so nothing gets overwritten before it\'s used.',
  steps: ['i = m − 1, j = n − 1, k = m + n − 1.', 'While nums2 still has values: put the larger of nums1[i] and nums2[j] into nums1[k], then move that pointer and k left.', 'Anything left in nums1 is already in place.'],
  time: 'O(m + n)',
  space: 'O(1)',
  concepts: ['two-pointers', 'sorting'],
  pitfalls: ['Loop on j ≥ 0, not i ≥ 0. Once nums2 is used up the rest of nums1 is already correct, but leftover nums2 values still have to be copied.', 'Check i ≥ 0 before reading nums1[i].'],
  code: `def merge(nums1, m, nums2, n):
    i, j, k = m - 1, n - 1, m + n - 1  # fill from the back
    while j >= 0:
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[k] = nums1[i]
            i -= 1
        else:
            nums1[k] = nums2[j]
            j -= 1
        k -= 1`,
  examples: [
    { label: 'Classic', input: { nums1: [1, 2, 3, 0, 0, 0], m: 3, nums2: [2, 5, 6], n: 3 } },
    { label: 'nums1 empty', input: { nums1: [0], m: 0, nums2: [1], n: 1 } },
    { label: 'Interleave', input: { nums1: [4, 5, 6, 0, 0, 0], m: 3, nums2: [1, 2, 3], n: 3 } },
  ],
  visualize(input) {
    const a = input?.nums1, b = input?.nums2
    if (!Array.isArray(a) || !Array.isArray(b) || a.length > 12 || ![...a, ...b].every(Number.isInteger)) throw new Error('"nums1" and "nums2" must be integer arrays')
    const m = integer(input, 'm', 0, a.length), n = integer(input, 'n', 0, b.length)
    if (m + n !== a.length || n !== b.length) throw new Error('nums1 must have length m + n, and nums2 length n')
    const nums1 = [...a] as number[], nums2 = b as number[]
    const { frames, push } = recorder()
    let i = m - 1, j = n - 1, k = m + n - 1
    const arrs = (hot?: number): ArrayState[] => {
      const t1: Record<number, Tone> = {}
      for (let x = k + 1; x < nums1.length; x++) t1[x] = 'found'
      if (hot !== undefined) t1[hot] = 'active'
      const t2: Record<number, Tone> = {}
      for (let x = j + 1; x < n; x++) t2[x] = 'muted'
      return [{ label: 'nums1', values: nums1, tones: t1, pointers: { ...(i >= 0 ? { i } : {}), ...(k >= 0 ? { k } : {}) } }, { label: 'nums2', values: nums2, tones: t2, pointers: j >= 0 ? { j } : {} }]
    }
    push({ note: 'Fill nums1 from the back, where the free slots are.', line: 2, arrays: arrs() })
    while (j >= 0) {
      if (i >= 0 && nums1[i] > nums2[j]) {
        nums1[k] = nums1[i]
        push({ note: `${nums1[i]} > ${nums2[j]}, so ${nums1[i]} goes to slot ${k}.`, line: 5, arrays: arrs(k) })
        i--
      } else {
        nums1[k] = nums2[j]
        push({ note: i >= 0 ? `${nums2[j]} ≥ ${nums1[i]}, so ${nums2[j]} goes to slot ${k}.` : `nums1 is exhausted. Copy ${nums2[j]} into slot ${k}.`, line: 8, arrays: arrs(k) })
        j--
      }
      k--
    }
    push({ note: 'nums2 is used up. Any values left in nums1 are already in place.', line: 3, arrays: arrs(), vars: { result: JSON.stringify(nums1) } })
    return frames
  },
}
