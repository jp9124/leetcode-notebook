import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const evalRPN: Problem = {
  id: 150,
  slug: 'evaluate-reverse-polish-notation',
  title: 'Evaluate Reverse Polish Notation',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Evaluate an arithmetic expression given in Reverse Polish Notation (operators come after their operands), e.g. ["2","1","+","3","*"] = (2 + 1) × 3. Division truncates toward zero.',
  intuition: 'In RPN an operator always applies to the two most recent values. A stack keeps them in exactly that order. Numbers are pushed; an operator pops two, combines them, and pushes the result.',
  steps: ['Number → push it.', 'Operator → pop b, then pop a. Push a ⊕ b.', 'The single value left on the stack is the answer.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['stack'],
  pitfalls: ['Order matters for − and ÷: the first value popped is the right operand.', 'Python\'s // floors (−7 // 2 = −4). Use int(a / b) to truncate toward zero.'],
  code: `def evalRPN(tokens):
    stack = []
    for t in tokens:
        if t in '+-*/':
            b, a = stack.pop(), stack.pop()
            if t == '+': stack.append(a + b)
            elif t == '-': stack.append(a - b)
            elif t == '*': stack.append(a * b)
            else: stack.append(int(a / b))   # truncate toward zero
        else:
            stack.append(int(t))
    return stack[0]`,
  examples: [
    { label: '(2+1)×3', input: { tokens: ['2', '1', '+', '3', '*'] } },
    { label: 'Division', input: { tokens: ['4', '13', '5', '/', '+'] } },
    { label: 'Long', input: { tokens: ['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+'] } },
  ],
  visualize(input) {
    const tokens = input?.tokens
    if (!Array.isArray(tokens) || tokens.length < 1 || tokens.length > 14 || !tokens.every((t) => typeof t === 'string' && /^(-?\d{1,4}|[+\-*/])$/.test(t))) throw new Error('"tokens" must be 1–14 strings: integers or + - * /')
    const { frames, push } = recorder()
    const st: number[] = []
    const snap = (note: string, line: number, i: number, hot?: 'push' | 'pop') => push({ note, line, array: { values: tokens, pointers: { t: i }, tones: { [i]: 'active', ...Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'muted'])) } }, aux: [{ kind: 'stack', label: 'stack', items: st.map(String), hot }] })
    tokens.forEach((t: string, i: number) => {
      if (['+', '-', '*', '/'].includes(t)) {
        if (st.length < 2) throw new Error('not a valid RPN expression')
        const b = st.pop()!, a = st.pop()!
        const v = t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b)
        st.push(v)
        snap(`'${t}': pop ${b} and ${a}, push ${a} ${t} ${b} = ${v}.`, t === '+' ? 6 : t === '-' ? 7 : t === '*' ? 8 : 9, i, 'push')
      } else { st.push(+t); snap(`Number ${t}: push it.`, 11, i, 'push') }
    })
    if (st.length !== 1) throw new Error('not a valid RPN expression')
    snap(`Result: ${st[0]}.`, 12, tokens.length - 1)
    frames[frames.length - 1].vars = { result: st[0] }
    return frames
  },
}
