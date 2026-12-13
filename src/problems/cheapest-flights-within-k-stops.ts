import type { Problem, Tone } from '../types'
import { integer, recorder } from '../viz/helpers'
import { weightedEdges } from '../viz/weighted'

export const findCheapestPrice: Problem = {
  id: 787,
  slug: 'cheapest-flights-within-k-stops',
  title: 'Cheapest Flights Within K Stops',
  difficulty: 'Medium',
  category: 'Advanced Graphs',
  prompt: 'Given flights `[from, to, price]`, return the cheapest price from `src` to `dst` using at most k stops, or −1 if there is no such route.',
  intuition: 'At most k stops means at most k + 1 flights. Bellman-Ford fits this well: after round i, prices[v] is the cheapest cost using at most i flights. Run exactly k + 1 rounds. Each round must read the previous round\'s prices (and write to a copy), so a single round can\'t chain two flights together.',
  steps: ['prices = [∞]·n, prices[src] = 0.', 'Repeat k + 1 times: tmp = copy of prices.', 'For each flight u→v with price w: tmp[v] = min(tmp[v], prices[u] + w).', 'prices = tmp. Return prices[dst], or −1 if it is still ∞.'],
  time: 'O(k · E)',
  space: 'O(n)',
  concepts: ['shortest-path', 'dynamic-programming', 'graph'],
  pitfalls: ['Updating prices in place lets one round use several flights, which breaks the stop limit.', 'Plain Dijkstra can discard a pricier path that has fewer stops.'],
  code: `def findCheapestPrice(n, flights, src, dst, k):
    INF = float('inf')
    prices = [INF] * n
    prices[src] = 0
    for _ in range(k + 1):             # at most k stops = k + 1 flights
        tmp = prices[:]
        for u, v, w in flights:
            if prices[u] + w < tmp[v]:
                tmp[v] = prices[u] + w
        prices = tmp
    return prices[dst] if prices[dst] < INF else -1`,
  examples: [
    { label: 'Classic', input: { n: 4, flights: [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], src: 0, dst: 3, k: 1 } },
    { label: 'k = 0', input: { n: 3, flights: [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src: 0, dst: 2, k: 0 } },
    { label: 'k = 1', input: { n: 3, flights: [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src: 0, dst: 2, k: 1 } },
  ],
  visualize(input) {
    const n = integer(input, 'n', 2, 7)
    const flights = weightedEdges(input, 'flights', n, 0, 12, 999)
    const src = integer(input, 'src', 0, n - 1), dst = integer(input, 'dst', 0, n - 1), k = integer(input, 'k', 0, 5)
    const nodes = Array.from({ length: n }, (_, i) => i)
    const edges = flights.map(([u, v]) => [u, v] as [number, number])
    const weights = Object.fromEntries(flights.map(([u, v, w]) => [`${u}-${v}`, w]))
    let prices = Array(n).fill(Infinity)
    prices[src] = 0
    const show = (p: number[]) => p.map((x) => (x === Infinity ? '∞' : x))
    const { frames, push } = recorder()
    const snap = (note: string, line: number, round: number, tmp: number[] | null, et: Record<string, Tone> = {}, hot?: number) => push({
      note, line,
      graphs: [{ nodes, edges, directed: true, weights, edgeTones: et, tones: { [src]: 'compare', [dst]: 'found' } }],
      arrays: [{ label: 'prices (last round)', values: show(prices) }, ...(tmp ? [{ label: 'tmp (this round)', values: show(tmp), tones: hot !== undefined ? { [hot]: 'active' as Tone } : {} }] : [])],
      vars: { round: `${round} / ${k + 1}` },
    })
    snap(`Zero flights: only ${src} is reachable, at cost 0.`, 4, 0, null)
    for (let r = 1; r <= k + 1; r++) {
      const tmp = [...prices]
      for (const [u, v, w] of flights) {
        if (prices[u] + w < tmp[v]) { tmp[v] = prices[u] + w; snap(`Round ${r}: ${u}→${v} gives ${v} a better price, ${prices[u]} + ${w} = ${tmp[v]}.`, 9, r, tmp, { [`${u}-${v}`]: 'active' }, v) }
      }
      prices = tmp
      snap(`After round ${r}, the prices are the cheapest using at most ${r} flight${r > 1 ? 's' : ''}.`, 10, r, null)
    }
    const res = prices[dst] === Infinity ? -1 : prices[dst]
    snap(res < 0 ? `${dst} can't be reached within ${k} stops.` : `Cheapest route to ${dst} with ≤ ${k} stops: ${res}.`, 11, k + 1, null)
    frames[frames.length - 1].vars = { result: res }
    return frames
  },
}
