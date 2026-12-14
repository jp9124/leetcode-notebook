import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const decodeString: Problem = {
  id: 394,
  slug: 'decode-string',
  title: 'Decode String',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Decode a string where `k[encoded]` means `encoded` repeated k times. Brackets can be nested, for example `3[a2[c]]` → `accaccacc`.',
  intuition: 'Brackets nest, so a stack keeps the outer context while you work on an inner part. On `[`, save the string built so far and the pending repeat count, then start fresh. On `]`, the current string is complete: pop the saved context and append the current string to it k times.',
  steps: ['Digits build up `num` (counts can have several digits).', '`[`: push (cur, num), then reset both.', '`]`: pop (prev, k) and set cur = prev + cur × k.', 'A letter: append it to cur.'],
  time: 'O(output length)',
  space: 'O(output length)',
  concepts: ['stack'],
  pitfalls: ['A count like `12[a]` has two digits, so accumulate num × 10 + digit.', 'Push the count together with the string. Each bracket needs both.'],
  code: `def decodeString(s):
    stack = []                         # (string so far, repeat count) for each open [
    cur, num = '', 0
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == '[':
            stack.append((cur, num))
            cur, num = '', 0
        elif ch == ']':
            prev, k = stack.pop()
            cur = prev + cur * k
        else:
            cur += ch
    return cur`,
  examples: [
    { label: 'Nested', input: { s: '3[a2[c]]' } },
    { label: 'Side by side', input: { s: '2[ab]3[c]d' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 18)
    if (!/^[a-z0-9[\]]+$/.test(s)) throw new Error('"s" may only contain lowercase letters, digits and brackets')
    const c = s.split('')
    const { frames, push } = recorder()
    const st: [string, number][] = []
    let cur = '', num = 0
    const snap = (note: string, line: number, i: number, hot?: 'push' | 'pop') => push({
      note, line,
      array: { values: c, pointers: { i }, tones: { ...Object.fromEntries(c.map((_, j) => [j, j < i ? 'muted' : 'compare'])), [i]: 'active' } as Record<number, Tone> },
      aux: [{ kind: 'stack', label: 'saved (prev, k)', items: st.map(([p, k]) => `("${p}", ${k})`), hot }],
      vars: { cur: `"${cur}"`, num },
    })
    c.forEach((ch, i) => {
      if (/\d/.test(ch)) { num = num * 10 + Number(ch); snap(`Digit ${ch}: the repeat count is now ${num}.`, 6, i) }
      else if (ch === '[') { st.push([cur, num]); snap(`'[': save ("${cur}", ${num}) and start a fresh inner string.`, 8, i, 'push'); cur = ''; num = 0 }
      else if (ch === ']') {
        const top = st.pop()
        if (!top) throw new Error('unbalanced brackets')
        const [prev, k] = top
        const inner = cur
        cur = prev + cur.repeat(k)
        if (cur.length > 60) throw new Error('the decoded string is too long to show')
        snap(`']': repeat "${inner}" ${k} time${k === 1 ? '' : 's'} and append it to "${prev}".`, 12, i, 'pop')
      } else { cur += ch; snap(`Letter '${ch}': append it.`, 14, i) }
    })
    if (st.length) throw new Error('unbalanced brackets')
    push({ note: `Decoded: "${cur}".`, line: 15, array: { values: c }, vars: { result: cur } })
    return frames
  },
}
