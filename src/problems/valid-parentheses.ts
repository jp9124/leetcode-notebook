import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const validParentheses: Problem = {
  id: 20,
  slug: 'valid-parentheses',
  title: 'Valid Parentheses',
  difficulty: 'Easy',
  category: 'String',
  prompt: 'Given a string `s` containing only `()[]{}`, decide whether it is valid: every opener must be closed by the same type of bracket, in the correct order.',
  intuition: 'The most recently opened bracket must be the first one closed: last in, first out. That is exactly a stack. Push openers; when a closer arrives, the top of the stack must be its matching opener.',
  steps: [
    'Map each closer to its opener: `)`→`(`, etc.',
    'Openers get pushed onto the stack.',
    'A closer needs a non-empty stack whose top is its matching opener; pop that top. Anything else means the string is invalid.',
    'At the end the stack must be empty (no unclosed openers).',
  ],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['stack', 'hash-map'],
  pitfalls: ['Don\'t forget the final empty check: "((" has no bad closer but is still invalid.', 'Check for an empty stack before peeking, as in ")".'],
  code: `def isValid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return not stack`,
  examples: [
    { label: 'Nested', input: { s: '({[]})' } },
    { label: 'Wrong order', input: { s: '([)]' } },
    { label: 'Unclosed', input: { s: '(()' } },
  ],
  visualize(input) {
    const s = text(input, 's')
    if (!/^[()[\]{}]+$/.test(s)) throw new Error('s may only contain ()[]{}')
    const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
    const chars = s.split('')
    const { frames, push } = recorder()
    const stack: string[] = []
    const st = (hot?: 'push' | 'pop') => ({ kind: 'stack' as const, label: 'stack', items: stack, hot })
    const done: Record<number, 'muted'> = {}
    push({ note: 'Empty stack. Scan left to right.', line: 3, array: { values: chars }, aux: [st()] })
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i]
      const a = (t: any) => ({ values: chars, tones: { ...done, [i]: t }, pointers: { ch: i } })
      push({ note: `Read '${ch}'.`, line: 4, array: a('active'), aux: [st()], vars: { ch } })
      if (ch in pairs) {
        push({ note: `'${ch}' is a closer, so the top of the stack must be '${pairs[ch]}'.`, line: 5, array: a('active'), aux: [st()], vars: { ch } })
        if (!stack.length || stack[stack.length - 1] !== pairs[ch]) {
          push({ note: stack.length ? `Top is '${stack[stack.length - 1]}', not '${pairs[ch]}'. Mismatch!` : 'Stack is empty: nothing to close. Invalid!', line: 6, array: a('bad'), aux: [st()], vars: { ch } })
          push({ note: 'Return False.', line: 7, array: a('bad'), aux: [st()], vars: { result: 'False' } })
          return frames
        }
        stack.pop()
        done[i] = 'muted'
        push({ note: `Matches! Pop '${pairs[ch]}'.`, line: 8, array: a('found'), aux: [st('pop')], vars: { ch } })
      } else {
        stack.push(ch)
        done[i] = 'muted'
        push({ note: `'${ch}' is an opener. Push it.`, line: 10, array: a('compare'), aux: [st('push')], vars: { ch } })
      }
    }
    push({ note: stack.length ? `${stack.length} opener(s) never closed. Return False.` : 'Stack is empty: everything matched. Return True.', line: 11, array: { values: chars, tones: done }, aux: [st()], vars: { result: stack.length ? 'False' : 'True' } })
    return frames
  },
}
