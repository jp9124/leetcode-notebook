import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const twitter: Problem = {
  id: 355,
  slug: 'design-twitter',
  title: 'Design Twitter',
  difficulty: 'Medium',
  category: 'Heap / Priority Queue',
  prompt: 'Design a mini Twitter: `postTweet(user, tweetId)`, `follow(a, b)`, `unfollow(a, b)`, and `getNewsFeed(user)`, which returns the 10 most recent tweet ids from the user and everyone they follow.',
  intuition: 'Give every tweet a global timestamp. A feed is the 10 most recent tweets across a few per-user lists. Only each user\'s last 10 can possibly make the cut, so gather those and let a heap (nlargest) pick the newest 10.',
  steps: ['postTweet: time += 1 and append (time, id) to that user\'s list.', 'follow / unfollow: add to / remove from a set.', 'getNewsFeed: collect the last 10 tweets of the user and each followee, then return the 10 largest timestamps.'],
  time: 'getNewsFeed: O(F · 10 · log 10) for F followees; the others are O(1)',
  space: 'O(users + tweets + follows)',
  concepts: ['design', 'heap', 'hash-map', 'hash-set'],
  pitfalls: ['A user always sees their own tweets, even without following themselves.', 'At scale you would k-way merge with a heap holding one pointer per user (as in Merge k Sorted Lists).'],
  code: `import heapq
from collections import defaultdict

class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = defaultdict(list)    # user -> [(time, tweetId)]
        self.follows = defaultdict(set)

    def postTweet(self, userId, tweetId):
        self.time += 1
        self.tweets[userId].append((self.time, tweetId))

    def getNewsFeed(self, userId):
        users = self.follows[userId] | {userId}
        feed = [t for u in users for t in self.tweets[u][-10:]]
        return [tid for _, tid in heapq.nlargest(10, feed)]

    def follow(self, followerId, followeeId):
        self.follows[followerId].add(followeeId)

    def unfollow(self, followerId, followeeId):
        self.follows[followerId].discard(followeeId)`,
  examples: [{ label: 'Classic', input: { ops: [['postTweet', 1, 5], ['getNewsFeed', 1], ['follow', 1, 2], ['postTweet', 2, 6], ['getNewsFeed', 1], ['unfollow', 1, 2], ['getNewsFeed', 1]] } }],
  visualize(input) {
    const ops = input?.ops
    const ar: Record<string, number> = { postTweet: 3, getNewsFeed: 2, follow: 3, unfollow: 3 }
    if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12 || !ops.every((o) => Array.isArray(o) && ar[o[0]] === o.length && o.slice(1).every((x: unknown) => Number.isInteger(x))))
      throw new Error('"ops" must be like ["postTweet", user, id], ["follow", a, b], ["unfollow", a, b], ["getNewsFeed", user]')
    const tweets = new Map<number, [number, number][]>()
    const follows = new Map<number, Set<number>>()
    let time = 0
    const out: string[] = []
    const users = () => [...new Set([...tweets.keys(), ...follows.keys(), ...[...follows.values()].flatMap((s) => [...s])])].sort((a, b) => a - b)
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i: number, tones: Record<string, Tone> = {}) => push({
      note, line, vars: { time },
      graphs: [{ label: 'users (arrow = follows)', nodes: users(), edges: [...follows.entries()].flatMap(([a, s]) => [...s].map((b) => [a, b] as [number, number])), directed: true, tones }],
      aux: [
        { kind: 'list', label: 'operations', items: ops.map((o: any[]) => `${o[0]}(${o.slice(1).join(', ')})`), hot: [i] },
        { kind: 'map', label: 'tweets (user → time:id)', entries: [...tweets.entries()].map(([u, l]) => [String(u), l.map(([t, id]) => `${t}:${id}`).join(' ')] as [string, string]) },
        { kind: 'list', label: 'output', items: out },
      ],
    })
    ops.forEach((o: any[], i: number) => {
      const [op, a, b] = o
      if (op === 'postTweet') { time++; tweets.set(a, [...(tweets.get(a) ?? []), [time, b]]); out.push('null'); snap(`User ${a} posts tweet ${b} at time ${time}.`, 12, i, { [a]: 'active' }) }
      else if (op === 'follow') { if (!follows.has(a)) follows.set(a, new Set()); follows.get(a)!.add(b); out.push('null'); snap(`${a} follows ${b}.`, 20, i, { [a]: 'active', [b]: 'compare' }) }
      else if (op === 'unfollow') { follows.get(a)?.delete(b); out.push('null'); snap(`${a} unfollows ${b}.`, 23, i, { [a]: 'active' }) }
      else {
        const us = new Set([...(follows.get(a) ?? []), a])
        const feed = [...us].flatMap((u) => (tweets.get(u) ?? []).slice(-10)).sort((x, y) => y[0] - x[0]).slice(0, 10)
        out.push(`[${feed.map(([, id]) => id).join(', ')}]`)
        snap(`Feed for ${a}: the newest tweets from {${[...us].join(', ')}} → [${feed.map(([, id]) => id).join(', ')}].`, 17, i, Object.fromEntries([...us].map((u) => [u, u === a ? 'active' : 'found'])))
      }
    })
    frames[frames.length - 1].vars = { result: `[${out.join(', ')}]` }
    return frames
  },
}
