import type { Problem, Tone } from '../types'
import { charList, recorder } from '../viz/helpers'

export const compress: Problem = {
  id: 443,
  slug: 'string-compression',
  title: 'String Compression',
  difficulty: 'Medium',
  category: 'Array / String',
  prompt: 'Compress the character array `chars` in place. Each run of a repeated character becomes the character followed by its count (omitted when the count is 1, and split into digits when it\'s 10 or more). Return the new length.',
  intuition: 'Use two pointers on the same array. `read` scans a whole run of equal characters, and `write` lays down the compressed form. The output is never longer than the part already read, so writing never overwrites anything that hasn\'t been read yet.',
  steps: ['Remember the run\'s character and where it starts, then move read past the whole run.', 'Write the character, then each digit of the run length if it\'s greater than 1.', 'Repeat until read reaches the end. write is the new length.'],
  time: 'O(n)',
  space: 'O(1) extra',
  concepts: ['two-pointers'],
  pitfalls: ['A count of 12 must be written as two characters, \'1\' then \'2\'.', 'Return the length. The judge only looks at the first `write` characters.'],
  code: `def compress(chars):
    write = read = 0
    while read < len(chars):
        ch, start = chars[read], read
        while read < len(chars) and chars[read] == ch:
            read += 1
        chars[write] = ch
        write += 1
        count = read - start
        if count > 1:
            for d in str(count):
                chars[write] = d
                write += 1
    return write`,
  examples: [
    { label: 'Classic', input: { chars: ['a', 'a', 'b', 'b', 'c', 'c', 'c'] } },
    { label: 'Two digits', input: { chars: ['a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b'] } },
  ],
  visualize(input) {
    const chars = [...charList(input, 'chars', 1, 16)]
    const { frames, push } = recorder()
    let write = 0, read = 0
    const view = (extra: Record<number, Tone> = {}, win?: [number, number]) => ({
      values: [...chars], pointers: { write, read: Math.min(read, chars.length - 1) }, window: win,
      tones: { ...Object.fromEntries(chars.map((_, i) => [i, i < write ? 'found' : 'muted'])), ...extra } as Record<number, Tone>,
    })
    push({ note: 'write and read both start at 0.', line: 2, array: view(), vars: { write, read } })
    while (read < chars.length) {
      const ch = chars[read], start = read
      while (read < chars.length && chars[read] === ch) read++
      const count = read - start
      push({ note: `Run of '${ch}' from ${start} to ${read - 1}: ${count} long. read jumps past it.`, line: 6, array: view({}, [start, read - 1]), vars: { write, read, count } })
      chars[write] = ch; write++
      push({ note: `Write '${ch}' at position ${write - 1}.`, line: 7, array: view({ [write - 1]: 'active' }), vars: { write, read, count } })
      if (count > 1) for (const d of String(count)) {
        chars[write] = d; write++
        push({ note: `Write the digit '${d}' of the count ${count}.`, line: 12, array: view({ [write - 1]: 'active' }), vars: { write, read, count } })
      }
    }
    push({ note: `Done. The compressed form "${chars.slice(0, write).join('')}" has length ${write}.`, line: 14, array: view(), vars: { result: write } })
    return frames
  },
}
