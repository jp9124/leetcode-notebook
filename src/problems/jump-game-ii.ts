import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const jump: Problem = {
  id: 45,
  slug: 'jump-game-ii',
  title: 'Jump Game II',
  difficulty: 'Medium',
  category: 'Greedy',
  prompt: '`nums[i]` is the maximum jump length from index i. The last index is guaranteed reachable. Return the minimum number of jumps to get there.',
  intuition: 'Think of it as a BFS in which each "level" is a contiguous window: every index reachable with j jumps. While scanning the current window, track `far`, the farthest index any of them can reach. When the scan reaches the end of the window, you must take another jump, and the next window ends at `far`.',
  steps: ['jumps = end = far = 0.', 'For i in 0..n−2: far = max(far, i + nums[i]).', 'If i == end: jumps += 1, end = far.', 'Return jumps.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy', 'bfs'],
  pitfalls: ['Stop before the last index. Reaching it does not need another jump.'],
  code: `def jump(nums):
    jumps = end = far = 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])    # farthest reachable with one more jump
        if i == end:                   # the current jump's range is used up
            jumps += 1
            end = far
    return jumps`,
  examples: [{ label: 'Classic', input: { nums: [2, 3, 1, 1, 4] } }, { label: 'Longer', input: { nums: [2, 1, 3, 1, 1, 2, 1, 4, 1] } }],
  visualize(input) {
    const nums = numArray(input, 'nums', 1, 14)
    if (nums.some((x) => x < 0)) throw new Error('nums must be non-negative')
    let jumps = 0, end = 0, far = 0, start = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number) => push({ note, line, array: { values: nums, window: [start, Math.min(end, nums.length - 1)], pointers: { ...(i !== undefined ? { i } : {}), far: Math.min(far, nums.length - 1) }, tones: i !== undefined ? { [i]: 'active' as Tone } : {} }, vars: { jumps, end, far } })
    snap('Window = what the current number of jumps can reach. At first that is just index 0.', 2)
    for (let i = 0; i < nums.length - 1; i++) {
      far = Math.max(far, i + nums[i])
      if (i === end) {
        if (far <= i) { snap(`Stuck at ${i}: the end can't be reached.`, 5, i); frames[frames.length - 1].vars = { result: -1 }; return frames }
        jumps++; start = end + 1; end = far
        snap(`i = ${i} is the end of the window, so jump again (#${jumps}). The new window ends at far = ${far}.`, 7, i)
      } else snap(`From ${i} you could reach ${i + nums[i]}. far = ${far}.`, 4, i)
    }
    snap(`Minimum jumps = ${jumps}.`, 8)
    frames[frames.length - 1].vars = { result: jumps }
    return frames
  },
}
