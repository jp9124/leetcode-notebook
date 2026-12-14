import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const removeStars: Problem = {
  id: 2390,
  slug: 'removing-stars-from-a-string',
  title: 'Removing Stars From a String',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Each `*` in `s` deletes itself and the closest non-star character to its left. Return the string after all the stars are processed.',
  intuition: 'The "closest character to the left that hasn\'t been deleted yet" is exactly the top of a stack. Push letters as you meet them, and pop one for each star. Whatever is left on the stack, read bottom to top, is the answer.',
  steps: ['For each character: if it\'s a star, pop the stack. Otherwise push it.', 'Join the stack.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['stack'],
  pitfalls: ['Deleting from the middle of a string is O(n) each time, which makes the whole thing O(n²). The stack avoids that.', 'The problem guarantees every star has a letter to delete, so `pop` is always safe.'],
  code: `def removeStars(s):
    stack = []
    for ch in s:
        if ch == '*':
            stack.pop()                # a star erases the closest letter to its left
        else:
            stack.append(ch)
    return ''.join(stack)`,
  examples: [
    { label: 'Classic', input: { s: 'leet**cod*e' } },
    { label: 'All erased', input: { s: 'erase*****' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 18)
    const c = s.split('')
    const { frames, push } = recorder()
    const st: string[] = []
    c.forEach((ch, i) => {
      const tones = Object.fromEntries(c.map((_, j) => [j, j < i ? 'muted' : j === i ? (ch === '*' ? 'bad' : 'active') : 'compare'])) as Record<number, Tone>
      if (ch === '*') {
        if (!st.length) throw new Error('every * needs a letter to its left to erase')
        const gone = st.pop()
        push({ note: `A star erases the most recent letter, '${gone}'.`, line: 5, array: { values: c, pointers: { i }, tones }, aux: [{ kind: 'stack', label: 'stack', items: [...st], hot: 'pop' }] })
      } else {
        st.push(ch)
        push({ note: `A letter: push '${ch}'.`, line: 7, array: { values: c, pointers: { i }, tones }, aux: [{ kind: 'stack', label: 'stack', items: [...st], hot: 'push' }] })
      }
    })
    push({ note: `The survivors, bottom to top: "${st.join('')}".`, line: 8, array: { values: c }, aux: [{ kind: 'stack', label: 'stack', items: [...st] }], vars: { result: st.join('') } })
    return frames
  },
}
