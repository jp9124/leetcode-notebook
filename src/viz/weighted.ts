/** Validates [u, v, w] triples with u, v in [lo, lo + n). */
export function weightedEdges(input: any, key: string, n: number, lo = 0, maxEdges = 12, maxW = 99): [number, number, number][] {
  const e = input?.[key]
  if (!Array.isArray(e) || e.length > maxEdges || !e.every((t) => Array.isArray(t) && t.length === 3 && t.every((x: unknown) => Number.isInteger(x)) && t[0] >= lo && t[0] < lo + n && t[1] >= lo && t[1] < lo + n && t[0] !== t[1] && t[2] >= 0 && t[2] <= maxW))
    throw new Error(`"${key}" must be up to ${maxEdges} [u, v, w] triples with nodes ${lo}..${lo + n - 1} and 0 ≤ w ≤ ${maxW}`)
  return e as [number, number, number][]
}
