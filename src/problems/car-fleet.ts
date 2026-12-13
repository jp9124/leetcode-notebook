import type { Problem } from '../types'
import { integer, numArray, recorder } from '../viz/helpers'

export const carFleet: Problem = {
  id: 853,
  slug: 'car-fleet',
  title: 'Car Fleet',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Cars drive toward `target` along a one-lane road. A car that catches up with a slower car ahead can\'t pass, so they continue together as one fleet. Given each car\'s `position` and `speed`, how many fleets arrive?',
  intuition: 'Process cars from the one closest to the target backwards. Each car\'s solo arrival time is (target − position) / speed. If a car would arrive no later than the fleet directly ahead of it, it catches up and joins that fleet. If it would arrive later, it can never catch up and forms a new fleet. A stack holds the fleets\' arrival times.',
  steps: ['Sort the cars by position, closest to the target first.', 'Compute each car\'s arrival time t.', 'If t > the arrival time of the fleet ahead, it is a new fleet: push t. Otherwise it merges (do nothing).'],
  time: 'O(n log n)',
  space: 'O(n)',
  concepts: ['stack', 'sorting'],
  pitfalls: ['Once a car merges, the fleet moves at the speed of the slower car in front, so the fleet keeps the front car\'s arrival time.'],
  code: `def carFleet(target, position, speed):
    cars = sorted(zip(position, speed), reverse=True)   # closest to target first
    stack = []                                          # arrival times of fleets
    for p, s in cars:
        t = (target - p) / s
        if not stack or t > stack[-1]:
            stack.append(t)          # can't catch the fleet ahead: new fleet
    return len(stack)`,
  examples: [{ label: 'Classic', input: { target: 12, position: [10, 8, 0, 5, 3], speed: [2, 4, 1, 1, 3] } }, { label: 'All merge', input: { target: 100, position: [0, 2, 4], speed: [4, 2, 1] } }],
  visualize(input) {
    const target = integer(input, 'target', 1, 1000)
    const pos = numArray(input, 'position', 1, 8), spd = numArray(input, 'speed', 1, 8)
    if (pos.length !== spd.length || spd.some((s) => s <= 0) || pos.some((p) => p < 0 || p >= target)) throw new Error('position and speed must have equal length, 0 ≤ position < target, speed > 0')
    const cars = pos.map((p, i) => [p, spd[i]] as [number, number]).sort((a, b) => b[0] - a[0])
    const times = cars.map(([p, s]) => +((target - p) / s).toFixed(2))
    const { frames, push } = recorder()
    const st: number[] = []
    const fleet: string[] = cars.map(() => '')
    const snap = (note: string, line: number, i?: number) =>
      push({ note, line, arrays: [{ label: 'position (closest to target first)', values: cars.map((c) => c[0]), tones: i !== undefined ? { [i]: 'active' } : {} }, { label: 'arrival time', values: times, tones: i !== undefined ? { [i]: 'active' } : {} }, { label: 'fleet', values: fleet }], aux: [{ kind: 'stack', label: 'fleet arrival times', items: st.map(String) }] })
    snap('Sorted by position, closest to the target first.', 2)
    cars.forEach(([p, s], i) => {
      const t = times[i]
      if (!st.length || t > st[st.length - 1]) { st.push(t); fleet[i] = `F${st.length}`; snap(`Car at ${p} (speed ${s}) arrives at ${t}, later than the fleet ahead${st.length > 1 ? ` (${st[st.length - 2]})` : ''}. It is a new fleet.`, 7, i) }
      else { fleet[i] = `F${st.length}`; snap(`Car at ${p} would arrive at ${t} ≤ ${st[st.length - 1]}: it catches up and joins fleet F${st.length}.`, 6, i) }
    })
    snap(`${st.length} fleet${st.length === 1 ? '' : 's'} arrive.`, 8)
    frames[frames.length - 1].vars = { result: st.length }
    return frames
  },
}
