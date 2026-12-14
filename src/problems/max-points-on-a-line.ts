import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

export const maxPoints: Problem = {
  id: 149,
  slug: 'max-points-on-a-line',
  title: 'Max Points on a Line',
  difficulty: 'Hard',
  category: 'Math',
  prompt: 'Given distinct points on a plane, return the maximum number of them that lie on one straight line.',
  intuition: 'Fix an anchor point. Every other point on a line through the anchor sits in the same direction from it. Count the points per direction in a hash map, and the largest count + 1 is the best line through that anchor. Do this for every anchor. Floating-point slopes can collide or drift, so store the direction as a reduced fraction: divide (dx, dy) by their gcd and fix the sign so opposite directions match.',
  steps: ['For each anchor i, make an empty slope map.', 'For each later point j: (dx, dy) = difference, divided by gcd(dx, dy).', 'Normalise the sign so dx > 0, or dx = 0 and dy > 0.', 'Count (dx, dy) and update best = max(best, count + 1).'],
  time: 'O(n² log C)',
  space: 'O(n)',
  concepts: ['hash-map', 'enumerate'],
  pitfalls: ['Don\'t use float slopes: 1/3 and 2/6 must be the same key, and vertical lines would divide by zero.', 'Checking only later points is enough. The best line is counted from its first point.'],
  code: `from math import gcd

def maxPoints(points):
    best = 1
    for i, (x1, y1) in enumerate(points):
        slopes = {}
        for x2, y2 in points[i + 1:]:
            dx, dy = x2 - x1, y2 - y1
            g = gcd(dx, dy)
            dx, dy = dx // g, dy // g
            if dx < 0 or (dx == 0 and dy < 0):
                dx, dy = -dx, -dy           # one sign per direction
            slopes[(dx, dy)] = slopes.get((dx, dy), 0) + 1
            best = max(best, slopes[(dx, dy)] + 1)
    return best`,
  examples: [
    { label: 'Diagonal', input: { points: [[1, 1], [2, 2], [3, 3]] } },
    { label: 'Scattered', input: { points: [[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]] } },
    { label: 'Vertical', input: { points: [[0, 0], [0, 2], [1, 1], [0, 5], [2, 2]] } },
  ],
  visualize(input) {
    const pts = input?.points
    if (!Array.isArray(pts) || pts.length < 1 || pts.length > 8 || !pts.every((p) => Array.isArray(p) && p.length === 2 && p.every((x: unknown) => Number.isInteger(x) && Math.abs(x as number) <= 100)))
      throw new Error('"points" must be 1–8 integer pairs like [[1,1],[2,2]]')
    if (new Set(pts.map((p: number[]) => p.join(','))).size !== pts.length) throw new Error('points must be distinct')
    const nodes = pts.map((p: number[]) => `(${p[0]},${p[1]})`)
    const pos = Object.fromEntries(pts.map((p: number[], i: number) => [nodes[i], [p[0], p[1]] as [number, number]]))
    const { frames, push } = recorder()
    let best = 1
    let bestEdges: [string, string][] = []
    const snap = (note: string, line: number, anchor: number, map: Map<string, number[]>, hot?: string) => {
      const tones: Record<string, Tone> = { [nodes[anchor]]: 'active' }
      const edges: [string, string][] = []
      if (hot) map.get(hot)!.forEach((j) => { tones[nodes[j]] = 'compare'; edges.push([nodes[anchor], nodes[j]]) })
      push({ note, line, graphs: [{ label: 'points', nodes, edges: edges.length ? edges : bestEdges, tones, pos }], aux: [{ kind: 'map', label: `directions from ${nodes[anchor]}`, entries: [...map].map(([key, js]) => [key, js.length]), hot }], vars: { best } })
    }
    pts.forEach(([x1, y1]: number[], i: number) => {
      const map = new Map<string, number[]>()
      let top: string | undefined
      for (let j = i + 1; j < pts.length; j++) {
        let dx = pts[j][0] - x1, dy = pts[j][1] - y1
        const g = gcd(dx, dy)
        dx /= g; dy /= g
        if (dx < 0 || (dx === 0 && dy < 0)) { dx = -dx; dy = -dy }
        const key = `(${dx},${dy})`
        if (!map.has(key)) map.set(key, [])
        map.get(key)!.push(j)
        if (map.get(key)!.length + 1 > best) { best = map.get(key)!.length + 1; bestEdges = map.get(key)!.map((jj): [string, string] => [nodes[i], nodes[jj]]) }
        if (!top || map.get(key)!.length > map.get(top)!.length) top = key
      }
      if (i < pts.length - 1) snap(`Anchor ${nodes[i]}: group the later points by reduced direction.${top ? ` The fullest direction ${top} holds ${map.get(top)!.length + 1} points with the anchor.` : ''}`, 14, i, map, top)
    })
    push({ note: `At most ${best} point${best === 1 ? '' : 's'} on one line.`, line: 15, graphs: [{ label: 'points', nodes, edges: bestEdges, pos, tones: Object.fromEntries(bestEdges.flat().map((n) => [n, 'found' as Tone])) }], vars: { result: best } })
    return frames
  },
}
