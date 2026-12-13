export function adjList(input: any, key: string, maxNodes = 8): number[][] {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.every((r) => Array.isArray(r) && r.every((x: unknown) => Number.isInteger(x))))
    throw new Error(`"${key}" must be a list of neighbour lists, e.g. [[2,4],[1,3],[2,4],[1,3]]`)
  if (v.length < 1 || v.length > maxNodes) throw new Error(`"${key}" must describe 1–${maxNodes} nodes`)
  return v
}

export function edgeList(input: any, key: string, n: number, maxEdges = 12): [number, number][] {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.every((e) => Array.isArray(e) && e.length === 2 && e.every((x: unknown) => Number.isInteger(x) && (x as number) >= 0 && (x as number) < n)))
    throw new Error(`"${key}" must be pairs of node ids from 0 to ${n - 1}`)
  if (v.length > maxEdges) throw new Error(`at most ${maxEdges} edges`)
  return v
}

export function charGrid(input: any, key: string, maxR = 6, maxC = 7): string[][] {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.length) throw new Error(`"${key}" must be a non-empty list of rows`)
  const g = v.map((row: unknown) => (typeof row === 'string' ? row.split('') : Array.isArray(row) ? row.map(String) : null))
  if (g.some((r) => !r) || g.some((r) => r!.length !== g[0]!.length)) throw new Error(`every row of "${key}" must have the same length`)
  if (g.length > maxR || g[0]!.length > maxC) throw new Error(`"${key}" can be at most ${maxR} × ${maxC}`)
  return g as string[][]
}

export function numGrid(input: any, key: string, maxR = 5, maxC = 6): number[][] {
  const v = input?.[key]
  if (!Array.isArray(v) || !v.length || !v.every((r) => Array.isArray(r) && r.length === v[0].length && r.every((x: unknown) => typeof x === 'number')))
    throw new Error(`"${key}" must be a rectangular list of number rows`)
  if (v.length > maxR || v[0].length > maxC) throw new Error(`"${key}" can be at most ${maxR} × ${maxC}`)
  return v
}

export const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const
