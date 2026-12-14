import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const fullJustify: Problem = {
  id: 68,
  slug: 'text-justification',
  title: 'Text Justification',
  difficulty: 'Hard',
  category: 'Array / String',
  prompt: 'Format `words` into lines exactly `maxWidth` wide. Pack as many words as fit on each line, then spread the spaces as evenly as possible, with extra spaces going to the leftmost gaps. The last line, and any line holding a single word, is left-justified.',
  intuition: 'This is greedy packing plus careful spacing. Add words to the current line while the letters plus one space between each pair still fit. When the next word won\'t fit, flush the line: the spaces left over are maxWidth − letters. Hand them out one at a time, round-robin across the gaps from the left, so the leftmost gaps get any remainder. A one-word line has no gaps, so its padding goes after the word. The last line simply joins the words with single spaces and pads on the right.',
  steps: ['Grow the current line while width + len(w) + (number of words) ≤ maxWidth.', 'Flush: spaces = maxWidth − width. Add them round-robin to words 0 … gaps − 1 (gaps = words − 1, or 1 for a single word).', 'After the loop: left-justify the last line.'],
  time: 'O(total characters)',
  space: 'O(maxWidth) per line',
  concepts: ['greedy', 'enumerate'],
  pitfalls: ['The fit test counts one space between each pair of words already on the line: width + len(cur) + len(w) ≤ maxWidth.', 'A single-word line has 0 gaps. `or 1` puts all the padding after the word instead of dividing by zero.'],
  code: `def fullJustify(words, maxWidth):
    lines, cur, width = [], [], 0
    for w in words:
        if width + len(w) + len(cur) > maxWidth:     # w doesn't fit: flush the line
            gaps = len(cur) - 1 or 1
            spaces = maxWidth - width
            for k in range(spaces):
                cur[k % gaps] += ' '                 # leftmost gaps get the extras
            lines.append(''.join(cur))
            cur, width = [], 0
        cur.append(w)
        width += len(w)
    lines.append(' '.join(cur).ljust(maxWidth))      # last line: left-justified
    return lines`,
  examples: [
    { label: 'Width 16', input: { words: ['This', 'is', 'an', 'example', 'of', 'text', 'justification.'], maxWidth: 16 } },
    { label: 'Long word', input: { words: ['What', 'must', 'be', 'acknowledgment', 'shall', 'be'], maxWidth: 16 } },
  ],
  visualize(input) {
    const words = input?.words
    const W = integer(input, 'maxWidth', 1, 30)
    if (!Array.isArray(words) || words.length < 1 || words.length > 14 || !words.every((w) => typeof w === 'string' && /^\S+$/.test(w) && w.length <= W)) throw new Error('"words" must be 1–14 words without spaces, none longer than maxWidth')
    const { frames, push } = recorder()
    const show = (x: string) => x.replace(/ /g, '·')
    const lines: string[] = []
    let cur: string[] = [], width = 0
    const snap = (note: string, line: number, wi: number) => push({ note, line, array: { label: 'words', values: words, tones: wi >= 0 ? { [wi]: 'active' } : {} }, aux: [{ kind: 'list', label: 'current line', items: [...cur] }, { kind: 'list', label: `lines (· = space, width ${W})`, items: lines.map(show) }], vars: { width } })
    words.forEach((w: string, wi: number) => {
      if (width + w.length + cur.length > W) {
        const gaps = cur.length - 1 || 1, spaces = W - width
        snap(`"${w}" would need ${width + cur.length + w.length} > ${W} columns. Flush the line, spreading ${spaces} spaces over ${cur.length > 1 ? `${gaps} gap${gaps > 1 ? 's' : ''}` : 'the end of the single word'}.`, 4, wi)
        for (let k = 0; k < spaces; k++) cur[k % gaps] += ' '
        lines.push(cur.join('')); cur = []; width = 0
        snap(`Line added: "${show(lines[lines.length - 1])}".`, 9, wi)
      }
      cur.push(w); width += w.length
      snap(`Add "${w}" to the current line (${width} letters so far).`, 12, wi)
    })
    lines.push(cur.join(' ').padEnd(W))
    snap('The last line is left-justified and padded on the right.', 13, -1)
    frames[frames.length - 1].vars = { result: JSON.stringify(lines) }
    return frames
  },
}
