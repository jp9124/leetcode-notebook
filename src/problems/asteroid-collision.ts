import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const asteroidCollision: Problem = {
  id: 735,
  slug: 'asteroid-collision',
  title: 'Asteroid Collision',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Each asteroid\'s absolute value is its size, and its sign is its direction (positive moves right, negative moves left). When two meet, the smaller one explodes, or both do if they\'re equal. Asteroids moving the same way never meet. Return the asteroids that are left.',
  intuition: 'A collision only happens when a left-mover (negative) meets a right-mover (positive) that came before it. The survivors so far sit on a stack. A new left-mover keeps smashing into right-movers on top of the stack until it is destroyed, it destroys them all, or it reaches a left-mover (which it never meets).',
  steps: ['For each asteroid a, assume it survives.', 'While a moves left and the stack top moves right: if the top is smaller, pop it and keep going. If they\'re equal, pop it and a dies. If the top is bigger, a dies.', 'If a survived, push it.'],
  time: 'O(n): each asteroid is pushed and popped at most once',
  space: 'O(n)',
  concepts: ['stack', 'monotonic-stack'],
  pitfalls: ['[−2, 2] never collide: the left-mover comes first and they fly apart.', 'One left-mover can destroy several right-movers in a row, which is why the check is a `while` loop.'],
  code: `def asteroidCollision(asteroids):
    stack = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and stack and stack[-1] > 0:
            if stack[-1] < -a:             # the left-mover wins and keeps going
                stack.pop()
            elif stack[-1] == -a:          # both explode
                stack.pop()
                alive = False
            else:                          # the right-mover wins
                alive = False
        if alive:
            stack.append(a)
    return stack`,
  examples: [
    { label: 'One crash', input: { asteroids: [5, 10, -5] } },
    { label: 'Equal', input: { asteroids: [8, -8] } },
    { label: 'Chain', input: { asteroids: [10, 2, -5, -11, 4] } },
  ],
  visualize(input) {
    const a = numArray(input, 'asteroids', 1, 12)
    if (a.some((x) => x === 0)) throw new Error('asteroids must be non-zero')
    const { frames, push } = recorder()
    const st: number[] = []
    const fmt = (x: number) => (x > 0 ? `${x}→` : `←${-x}`)
    a.forEach((x, i) => {
      const view = (t: Tone) => ({ values: a.map(fmt), pointers: { i }, tones: { ...Object.fromEntries(a.map((_, j) => [j, j < i ? 'muted' : 'compare'])), [i]: t } as Record<number, Tone> })
      const stack = (hot?: 'push' | 'pop') => [{ kind: 'stack' as const, label: 'survivors', items: st.map(fmt), hot }]
      let alive = true
      while (alive && x < 0 && st.length && st[st.length - 1] > 0) {
        const top = st[st.length - 1]
        if (top < -x) { st.pop(); push({ note: `${fmt(x)} hits ${fmt(top)} and wins: ${top} < ${-x}. Keep going.`, line: 7, array: view('active'), aux: stack('pop') }) }
        else if (top === -x) { st.pop(); alive = false; push({ note: `${fmt(x)} hits ${fmt(top)}: equal sizes, so both explode.`, line: 10, array: view('bad'), aux: stack('pop') }) }
        else { alive = false; push({ note: `${fmt(x)} hits ${fmt(top)} and loses: ${top} > ${-x}.`, line: 12, array: view('bad'), aux: stack() }) }
      }
      if (alive) {
        st.push(x)
        const why = x > 0 ? 'It moves right, so nothing behind it can catch it yet.' : st.length === 1 ? 'Nothing is left in its way.' : 'The top of the stack also moves left, so they never meet.'
        push({ note: `${fmt(x)} survives. ${why}`, line: 14, array: view('found'), aux: stack('push') })
      }
    })
    push({ note: `Survivors: [${st.join(', ')}].`, line: 15, array: { values: a.map(fmt) }, aux: [{ kind: 'stack', label: 'survivors', items: st.map(fmt) }], vars: { result: JSON.stringify(st) } })
    return frames
  },
}
