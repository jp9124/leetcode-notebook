import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'
import { adjList } from '../viz/graph'

export const canVisitAllRooms: Problem = {
  id: 841,
  slug: 'keys-and-rooms',
  title: 'Keys and Rooms',
  difficulty: 'Medium',
  category: 'Graphs - DFS',
  prompt: 'There are n locked rooms, except room 0, which is open. `rooms[i]` lists the keys found in room i, and each key opens the room with that number. Return whether you can enter every room.',
  intuition: 'Rooms are nodes and keys are directed edges. The question is whether every node can be reached from node 0. Run a DFS from room 0 with a stack, marking rooms as seen when their key is found, then check that every room was seen.',
  steps: ['seen = {0}, stack = [0].', 'Pop a room. For each key in it to a room not yet seen, mark that room and push it.', 'At the end, check len(seen) == number of rooms.'],
  time: 'O(rooms + keys)',
  space: 'O(rooms)',
  concepts: ['graph', 'dfs-recursion', 'hash-set'],
  pitfalls: ['Mark a room as seen when you push it, not when you pop it. Otherwise the same room can be pushed many times.'],
  code: `def canVisitAllRooms(rooms):
    seen = {0}
    stack = [0]
    while stack:
        room = stack.pop()
        for key in rooms[room]:
            if key not in seen:        # a new room unlocked
                seen.add(key)
                stack.append(key)
    return len(seen) == len(rooms)`,
  examples: [
    { label: 'All reachable', input: { rooms: [[1], [2], [3], []] } },
    { label: 'Room 2 locked', input: { rooms: [[1, 3], [3, 0, 1], [2], [0]] } },
  ],
  visualize(input) {
    const rooms = adjList(input, 'rooms', 8)
    const n = rooms.length
    if (rooms.some((r) => r.some((k) => k < 0 || k >= n))) throw new Error(`keys must be room numbers from 0 to ${n - 1}`)
    const { frames, push } = recorder()
    const seen = new Set([0]), stack = [0]
    const edges = rooms.flatMap((ks, i) => ks.filter((k) => k !== i).map((k) => [i, k] as [number, number]))
    const edgeTones: Record<string, Tone> = {}
    const graph = (cur?: number) => ({ nodes: rooms.map((_, i) => i), edges, directed: true, edgeTones: { ...edgeTones }, tones: { ...Object.fromEntries([...seen].map((i) => [String(i), 'found'])), ...(cur !== undefined ? { [String(cur)]: 'active' } : {}) } as Record<string, Tone> })
    push({ note: 'Room 0 is open. Start the search there.', line: 3, graphs: [graph(0)], aux: [{ kind: 'stack', label: 'stack', items: stack.map(String) }] })
    while (stack.length) {
      const room = stack.pop()!
      push({ note: `Enter room ${room}. It holds keys [${rooms[room].join(', ')}].`, line: 5, graphs: [graph(room)], aux: [{ kind: 'stack', label: 'stack', items: stack.map(String), hot: 'pop' }] })
      for (const k of rooms[room]) {
        if (!seen.has(k)) {
          seen.add(k); stack.push(k); edgeTones[`${room}-${k}`] = 'found'
          push({ note: `Key ${k} unlocks a new room.`, line: 8, graphs: [graph(room)], aux: [{ kind: 'stack', label: 'stack', items: stack.map(String), hot: 'push' }] })
        }
      }
    }
    const ok = seen.size === n
    const locked = rooms.map((_, i) => i).filter((i) => !seen.has(i))
    push({ note: ok ? 'Every room was reached. True.' : `Room${locked.length > 1 ? 's' : ''} ${locked.join(', ')} never got a key. False.`, line: 10, graphs: [{ ...graph(), tones: { ...graph().tones, ...Object.fromEntries(locked.map((i) => [String(i), 'bad'])) } }], vars: { result: ok ? 'True' : 'False' } })
    return frames
  },
}
