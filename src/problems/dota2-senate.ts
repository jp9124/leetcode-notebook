import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const predictPartyVictory: Problem = {
  id: 649,
  slug: 'dota2-senate',
  title: 'Dota2 Senate',
  difficulty: 'Medium',
  category: 'Queue',
  prompt: 'Senators from two parties, R (Radiant) and D (Dire), act in rounds in the order given. On their turn, a senator can ban one opposing senator, who then loses all future turns. The first party whose remaining senators are all of its own declares victory. With everyone playing optimally, return "Radiant" or "Dire".',
  intuition: 'The best move is always to ban the next opponent due to act, before they can ban one of yours. Keep one queue of turn indices per party. Compare the two front senators: whoever acts first bans the other and rejoins the back of their queue for the next round (index + n). The party whose queue empties loses.',
  steps: ['Put the indices of each party\'s senators in a queue.', 'Pop both fronts. The smaller index acts first and bans the other.', 'The winner requeues with index + n, which places them in the next round.', 'When one queue is empty, the other party wins.'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['deque', 'greedy'],
  pitfalls: ['Banning just any opponent isn\'t optimal. Ban the next one due to act.', 'Adding n to the index keeps the requeued senator in the correct order for the next round.'],
  code: `from collections import deque

def predictPartyVictory(senate):
    n = len(senate)
    radiant = deque(i for i, s in enumerate(senate) if s == 'R')
    dire = deque(i for i, s in enumerate(senate) if s == 'D')
    while radiant and dire:
        r, d = radiant.popleft(), dire.popleft()
        if r < d:                      # the earlier senator bans the other
            radiant.append(r + n)      # and votes again next round
        else:
            dire.append(d + n)
    return 'Radiant' if radiant else 'Dire'`,
  examples: [
    { label: 'RD', input: { senate: 'RD' } },
    { label: 'RDD', input: { senate: 'RDD' } },
    { label: 'Longer', input: { senate: 'DRRDRDRDD' } },
  ],
  visualize(input) {
    const s = text(input, 'senate', 1, 14)
    if (!/^[RD]+$/.test(s)) throw new Error('"senate" may only contain R and D')
    const n = s.length
    const { frames, push } = recorder()
    const R: number[] = [], D: number[] = []
    s.split('').forEach((c, i) => (c === 'R' ? R : D).push(i))
    const qs = () => [{ kind: 'row' as const, label: 'radiant queue', values: [...R] }, { kind: 'row' as const, label: 'dire queue', values: [...D] }]
    push({ note: 'Queue up each party\'s senators by their turn index.', line: 6, array: { values: s.split('') }, aux: qs() })
    while (R.length && D.length) {
      const r = R.shift()!, d = D.shift()!
      push({ note: `The next Radiant senator acts at ${r}, the next Dire at ${d}.`, line: 8, array: { values: s.split(''), tones: { [r % n]: 'compare', [d % n]: 'compare' } }, aux: qs() })
      if (r < d) { R.push(r + n); push({ note: `Radiant (turn ${r}) acts first, bans Dire ${d}, and rejoins the queue at ${r + n}.`, line: 10, array: { values: s.split(''), tones: { [r % n]: 'found', [d % n]: 'bad' } }, aux: qs() }) }
      else { D.push(d + n); push({ note: `Dire (turn ${d}) acts first, bans Radiant ${r}, and rejoins the queue at ${d + n}.`, line: 12, array: { values: s.split(''), tones: { [d % n]: 'found', [r % n]: 'bad' } }, aux: qs() }) }
    }
    const winner = R.length ? 'Radiant' : 'Dire'
    push({ note: `The ${winner === 'Radiant' ? 'Dire' : 'Radiant'} queue is empty. ${winner} wins.`, line: 13, array: { values: s.split('') }, aux: qs(), vars: { result: winner } })
    return frames
  },
}
