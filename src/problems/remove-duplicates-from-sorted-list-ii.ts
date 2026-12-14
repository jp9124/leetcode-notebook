import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const deleteDuplicatesII: Problem = {
  id: 82,
  slug: 'remove-duplicates-from-sorted-list-ii',
  title: 'Remove Duplicates from Sorted List II',
  difficulty: 'Medium',
  category: 'Linked List',
  prompt: 'Given a sorted linked list, delete every node whose value appears more than once, keeping only the values that are unique.',
  intuition: 'Duplicates sit in runs because the list is sorted. Keep `prev`, the last node known to be unique (starting at a dummy, since the head itself might be deleted). If head starts a run of equal values, skip to the run\'s last node and link prev past it, removing the whole run. Otherwise head is unique, so prev moves forward to it.',
  steps: ['dummy → head, prev = dummy.', 'If head.val == head.next.val: skip to the end of the run, then prev.next = head.next.', 'Otherwise prev = prev.next.', 'Advance head.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['linked-list', 'two-pointers'],
  pitfalls: ['After removing a run, don\'t move prev. The node after the run might start another run.', 'The dummy is needed because the original head might be a duplicate.'],
  code: `def deleteDuplicates(head):
    dummy = ListNode(0, head)
    prev = dummy                       # last node known to be unique
    while head:
        if head.next and head.val == head.next.val:
            while head.next and head.val == head.next.val:
                head = head.next       # skip the whole run
            prev.next = head.next
        else:
            prev = prev.next
        head = head.next
    return dummy.next`,
  examples: [
    { label: 'Two runs', input: { list: [1, 2, 3, 3, 4, 4, 5] } },
    { label: 'Head run', input: { list: [1, 1, 1, 2, 3] } },
  ],
  visualize(input) {
    const v = numArray(input, 'list', 1, 10)
    if (v.some((x, i) => i && x < v[i - 1])) throw new Error('the list must be sorted')
    const { frames, push } = recorder()
    const tones: Record<number, Tone> = {}
    const keep: number[] = []
    let i = 0
    while (i < v.length) {
      if (i + 1 < v.length && v[i] === v[i + 1]) {
        let j = i
        while (j + 1 < v.length && v[j + 1] === v[i]) j++
        for (let x = i; x <= j; x++) tones[x] = 'bad'
        push({ note: `${v[i]} appears ${j - i + 1} times. Unlink the whole run.`, line: 8, chains: [{ label: 'original', vals: v, tones: { ...tones }, pointers: { head: j } }, { label: 'kept', vals: keep.map((k) => v[k]) }] })
        i = j + 1
      } else {
        tones[i] = 'found'; keep.push(i)
        push({ note: `${v[i]} is unique. prev moves onto it.`, line: 10, chains: [{ label: 'original', vals: v, tones: { ...tones }, pointers: { head: i } }, { label: 'kept', vals: keep.map((k) => v[k]) }] })
        i++
      }
    }
    const res = keep.map((k) => v[k])
    push({ note: `Remaining: [${res.join(', ')}].`, line: 12, chains: [{ vals: res }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
