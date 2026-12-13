import type { Problem, Tone } from '../types'
import { numArray, recorder } from '../viz/helpers'

export const canCompleteCircuit: Problem = {
  id: 134,
  slug: 'gas-station',
  title: 'Gas Station',
  difficulty: 'Medium',
  category: 'Greedy',
  prompt: 'There are stations on a circle. You collect `gas[i]` at station i, and it costs `cost[i]` to drive to station i+1. Return the station from which you can drive all the way around, or −1. Any valid answer is unique.',
  intuition: 'If the total gas is at least the total cost, a valid start exists. To find it, drive from a candidate start. If the tank goes negative at station i, no station between the start and i can work either: each of them would arrive at i with no more fuel. So jump the start to i + 1 and reset the tank. One pass is enough.',
  steps: ['sum(gas) < sum(cost) → −1.', 'tank += gas[i] − cost[i].', 'If tank < 0: start = i + 1, tank = 0.', 'Return start.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy'],
  pitfalls: ['You don\'t need to simulate the wrap-around. The total check already guarantees it works.'],
  code: `def canCompleteCircuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:                   # can't get past i from start
            start, tank = i + 1, 0
    return start`,
  examples: [{ label: 'Classic', input: { gas: [1, 2, 3, 4, 5], cost: [3, 4, 5, 1, 2] } }, { label: 'Impossible', input: { gas: [2, 3, 4], cost: [3, 4, 3] } }],
  visualize(input) {
    const gas = numArray(input, 'gas', 1, 12), cost = numArray(input, 'cost', 1, 12)
    if (gas.length !== cost.length) throw new Error('gas and cost must be the same length')
    const net = gas.map((g, i) => g - cost[i])
    const { frames, push } = recorder()
    let tank = 0, start = 0
    const snap = (note: string, line: number, i?: number, bad = false) => push({ note, line, arrays: [{ label: 'gas', values: gas }, { label: 'cost', values: cost }, { label: 'gas − cost', values: net, window: [start, Math.min(i ?? start, net.length - 1)], pointers: { start: Math.min(start, net.length - 1) }, tones: i !== undefined ? { [i]: bad ? 'bad' as Tone : 'active' as Tone } : {} }], vars: { tank, start } })
    const tg = gas.reduce((a, b) => a + b, 0), tc = cost.reduce((a, b) => a + b, 0)
    if (tg < tc) { snap(`Total gas ${tg} < total cost ${tc}. No start can work.`, 3); frames[0].vars = { result: -1 }; return frames }
    snap(`Total gas ${tg} ≥ total cost ${tc}, so some start works. Find it in one pass.`, 4)
    for (let i = 0; i < gas.length; i++) {
      tank += net[i]
      if (tank < 0) { snap(`Tank drops to ${tank} after station ${i}. No start from ${start} to ${i} can work, so restart at ${i + 1}.`, 8, i, true); start = i + 1; tank = 0 }
      else snap(`Station ${i}: tank ${tank - net[i]} ${net[i] >= 0 ? '+' : '−'} ${Math.abs(net[i])} = ${tank}.`, 6, i)
    }
    snap(`Start at station ${start}.`, 9)
    frames[frames.length - 1].vars = { result: start }
    return frames
  },
}
