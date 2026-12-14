import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

export const stockSpanner: Problem = {
  id: 901,
  slug: 'online-stock-span',
  title: 'Online Stock Span',
  difficulty: 'Medium',
  category: 'Monotonic Stack',
  prompt: 'Design a class whose method `next(price)` returns that day\'s span: the number of consecutive days, ending today, whose price was ≤ today\'s price.',
  intuition: 'Keep a stack of (price, span) with prices strictly decreasing from bottom to top. When a new price arrives, every entry on top with price ≤ today is covered by today\'s span, so pop it and add its span to today\'s, absorbing the days it already counted. Each day is pushed once and popped at most once, so the cost is O(1) amortized.',
  steps: ['span = 1 (today).', 'While the top\'s price ≤ price: span += popped span.', 'Push (price, span) and return span.'],
  time: 'O(1) amortized per call',
  space: 'O(n)',
  concepts: ['monotonic-stack', 'stack'],
  pitfalls: ['Pop on ≤, not <. Equal prices count toward the span.', 'Store the span along with the price. Popped days must still be counted.'],
  code: `class StockSpanner:
    def __init__(self):
        self.stack = []                 # (price, span), prices strictly decreasing
    def next(self, price):
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]    # absorb the smaller day's span
        self.stack.append((price, span))
        return span`,
  examples: [
    { label: 'LeetCode', input: { ops: [['next', 100], ['next', 80], ['next', 60], ['next', 70], ['next', 60], ['next', 75], ['next', 85]] } },
    { label: 'Rising', input: { ops: [['next', 31], ['next', 41], ['next', 48], ['next', 59], ['next', 79]] } },
  ],
  visualize(input) {
    const ops = input?.ops
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 10 || !ops.every((o) => Array.isArray(o) && o[0] === 'next' && Number.isInteger(o[1]) && o[1] >= 1 && o[1] <= 100000))
      throw new Error('"ops" must be 1–10 operations like ["next", 100]')
    const { frames, push } = recorder()
    const stack: [number, number][] = [], out: number[] = []
    const prices = ops.map((o: any[]) => o[1] as number)
    const snap = (note: string, line: number, i: number, hot?: 'push' | 'pop') => push({
      note, line,
      array: { label: 'prices', values: prices.slice(0, i + 1), tones: { [i]: 'active' } },
      aux: [{ kind: 'stack', label: 'stack (price, span)', items: stack.map(([p, s]) => `(${p}, ${s})`), hot }, { kind: 'list', label: 'output', items: out.map(String) }],
    })
    prices.forEach((price: number, i: number) => {
      let span = 1
      while (stack.length && stack[stack.length - 1][0] <= price) {
        const [p, s] = stack.pop()!
        span += s
        snap(`${p} ≤ ${price}: pop it and absorb its span ${s}. span = ${span}.`, 7, i, 'pop')
      }
      stack.push([price, span]); out.push(span)
      snap(`next(${price}) = ${span}. Push (${price}, ${span}).`, 9, i, 'push')
    })
    frames[frames.length - 1].vars = { result: JSON.stringify(out) }
    return frames
  },
}
