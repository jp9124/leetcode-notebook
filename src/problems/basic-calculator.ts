import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const calculate: Problem = {
  id: 224,
  slug: 'basic-calculator',
  title: 'Basic Calculator',
  difficulty: 'Hard',
  category: 'Stack',
  prompt: 'Evaluate an expression string containing non-negative integers, "+", "−", parentheses and spaces. "−" may also be unary (for example "−(2+3)"). `eval` is not allowed.',
  intuition: 'Without parentheses this would be a running sum: result += sign × num each time a number ends. A "(" starts a fresh sub-expression, so save the current (result, sign) on a stack and reset. At ")", finish the inner result and fold it back: outer + saved sign × inner. Nesting works because the stack restores each outer context in order.',
  steps: ['Digits: build num.', '+ or −: add sign × num to result, then reset num and set sign.', '(: push (result, sign), then reset both.', '): finish the inner result, pop (prev, psign), and set result = prev + psign × result.', 'At the end: result + sign × num.'],
  time: 'O(n)',
  space: 'O(depth of nesting)',
  concepts: ['stack'],
  pitfalls: ['Multi-digit numbers: accumulate num = num × 10 + digit.', 'Unary minus needs no special case: "−(" pushes sign −1, and a leading "−" adds 0 first.'],
  code: `def calculate(s):
    stack = []                         # saved (result, sign) before each '('
    result, num, sign = 0, 0, 1
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in '+-':
            result += sign * num       # close off the previous number
            num, sign = 0, 1 if ch == '+' else -1
        elif ch == '(':
            stack.append((result, sign))
            result, sign = 0, 1
        elif ch == ')':
            result += sign * num
            prev, psign = stack.pop()
            result, num = prev + psign * result, 0
    return result + sign * num`,
  examples: [
    { label: 'Simple', input: { s: ' 2-1 + 2 ' } },
    { label: 'Nested', input: { s: '(1+(4+5+2)-3)+(6+8)' } },
    { label: 'Unary minus', input: { s: '-(2+3)' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 30)
    if (!/^[\d+\-() ]+$/.test(s)) throw new Error('use only digits, + − ( ) and spaces')
    const { frames, push } = recorder()
    const stack: [number, number][] = []
    let result = 0, num = 0, sign = 1
    const chars = s.split('').map((c) => (c === ' ' ? '␣' : c))
    const snap = (note: string, line: number, i: number, tone: Tone = 'active', hot?: 'push' | 'pop') => push({ note, line, array: { values: chars, tones: { [i]: tone }, pointers: { i } }, aux: [{ kind: 'stack', label: 'saved (result, sign)', items: stack.map(([r, sg]) => `(${r}, ${sg > 0 ? '+' : '−'})`), hot }], vars: { result, num, sign } })
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]
      if (/\d/.test(ch)) { num = num * 10 + +ch; if (i + 1 >= s.length || !/\d/.test(s[i + 1])) snap(`Read the number ${num}.`, 6, i, 'compare') }
      else if (ch === '+' || ch === '-') { result += sign * num; num = 0; sign = ch === '+' ? 1 : -1; snap(`'${ch}': add the previous number. result = ${result}. The next sign is ${ch === '+' ? '+' : '−'}.`, 9, i) }
      else if (ch === '(') { stack.push([result, sign]); result = 0; sign = 1; snap('"(": save (result, sign) and start a fresh sub-expression.', 12, i, 'found', 'push') }
      else if (ch === ')') {
        result += sign * num
        const inner = result
        const [prev, ps] = stack.pop()!
        result = prev + ps * result; num = 0
        snap(`")": the inner value is ${inner}. Fold it back: ${prev} ${ps > 0 ? '+' : '−'} ${inner} = ${result}.`, 16, i, 'found', 'pop')
      }
    }
    const res = result + sign * num
    push({ note: `Add the last number: ${res}.`, line: 17, array: { values: chars }, vars: { result: res } })
    return frames
  },
}
