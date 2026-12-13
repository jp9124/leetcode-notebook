import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const plusOne: Problem = {
  id: 66,
  slug: 'plus-one',
  title: 'Plus One',
  difficulty: 'Easy',
  category: 'Math & Geometry',
  prompt: 'A non-negative integer is given as a list of digits, most significant first. Add one and return the new digit list.',
  intuition: 'Work like hand addition, from the right. A digit below 9 just increases by one and you are done. A 9 becomes 0 and the carry moves left. If every digit was 9, prepend a 1.',
  steps: ['From the last digit: if < 9, add 1 and return.', 'Otherwise set it to 0 and continue.', 'All 9s → [1] + digits.'],
  time: 'O(n)',
  space: 'O(1), apart from the all-9s case',
  concepts: ['enumerate'],
  code: `def plusOne(digits):
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0                  # 9 + 1 → 0, carry 1
    return [1] + digits`,
  examples: [{ label: '1 2 3', input: { digits: [1, 2, 3] } }, { label: '1 2 9 9', input: { digits: [1, 2, 9, 9] } }, { label: '9 9 9', input: { digits: [9, 9, 9] } }],
  visualize(input) {
    const d = numArray(input, 'digits', 1, 12)
    if (d.some((x) => x < 0 || x > 9)) throw new Error('digits must be 0..9')
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number, i?: number, arr = d) => push({ note, line, array: { values: arr, tones: { ...tones }, pointers: i !== undefined ? { i } : {} } })
    snap('Add 1 at the last digit.', 2)
    for (let i = d.length - 1; i >= 0; i--) {
      if (d[i] < 9) { d[i]++; tones[i] = 'found'; snap(`${d[i] - 1} + 1 = ${d[i]}, no carry. Done.`, 5, i); frames[frames.length - 1].vars = { result: `[${d.join(', ')}]` }; return frames }
      d[i] = 0; tones[i] = 'compare'
      snap('9 + 1 = 10: write 0 and carry 1 to the left.', 6, i)
    }
    const out = [1, ...d]
    snap('Every digit was 9: put a 1 in front.', 7, undefined, out)
    frames[frames.length - 1].array!.tones = { 0: 'found' }
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
