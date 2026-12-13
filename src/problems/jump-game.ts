import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const canJump: Problem = {
  id: 55,
  slug: 'jump-game',
  title: 'Jump Game',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'You start at index 0. `nums[i]` is the maximum jump length from index i. Return `true` if you can reach the last index.',
  intuition: 'You don\'t need to track which jumps you take, only the furthest index you could reach so far. Walk left to right. If you ever stand on an index beyond that reach, you are stuck. Otherwise extend the reach with i + nums[i].',
  steps: [
    'reach = 0.',
    'For each i: if i > reach, return False (this index can\'t be reached).',
    'reach = max(reach, i + nums[i]).',
    'Getting through the loop means the end is reachable.',
  ],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy', 'dynamic-programming', 'enumerate'],
  pitfalls: ['A DP or BFS over every jump works but is O(n²). The greedy reach covers everything they would find.', 'Zeros are the only way to get stuck.'],
  code: `def canJump(nums):
    reach = 0
    for i, jump in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + jump)
    return True`,
  examples: [
    { label: 'Reachable', input: { nums: [2, 3, 1, 1, 4] } },
    { label: 'Stuck on 0', input: { nums: [3, 2, 1, 0, 4] } },
    { label: 'Long jump', input: { nums: [1, 4, 0, 0, 0, 1, 0] } },
  ],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    if (nums.some((x) => !Number.isInteger(x) || x < 0)) throw new Error('jumps must be non-negative integers')
    const { frames, push } = recorder()
    let reach = 0
    const last = nums.length - 1
    const arr = (i: number, t: Tone) => ({ values: nums, window: [0, Math.min(reach, last)] as [number, number], tones: { [i]: t }, pointers: { i } })
    push({ note: 'The box shows every index reachable so far. Initially just index 0.', line: 2, array: { values: nums, window: [0, 0] }, vars: { reach } })
    for (let i = 0; i < nums.length; i++) {
      if (i > reach) {
        push({ note: `Index ${i} is past the furthest reachable index (${reach}). Stuck!`, line: 5, array: arr(i, 'bad'), vars: { i, reach } })
        push({ note: 'Return False.', line: 5, array: arr(i, 'bad'), vars: { result: 'False' } })
        return frames
      }
      const nr = Math.max(reach, i + nums[i])
      const grew = nr > reach
      reach = nr
      push({ note: grew ? `From ${i}, jumping ${nums[i]} reaches ${i + nums[i]}. reach = ${reach}.` : `From ${i} we reach at most ${i + nums[i]}, which doesn't extend the reach (${reach}).`, line: 6, array: arr(i, grew ? 'found' : 'active'), vars: { i, reach } })
    }
    push({ note: 'Every index was reachable, including the last one. Return True.', line: 7, array: { values: nums, window: [0, last], tones: { [last]: 'found' } }, vars: { result: 'True' } })
    return frames
  },
}
