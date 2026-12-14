import type { ArrayState, Problem, Tone } from '../types'
import { bitArray, integer, recorder } from '../viz/helpers'

export const canPlaceFlowers: Problem = {
  id: 605,
  slug: 'can-place-flowers',
  title: 'Can Place Flowers',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'A flowerbed is an array of 0s (empty) and 1s (planted). Flowers can\'t be planted in adjacent plots. Return whether `n` new flowers can be planted.',
  intuition: 'Scan left to right and plant in every empty plot whose neighbours are both empty, counting the edges of the bed as empty. Planting as early as possible never hurts: a flower at i only blocks i + 1, and any plan that used i + 1 instead could move that flower to i. So the greedy count is the maximum.',
  steps: ['For each plot, it is plantable if it and both neighbours are 0 (the ends count as empty).', 'If plantable, plant it (set it to 1) and decrease n.', 'Stop early once n reaches 0. Otherwise return n ≤ 0 at the end.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy'],
  pitfalls: ['Remember to actually set the plot to 1 after planting, or the next plot will think its left neighbour is still empty.', 'n can be 0, which is always possible.'],
  code: `def canPlaceFlowers(flowerbed, n):
    for i in range(len(flowerbed)):
        left = i == 0 or flowerbed[i - 1] == 0
        right = i == len(flowerbed) - 1 or flowerbed[i + 1] == 0
        if flowerbed[i] == 0 and left and right:
            flowerbed[i] = 1               # plant greedily
            n -= 1
            if n <= 0:
                return True
    return n <= 0`,
  examples: [
    { label: 'Room for 1', input: { flowerbed: [1, 0, 0, 0, 1], n: 1 } },
    { label: 'Not room for 2', input: { flowerbed: [1, 0, 0, 0, 1], n: 2 } },
    { label: 'Edges count', input: { flowerbed: [0, 0, 1, 0, 0, 0, 0], n: 3 } },
  ],
  visualize(input) {
    const bed = [...bitArray(input, 'flowerbed', 1, 14)]
    let n = integer(input, 'n', 0, 10)
    const { frames, push } = recorder()
    const planted = new Set<number>()
    const view = (i?: number, t?: Tone): ArrayState => ({
      values: bed.map((x) => (x ? '🌷' : '·')),
      tones: { ...Object.fromEntries([...planted].map((k) => [k, 'found'])), ...(i !== undefined ? { [i]: t } : {}) } as Record<number, Tone>,
      pointers: i !== undefined ? { i } : {},
    })
    if (n <= 0) { push({ note: 'n = 0: nothing to plant, so the answer is True.', line: 10, array: view(), vars: { n, result: 'True' } }); return frames }
    for (let i = 0; i < bed.length; i++) {
      const left = i === 0 || bed[i - 1] === 0, right = i === bed.length - 1 || bed[i + 1] === 0
      if (bed[i] === 0 && left && right) {
        bed[i] = 1; planted.add(i); n--
        push({ note: `Plot ${i} and both neighbours are empty, so plant here. ${n} still to plant.`, line: 6, array: view(i, 'found'), vars: { i, n } })
        if (n <= 0) { push({ note: 'All flowers planted. Return True.', line: 9, array: view(), vars: { n, result: 'True' } }); return frames }
      } else {
        const why = bed[i] ? 'is already planted' : !left ? 'has a flower on its left' : 'has a flower on its right'
        push({ note: `Plot ${i} ${why}, so skip it.`, line: 5, array: view(i, bed[i] ? 'muted' : 'bad'), vars: { i, n } })
      }
    }
    push({ note: `Reached the end with ${n} flower${n === 1 ? '' : 's'} left over. Return False.`, line: 10, array: view(), vars: { n, result: 'False' } })
    return frames
  },
}
