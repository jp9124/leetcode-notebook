import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const wordBreak: Problem = {
  id: 139,
  slug: 'word-break',
  title: 'Word Break',
  difficulty: 'Medium',
  category: 'Dynamic Programming',
  prompt: 'Given a string `s` and a dictionary `wordDict`, return `true` if s can be split into a sequence of dictionary words (words may be reused).',
  intuition: 'dp[i] answers: "Can the first i characters be split into words?" The prefix s[:i] works if some earlier split point j is itself good (dp[j]) and the piece s[j:i] is a word. The empty prefix is trivially good.',
  steps: [
    'Put the words in a set for O(1) lookups.',
    'dp[0] = True.',
    'For each end i, try every split j < i: if dp[j] and s[j:i] is a word, then dp[i] = True (stop early).',
    'Answer: dp[len(s)].',
  ],
  time: 'O(n² · L): n² splits, each slice/hash up to length L',
  space: 'O(n)',
  concepts: ['dynamic-programming', 'hash-set'],
  pitfalls: ['Matching words greedily fails: "aaaaaaa" with ["aaaa", "aaa"].', 'Plain recursion without memoisation is exponential.'],
  code: `def wordBreak(s, wordDict):
    words = set(wordDict)
    dp = [False] * (len(s) + 1)
    dp[0] = True               # empty prefix
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]`,
  examples: [
    { label: 'leetcode', input: { s: 'leetcode', wordDict: ['leet', 'code'] } },
    { label: 'Reuse', input: { s: 'applepenapple', wordDict: ['apple', 'pen'] } },
    { label: 'No split', input: { s: 'catsandog', wordDict: ['cats', 'dog', 'sand', 'and', 'cat'] } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 14)
    const dict = input.wordDict
    if (!Array.isArray(dict) || !dict.every((w) => typeof w === 'string')) throw new Error('"wordDict" must be an array of strings')
    const words = new Set<string>(dict)
    const { frames, push } = recorder()
    const chars = s.split('')
    const dp: boolean[] = Array(s.length + 1).fill(false)
    dp[0] = true
    const row = (hot?: number) => ({ kind: 'row' as const, label: 'dp[i]: can s[:i] be split?', values: dp.map((v) => (v ? 'T' : 'F')), hot })
    const wset = { kind: 'set' as const, label: 'words', items: [...words] }
    push({ note: 'dp[0] = True: the empty prefix needs no words.', line: 4, array: { values: chars }, aux: [row(0), wset] })
    for (let i = 1; i <= s.length; i++) {
      for (let j = 0; j < i; j++) {
        if (!dp[j]) continue
        const piece = s.slice(j, i)
        const hit = words.has(piece)
        const tones: Record<number, Tone> = {}
        for (let k = j; k < i; k++) tones[k] = hit ? 'found' : 'compare'
        push({ note: `s[:${j}] is splittable. Is "${piece}" a word? ${hit ? 'Yes!' : 'No.'}`, line: 7, array: { values: chars, tones, window: [j, i - 1] }, aux: [row(j), { ...wset, hot: hit ? piece : undefined }], vars: { i, j } })
        if (hit) {
          dp[i] = true
          push({ note: `dp[${i}] = True: "${s.slice(0, i)}" can be split.`, line: 8, array: { values: chars, tones, window: [j, i - 1] }, aux: [row(i), wset], vars: { i, j } })
          break
        }
      }
    }
    const ans = dp[s.length]
    push({ note: ans ? 'The whole string can be split.' : 'No way to split the whole string.', line: 10, array: { values: chars }, aux: [row(s.length), wset], vars: { result: ans ? 'True' : 'False' } })
    return frames
  },
}
