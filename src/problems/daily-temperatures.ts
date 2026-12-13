import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const dailyTemperatures: Problem = {
  id: 739,
  slug: 'daily-temperatures',
  title: 'Daily Temperatures',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'For each day, return how many days you must wait for a warmer temperature, or 0 if none comes.',
  intuition: 'Keep a stack of days still waiting for something warmer. Their temperatures never increase from bottom to top, because a warmer day would already have resolved them. When today is warmer than the top, today is that day\'s answer: pop it and record the gap. Keep popping while today is still warmer.',
  steps: ['For each day i: while the stack\'s top is colder than today, pop j and set ans[j] = i − j.', 'Push i. It is now waiting too.', 'Days left on the stack never get warmer, so their answer stays 0.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['monotonic-stack', 'stack'],
  pitfalls: ['Use strict <: an equal temperature is not warmer.'],
  code: `def dailyTemperatures(temperatures):
    ans = [0] * len(temperatures)
    stack = []                      # indices waiting for a warmer day
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            j = stack.pop()
            ans[j] = i - j
        stack.append(i)
    return ans`,
  examples: [{ label: 'Classic', input: { temperatures: [73, 74, 75, 71, 69, 72, 76, 73] } }, { label: 'Rising', input: { temperatures: [30, 40, 50, 60] } }],
  visualize(input) {
    const T = numArray(input, 'temperatures', 1, 12)
    const { frames, push } = recorder()
    const ans = T.map(() => 0)
    const st: number[] = []
    const snap = (note: string, line: number, i: number, extra: Record<number, Tone> = {}, hot?: number) =>
      push({ note, line, array: { values: T, bars: true, pointers: { i }, tones: { ...Object.fromEntries(st.map((s) => [s, 'compare'])), [i]: 'active', ...extra } }, aux: [{ kind: 'stack', label: 'stack (waiting days)', items: st.map((s) => `${T[s]}@${s}`) }, { kind: 'row', label: 'ans', values: ans, hot }] })
    T.forEach((t, i) => {
      while (st.length && T[st[st.length - 1]] < t) {
        const j = st.pop()!
        ans[j] = i - j
        snap(`${t} on day ${i} is warmer than ${T[j]} on day ${j}: it waited ${i - j} day${i - j > 1 ? 's' : ''}.`, 7, i, { [j]: 'found' }, j)
      }
      st.push(i)
      snap(`Day ${i} (${t}) now waits for a warmer day.`, 8, i)
    })
    frames[frames.length - 1].vars = { result: `[${ans.join(', ')}]` }
    return frames
  },
}
