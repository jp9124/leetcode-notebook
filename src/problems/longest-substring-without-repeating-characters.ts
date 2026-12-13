import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const lengthOfLongestSubstring: Problem = {
  id: 3,
  slug: 'longest-substring-without-repeating-characters',
  title: 'Longest Substring Without Repeating Characters',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Given a string `s`, return the length of the longest substring that contains no repeated characters.',
  intuition: 'Keep a window [left, right] with no repeats. Grow it one character at a time. If the new character already appears inside the window, jump `left` to just past that earlier copy. A map of each character\'s last index makes the jump O(1).',
  steps: [
    '`last` maps each character to the index where it was last seen.',
    'For each `right`: if s[right] was last seen at or after `left`, move `left` to last[ch] + 1.',
    'Record last[ch] = right and update best with the window length.',
  ],
  time: 'O(n)',
  space: 'O(min(n, alphabet))',
  concepts: ['sliding-window', 'hash-map', 'enumerate'],
  pitfalls: ['The `last[ch] >= left` check matters. A stale index from before the window must not move `left` backwards (try "abba").'],
  code: `def lengthOfLongestSubstring(s):
    last = {}  # char -> last index seen
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`,
  examples: [
    { label: 'Classic', input: { s: 'abcabcbb' } },
    { label: 'Stale index', input: { s: 'abba' } },
    { label: 'pwwkew', input: { s: 'pwwkew' } },
  ],
  visualize(input) {
    const s = text(input, 's')
    const chars = s.split('')
    const { frames, push } = recorder()
    const last: [string, number][] = []
    const map = (hot?: string) => ({ kind: 'map' as const, label: 'last  (char → index)', entries: last, hot })
    let left = 0, best = 0
    push({ note: 'Empty window, empty map.', line: 3, array: { values: chars }, aux: [map()], vars: { left, best } })
    for (let right = 0; right < chars.length; right++) {
      const ch = chars[right]
      const arr = (t: any) => ({ values: chars, window: [left, right] as [number, number], pointers: { left, right }, tones: { [right]: t } })
      push({ note: `right = ${right}, ch = '${ch}'.`, line: 4, array: arr('active'), aux: [map()], vars: { left, right, best } })
      const e = last.find(([k]) => k === ch)
      if (e && e[1] >= left) {
        push({ note: `'${ch}' is already in the window at index ${e[1]}.`, line: 5, array: { ...arr('bad'), tones: { [right]: 'bad', [e[1]]: 'bad' } }, aux: [map(ch)], vars: { left, right, best } })
        left = e[1] + 1
        push({ note: `Move left past it: left = ${left}.`, line: 6, array: arr('active'), aux: [map(ch)], vars: { left, right, best } })
      } else if (e) {
        push({ note: `'${ch}' was seen at ${e[1]}, but that's before left (${left}), so it is stale. Ignore it.`, line: 5, array: arr('active'), aux: [map(ch)], vars: { left, right, best } })
      }
      if (e) e[1] = right
      else last.push([ch, right])
      push({ note: `Record last['${ch}'] = ${right}.`, line: 7, array: arr('active'), aux: [map(ch)], vars: { left, right, best } })
      const len = right - left + 1
      if (len > best) best = len
      push({ note: `Window length ${len}${len === best ? ' (best so far)' : ''}.`, line: 8, array: arr(len === best ? 'found' : 'active'), aux: [map()], vars: { left, right, best } })
    }
    push({ note: `Longest = ${best}.`, line: 9, array: { values: chars }, aux: [map()], vars: { result: best } })
    return frames
  },
}
