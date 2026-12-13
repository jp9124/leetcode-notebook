import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const codecStrings: Problem = {
  id: 271,
  slug: 'encode-and-decode-strings',
  title: 'Encode and Decode Strings',
  difficulty: 'Medium',
  category: 'String',
  prompt: 'Design `encode(strs)` that turns a list of strings into a single string, and `decode(s)` that recovers the original list. The strings may contain any character, including your delimiter.',
  intuition: 'Any delimiter you choose might appear inside a string, so delimiters alone are fragile. Instead, prefix every string with its length and a "#": "4#lint". The decoder reads digits up to the first "#", which gives the exact length, then takes that many characters as-is. A "#" inside the string itself is never mistaken for a separator.',
  steps: [
    'encode: for each s, write f"{len(s)}#{s}".',
    'decode: from position i, find the next "#" at j. The length is int(data[i:j]).',
    'Take data[j+1 : j+1+length], then jump i past it.',
  ],
  time: 'O(total length)',
  space: 'O(total length)',
  concepts: ['two-pointers'],
  pitfalls: ['Searching for "#" from i (not from 0) matters, and the digits before it are always the length, even when the string contains "#" or digits.'],
  code: `def encode(strs):
    return ''.join(f'{len(s)}#{s}' for s in strs)

def decode(data):
    res, i = [], 0
    while i < len(data):
        j = data.index('#', i)
        length = int(data[i:j])
        res.append(data[j + 1:j + 1 + length])
        i = j + 1 + length
    return res`,
  examples: [
    { label: 'Words', input: { strs: ['neet', 'code', 'love', 'you'] } },
    { label: 'Tricky', input: { strs: ['a#b', '', '12#'] } },
  ],
  visualize(input) {
    const strs = input?.strs
    if (!Array.isArray(strs) || strs.length < 1 || strs.length > 5 || !strs.every((w) => typeof w === 'string' && w.length <= 5)) throw new Error('"strs" must be 1–5 strings of up to 5 characters')
    const { frames, push } = recorder()
    let enc = ''
    strs.forEach((s: string, k: number) => {
      const piece = `${s.length}#${s}`
      enc += piece
      push({ note: `"${s}" becomes "${piece}": its length, '#', then the string unchanged.`, line: 2, aux: [{ kind: 'list', label: 'strs', items: strs.map((x: string) => `"${x}"`), hot: [k] }], array: { label: 'encoded', values: enc.split(''), tones: Object.fromEntries(Array.from({ length: piece.length }, (_, x) => [enc.length - piece.length + x, 'found' as Tone])) } })
    })
    const chars = enc.split('')
    const res: string[] = []
    let i = 0
    push({ note: `Encoded: "${enc}". Now decode it.`, line: 5, array: { label: 'encoded', values: chars, pointers: { i } }, aux: [{ kind: 'list', label: 'res', items: [] }] })
    while (i < enc.length) {
      const j = enc.indexOf('#', i)
      const len = parseInt(enc.slice(i, j))
      push({ note: `Digits from ${i} up to the '#' at ${j} say the length is ${len}.`, line: 8, array: { label: 'encoded', values: chars, pointers: { i, j }, tones: Object.fromEntries(Array.from({ length: j - i + 1 }, (_, x) => [i + x, 'compare' as Tone])) }, aux: [{ kind: 'list', label: 'res', items: res.map((x) => `"${x}"`) }] })
      res.push(enc.slice(j + 1, j + 1 + len))
      push({ note: `Take exactly ${len} characters: "${res[res.length - 1]}". Any '#' inside it is just data.`, line: 9, array: { label: 'encoded', values: chars, pointers: { i, j }, window: len ? [j + 1, j + len] : undefined, tones: Object.fromEntries(Array.from({ length: len }, (_, x) => [j + 1 + x, 'found' as Tone])) }, aux: [{ kind: 'list', label: 'res', items: res.map((x) => `"${x}"`) }] })
      i = j + 1 + len
    }
    push({ note: 'Decoded back to the original list.', line: 11, aux: [{ kind: 'list', label: 'res', items: res.map((x) => `"${x}"`) }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
