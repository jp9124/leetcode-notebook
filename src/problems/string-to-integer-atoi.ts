import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const myAtoi: Problem = {
  id: 8,
  slug: 'string-to-integer-atoi',
  title: 'String to Integer (atoi)',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Parse a 32-bit signed integer from a string the way C\'s atoi does: skip leading spaces, read an optional sign, then read digits until a non-digit. Clamp the result to [−2³¹, 2³¹ − 1], and return 0 if no digits were read.',
  intuition: 'This is a small state machine with three phases (spaces, sign, digits), each a simple loop with an index. The tricky part is overflow. Python can clamp once at the end, but fixed-width languages must check before each multiply-and-add whether the next digit would go past the limit.',
  steps: ['Skip the spaces.', 'If the next character is + or −, record the sign and move on.', 'Read digits into num.', 'Apply the sign and clamp to the 32-bit range.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['enumerate'],
  pitfalls: ['Only leading spaces are skipped. "  -42" works, but "- 42" gives 0.', 'Stop at the first non-digit: "4193 with words" → 4193.', 'In C++ and Java, check for overflow before num × 10 + d.'],
  code: `def myAtoi(s):
    i, n = 0, len(s)
    while i < n and s[i] == ' ':
        i += 1
    sign = 1
    if i < n and s[i] in '+-':
        sign = -1 if s[i] == '-' else 1
        i += 1
    num = 0
    while i < n and s[i].isdigit():
        num = num * 10 + int(s[i])
        i += 1
    num *= sign
    return max(-2**31, min(2**31 - 1, num))   # clamp to 32-bit range`,
  examples: [
    { label: ' -042', input: { s: ' -042' } },
    { label: 'Words after', input: { s: '1337c0d3' } },
    { label: 'Overflow', input: { s: '-91283472332' } },
    { label: 'Words first', input: { s: 'words and 987' } },
  ],
  visualize(input) {
    const s = text(input, 's', 0, 24)
    const { frames, push } = recorder()
    const chars = s.split('').map((c) => (c === ' ' ? '␣' : c))
    let i = 0, sign = 1, num = 0
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, array: { values: chars, tones: { ...tones }, pointers: i < s.length ? { i } : {} }, vars: { sign, num } })
    while (i < s.length && s[i] === ' ') { tones[i] = 'muted'; i++ }
    snap(i ? `Skip ${i} leading space${i > 1 ? 's' : ''}.` : 'No leading spaces.', 4)
    if (i < s.length && (s[i] === '+' || s[i] === '-')) { sign = s[i] === '-' ? -1 : 1; tones[i] = 'compare'; i++; snap(`Sign: ${sign < 0 ? 'negative' : 'positive'}.`, 8) }
    while (i < s.length && /\d/.test(s[i])) { num = Math.min(num * 10 + +s[i], 2 ** 31); tones[i] = 'found'; i++; snap(`Digit ${s[i - 1]}: num = ${num === 2 ** 31 ? '≥ 2³¹' : num}.`, 12) }
    if (i < s.length) { tones[i] = 'bad'; snap(`'${s[i]}' isn't a digit, so stop reading.`, 10) }
    const res = Math.max(-(2 ** 31), Math.min(2 ** 31 - 1, sign * num)) || 0
    push({ note: sign * num !== res && num ? `${sign < 0 ? '−' : ''}${num} is out of range, so clamp to ${res}.` : `Result: ${res}.`, line: 14, array: { values: chars, tones: { ...tones } }, vars: { result: res } })
    return frames
  },
}
