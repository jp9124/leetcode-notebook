import type { Problem, Tone } from '../types'
import { recorder, text } from '../viz/helpers'

export const lengthOfLastWord: Problem = {
  id: 58,
  slug: 'length-of-last-word',
  title: 'Length of Last Word',
  difficulty: 'Easy',
  category: 'Array / String',
  prompt: 'Return the length of the last word in `s`, where words are separated by spaces and `s` may have trailing spaces.',
  intuition: 'The last word is at the end, so scan from the back. First skip any trailing spaces, then count characters until the next space or the start of the string. Only the tail of the string is read, and no word list is built.',
  steps: ['i = last index. Move left past spaces.', 'Count characters while s[i] isn\'t a space.', 'Return the count.'],
  time: 'O(length of the trailing spaces + last word)',
  space: 'O(1)',
  concepts: ['two-pointers'],
  pitfalls: ['Trailing spaces: "moon  " has last word "moon", not "".', '`len(s.split()[-1])` is shorter, but it splits the whole string.'],
  code: `def lengthOfLastWord(s):
    i = len(s) - 1
    while i >= 0 and s[i] == ' ':      # skip trailing spaces
        i -= 1
    length = 0
    while i >= 0 and s[i] != ' ':      # count the last word
        length += 1
        i -= 1
    return length`,
  examples: [
    { label: 'Hello World', input: { s: 'Hello World' } },
    { label: 'Trailing spaces', input: { s: '   fly me   to   the moon  ' } },
  ],
  visualize(input) {
    const s = text(input, 's', 1, 30)
    if (!/\S/.test(s)) throw new Error('"s" must contain at least one word')
    const chars = s.split('').map((c) => (c === ' ' ? '␣' : c))
    const { frames, push } = recorder()
    let i = s.length - 1, length = 0
    const tones: Record<number, Tone> = {}
    const snap = (note: string, line: number) => push({ note, line, array: { values: chars, tones: { ...tones }, pointers: i >= 0 ? { i } : {} }, vars: { length } })
    snap('Start at the last character.', 2)
    while (i >= 0 && s[i] === ' ') { tones[i] = 'muted'; i--; }
    if (s.length - 1 > i) snap('Skip the trailing spaces.', 4)
    while (i >= 0 && s[i] !== ' ') { tones[i] = 'found'; length++; i--; snap(`Count '${s[i + 1]}': length = ${length}.`, 7) }
    snap(i >= 0 ? `A space ends the word. The length is ${length}.` : `Reached the start of the string. The length is ${length}.`, 9)
    frames[frames.length - 1].vars = { length, result: length }
    return frames
  },
}
