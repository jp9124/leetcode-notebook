import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

function gene(input: any, key: string): string {
  const v = input?.[key]
  if (typeof v !== 'string' || !/^[ACGT]{1,8}$/.test(v)) throw new Error(`"${key}" must be 1–8 letters from A, C, G, T`)
  return v
}

export const minMutation: Problem = {
  id: 433,
  slug: 'minimum-genetic-mutation',
  title: 'Minimum Genetic Mutation',
  difficulty: 'Medium',
  category: 'Graph BFS',
  prompt: 'A gene is an 8-character string of A, C, G, T. One mutation changes a single character, and every intermediate gene must be in the bank. Return the fewest mutations from startGene to endGene, or −1.',
  intuition: 'Genes are nodes, and two genes are connected when they differ in one position. The fewest mutations is the shortest path, so use BFS. Rather than comparing every pair of bank genes, try all 8 × 4 single-letter changes of the current gene and keep the ones that are in the bank.',
  steps: ['Put the bank in a set. If endGene isn\'t in it, return −1.', 'BFS from startGene with step count 0.', 'For each position and each letter, form the mutated gene. If it\'s in the bank and unseen, queue it with steps + 1.', 'Return the step count when endGene is popped.'],
  time: 'O(B · L · 4)',
  space: 'O(B)',
  concepts: ['bfs', 'hash-set', 'deque'],
  pitfalls: ['The start gene doesn\'t need to be in the bank, but every step after it does.'],
  code: `from collections import deque

def minMutation(startGene, endGene, bank):
    bank = set(bank)
    if endGene not in bank:
        return -1
    q = deque([(startGene, 0)])
    seen = {startGene}
    while q:
        gene, steps = q.popleft()
        if gene == endGene:
            return steps
        for i in range(len(gene)):
            for ch in 'ACGT':
                nxt = gene[:i] + ch + gene[i + 1:]
                if nxt in bank and nxt not in seen:
                    seen.add(nxt)
                    q.append((nxt, steps + 1))
    return -1`,
  examples: [
    { label: 'One step', input: { startGene: 'AACCGGTT', endGene: 'AACCGGTA', bank: ['AACCGGTA'] } },
    { label: 'Two steps', input: { startGene: 'AACCGGTT', endGene: 'AAACGGTA', bank: ['AACCGGTA', 'AACCGCTA', 'AAACGGTA'] } },
    { label: 'Detour', input: { startGene: 'AAAAACCC', endGene: 'AACCCCCC', bank: ['AAAACCCC', 'AAACCCCC', 'AACCCCCC'] } },
  ],
  visualize(input) {
    const start = gene(input, 'startGene'), end = gene(input, 'endGene')
    const raw = input?.bank
    if (!Array.isArray(raw) || raw.length > 8) throw new Error('"bank" must be a list of up to 8 genes')
    const bankList = raw.map((_: unknown, i: number) => gene(raw, String(i)))
    if (end.length !== start.length || bankList.some((g) => g.length !== start.length)) throw new Error('all genes must have the same length')
    const bank = new Set(bankList)
    const nodes = [...new Set([start, ...bankList])]
    const edges: [string, string][] = []
    nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => { if ([...a].filter((ch, k) => ch !== b[k]).length === 1) edges.push([a, b]) }))
    const { frames, push } = recorder()
    const seen = new Map<string, number>([[start, 0]])
    const snap = (note: string, line: number, cur?: string) => {
      const tones: Record<string, Tone> = {}
      seen.forEach((_, g) => (tones[g] = 'found'))
      if (!tones[end]) tones[end] = 'compare'
      if (cur) tones[cur] = 'active'
      const badges: Record<string, string> = {}
      seen.forEach((d, g) => (badges[g] = String(d)))
      push({ note, line, graphs: [{ label: 'genes one mutation apart (badge = steps)', nodes, edges, tones, badges }], vars: cur ? { gene: cur, steps: seen.get(cur)! } : {} })
    }
    let result = -1
    if (!bank.has(end)) {
      snap(`${end} isn't in the bank, so it can never be reached: −1.`, 6)
    } else {
      snap(`BFS from ${start}. Every gene after it must come from the bank.`, 8, start)
      const q = [start]
      for (let h = 0; h < q.length; h++) {
        const g = q[h]
        if (g === end) { result = seen.get(g)!; snap(`Reached ${end} after ${result} mutation${result === 1 ? '' : 's'}.`, 12, g); break }
        const fresh: string[] = []
        for (let i = 0; i < g.length; i++) for (const ch of 'ACGT') {
          const nx = g.slice(0, i) + ch + g.slice(i + 1)
          if (bank.has(nx) && !seen.has(nx)) { seen.set(nx, seen.get(g)! + 1); q.push(nx); fresh.push(nx) }
        }
        snap(fresh.length ? `From ${g}, one mutation reaches ${fresh.join(', ')}.` : `${g} leads nowhere new.`, fresh.length ? 18 : 10, g)
      }
      if (result === -1) snap(`The queue ran dry before reaching ${end}: −1.`, 19)
    }
    frames[frames.length - 1].vars = { result }
    return frames
  },
}
