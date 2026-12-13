import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const findDuplicate: Problem = {
  id: 287,
  slug: 'find-the-duplicate-number',
  title: 'Find the Duplicate Number',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: '`nums` has n + 1 integers, each in 1..n, so at least one value repeats. Find it without modifying the array and with O(1) extra space.',
  intuition: 'Treat the array as a linked list: index i points to index nums[i]. Two indices that hold the same value point to the same next node, which creates a cycle, and the duplicate value is where the cycle begins. Floyd\'s algorithm finds that entrance. First, fast and slow meet somewhere in the cycle. Then a new pointer from the start and the old slow pointer, both moving one step at a time, meet exactly at the entrance.',
  steps: ['Phase 1: slow = nums[slow], fast = nums[nums[fast]] until they meet.', 'Phase 2: slow2 = 0; step slow and slow2 one at a time until they meet.', 'The meeting point is the duplicate.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['fast-slow', 'linked-list'],
  pitfalls: ['Why phase 2 works: the distance from the start to the entrance equals the distance from the meeting point to the entrance, going around the cycle.', 'Index 0 never appears as a value, so it is a safe starting point outside the cycle.'],
  code: `def findDuplicate(nums):
    slow = fast = 0
    while True:                       # phase 1: meet inside the cycle
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow2 = 0
    while slow != slow2:              # phase 2: walk to the cycle entrance
        slow = nums[slow]
        slow2 = nums[slow2]
    return slow`,
  examples: [{ label: 'Classic', input: { nums: [1, 3, 4, 2, 2] } }, { label: 'Longer', input: { nums: [2, 5, 9, 6, 9, 3, 8, 9, 7, 1] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 2, 10)
    const n = nums.length - 1
    if (nums.some((x) => !Number.isInteger(x) || x < 1 || x > n)) throw new Error(`values must be integers in 1..${n}`)
    const { frames, push } = recorder()
    const nodes = nums.map((_, i) => i)
    const edges = nums.map((v, i) => [i, v] as [number, number])
    let slow = 0, fast = 0, slow2: number | undefined
    const snap = (note: string, line: number, meet?: number) => {
      const tones: Record<string, Tone> = { [slow]: 'compare', [fast]: 'active' }
      if (slow2 !== undefined) tones[slow2] = 'active'
      if (meet !== undefined) tones[meet] = 'found'
      push({ note, line, array: { values: nums, pointers: { slow, ...(slow2 === undefined ? { fast } : { slow2 }) } }, graphs: [{ label: 'index i → nums[i]', nodes, edges, directed: true, tones, tags: { slow, ...(slow2 === undefined ? { fast } : { slow2 }) } }] })
    }
    snap('Every index points to the index named by its value. The duplicate value has two arrows pointing into it.', 2)
    do { slow = nums[slow]; fast = nums[nums[fast]]; snap(`slow → ${slow}, fast → ${fast}.`, 5) } while (slow !== fast)
    snap(`They meet at ${slow}, inside the cycle.`, 7, slow)
    slow2 = 0
    snap('Phase 2: slow2 starts at 0. Both now move one step at a time.', 8)
    while (slow !== slow2) { slow = nums[slow]; slow2 = nums[slow2]; snap(`slow → ${slow}, slow2 → ${slow2}.`, 11) }
    snap(`They meet at ${slow}, the entrance to the cycle. That is the duplicate.`, 12, slow)
    frames[frames.length - 1].vars = { result: slow }
    return frames
  },
}
