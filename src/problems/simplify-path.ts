import type { Problem } from '../types'
import { recorder, text } from '../viz/helpers'

export const simplifyPath: Problem = {
  id: 71,
  slug: 'simplify-path',
  title: 'Simplify Path',
  difficulty: 'Medium',
  category: 'Stack',
  prompt: 'Convert an absolute Unix path into its canonical form: "." means the current directory, ".." goes up one level (staying at "/" when already at the root), repeated slashes count as one, and the result has no trailing slash.',
  intuition: 'Split on "/" to get the path parts. Directories behave like a stack: entering a name pushes it, and ".." pops one off. Empty parts (from "//" or the leading slash) and "." change nothing. At the end, the stack from bottom to top is the canonical path.',
  steps: ['Split the path on "/".', '"..": pop if the stack isn\'t empty. "" or ".": skip. Anything else: push.', 'Return "/" + "/".join(stack).'],
  time: 'O(n)',
  space: 'O(n)',
  concepts: ['stack'],
  pitfalls: ['"..." is a valid directory name. Only exactly ".." means go up.', '".." at the root stays at the root, so only pop when the stack isn\'t empty.'],
  code: `def simplifyPath(path):
    stack = []
    for part in path.split('/'):
        if part == '..':
            if stack:
                stack.pop()            # go up one directory
        elif part and part != '.':
            stack.append(part)         # a real directory name
    return '/' + '/'.join(stack)`,
  examples: [
    { label: 'Up one', input: { path: '/home/user/Documents/../Pictures' } },
    { label: 'Messy', input: { path: '/.../a/../b/c/../d/./' } },
    { label: 'Above root', input: { path: '/../' } },
  ],
  visualize(input) {
    const path = text(input, 'path', 1, 50)
    if (path[0] !== '/') throw new Error('the path must start with "/"')
    const { frames, push } = recorder()
    const parts = path.split('/'), stack: string[] = []
    parts.forEach((part, i) => {
      const shown = parts.map((p) => (p === '' ? '∅' : p))
      if (part === '..') {
        const popped = stack.pop()
        push({ note: popped ? `"..": leave "${popped}".` : '"..": already at the root, so stay there.', line: 6, array: { label: 'parts', values: shown, tones: { [i]: 'active' } }, aux: [{ kind: 'stack', label: 'stack', items: [...stack], hot: popped ? 'pop' : undefined }] })
      } else if (part && part !== '.') {
        stack.push(part)
        push({ note: `"${part}" is a directory: push it.`, line: 8, array: { label: 'parts', values: shown, tones: { [i]: 'found' } }, aux: [{ kind: 'stack', label: 'stack', items: [...stack], hot: 'push' }] })
      } else push({ note: part ? '"." means the current directory: skip it.' : 'An empty part (from a slash): skip it.', line: 7, array: { label: 'parts', values: shown, tones: { [i]: 'muted' } }, aux: [{ kind: 'stack', label: 'stack', items: [...stack] }] })
    })
    const res = '/' + stack.join('/')
    push({ note: `Join the stack: ${res}`, line: 9, aux: [{ kind: 'stack', label: 'stack', items: [...stack] }], vars: { result: res } })
    return frames
  },
}
