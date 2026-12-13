import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const addTwoNumbers: Problem = {
  id: 2,
  slug: 'add-two-numbers',
  title: 'Add Two Numbers',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Two non-negative numbers are stored as linked lists with their digits in reverse order (ones digit first). Return their sum as a list in the same format.',
  intuition: 'Reverse order is the convenient one: it is exactly how you add by hand, starting from the ones column. Walk both lists together, adding the two digits plus the carry. Write total % 10 and carry total // 10. Keep going while either list has digits left or a carry remains.',
  steps: ['total = carry + d1 + d2 (use 0 for a list that has run out).', 'carry, digit = divmod(total, 10). Append the digit.', 'Loop while l1, l2 or carry remain.'],
  time: 'O(max(m, n))',
  space: 'O(max(m, n)) for the result',
  concepts: ['linked-list'],
  pitfalls: ['Don\'t forget the final carry: 5 + 5 = [0, 1].'],
  code: `def addTwoNumbers(l1, l2):
    dummy = tail = ListNode()
    carry = 0
    while l1 or l2 or carry:
        total = carry + (l1.val if l1 else 0) + (l2.val if l2 else 0)
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
        l1 = l1.next if l1 else None
        l2 = l2.next if l2 else None
    return dummy.next`,
  examples: [{ label: '342 + 465', input: { l1: [2, 4, 3], l2: [5, 6, 4] } }, { label: 'Carries', input: { l1: [9, 9, 9, 9], l2: [9, 9] } }],
  visualize(input) {
    const a = numArray(input, 'l1', 1, 7), b = numArray(input, 'l2', 1, 7)
    if ([...a, ...b].some((d) => !Number.isInteger(d) || d < 0 || d > 9)) throw new Error('lists must contain digits 0–9')
    const { frames, push } = recorder()
    const out: number[] = []
    let carry = 0, i = 0
    const snap = (note: string, line: number, vars: Record<string, any> = {}) => push({
      note, line, vars: { carry, ...vars },
      chains: [
        { label: `l1 = ${[...a].reverse().join('')}`, vals: a, pointers: { l1: Math.min(i, a.length) }, tones: i < a.length ? { [i]: 'active' } : {} },
        { label: `l2 = ${[...b].reverse().join('')}`, vals: b, pointers: { l2: Math.min(i, b.length) }, tones: i < b.length ? { [i]: 'active' } : {} },
        { label: 'sum', vals: out, tones: out.length ? { [out.length - 1]: 'found' as Tone } : {} },
      ],
    })
    snap('Add column by column, ones digit first.', 3)
    while (i < a.length || i < b.length || carry) {
      const d1 = a[i] ?? 0, d2 = b[i] ?? 0
      const total = carry + d1 + d2
      snap(`${carry} (carry) + ${d1} + ${d2} = ${total}.`, 5, { total })
      carry = Math.floor(total / 10)
      out.push(total % 10)
      snap(`Write ${total % 10}, carry ${carry}.`, 7, { total })
      i++
    }
    snap(`Sum = ${[...out].reverse().join('')}.`, 11)
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
