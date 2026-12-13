import type { Problem, Tone } from '../types'
import { recorder } from '../viz/helpers'

export const checkValidString: Problem = {
  id: 678,
  slug: 'valid-parenthesis-string',
  title: 'Valid Parenthesis String',
  difficulty: 'Medium',
  category: 'Greedy',
  prompt: 'The string contains "(", ")" and "*", where "*" can be "(", ")" or empty. Can it be made into a valid parentheses string?',
  intuition: 'Don\'t try every choice for each "*". Track the range [lo, hi] of possible open-paren counts. "(" raises both ends, ")" lowers both, and "*" widens the range by one in each direction. If hi < 0, there are too many ")" no matter what the stars are. Clamp lo at 0, because a negative count is never a real option. The string is valid if 0 is in the range at the end.',
  steps: ['lo = hi = 0.', 'Update lo and hi for each character.', 'hi < 0 → False. lo = max(lo, 0).', 'Return lo == 0.'],
  time: 'O(n)',
  space: 'O(1)',
  concepts: ['greedy', 'stack'],
  pitfalls: ['Clamping lo isn\'t cheating: it drops the choices that would have made the count negative.'],
  code: `def checkValidString(s):
    lo = hi = 0                        # range of possible open counts
    for ch in s:
        if ch == '(':
            lo, hi = lo + 1, hi + 1
        elif ch == ')':
            lo, hi = lo - 1, hi - 1
        else:                          # '*' could be ')', '' or '('
            lo, hi = lo - 1, hi + 1
        if hi < 0:
            return False               # too many ')' whatever the stars are
        lo = max(lo, 0)
    return lo == 0`,
  examples: [{ label: '(*))', input: { s: '(*))' } }, { label: '(*()', input: { s: '(*()' } }, { label: 'Too many )', input: { s: '(*)))' } }, { label: 'Unclosed', input: { s: '((*' } }],
  visualize(input) {
    const s = input?.s
    if (typeof s !== 'string' || !/^[()*]{1,16}$/.test(s)) throw new Error('"s" must be 1–16 characters of ( ) *')
    let lo = 0, hi = 0
    const { frames, push } = recorder()
    const snap = (note: string, line: number, i?: number, t: Tone = 'active') => push({ note, line, array: { values: s.split(''), tones: i !== undefined ? { [i]: t } : {}, pointers: i !== undefined ? { i } : {} }, vars: { lo, hi, 'possible opens': hi < 0 ? '∅' : `${lo}…${hi}` } })
    snap('Nothing is open yet: the range is [0, 0].', 2)
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]
      if (ch === '(') { lo++; hi++ } else if (ch === ')') { lo--; hi-- } else { lo--; hi++ }
      if (hi < 0) { snap('hi < 0: even with every star as "(", there are too many ")".', 11, i, 'bad'); frames[frames.length - 1].vars = { result: 'False' }; return frames }
      const raw = lo
      lo = Math.max(lo, 0)
      snap(`'${ch}': ${ch === '*' ? 'widen the range both ways' : ch === '(' ? 'one more open' : 'one fewer open'}${raw < 0 ? ', then clamp lo to 0' : ''}.`, ch === '(' ? 5 : ch === ')' ? 7 : 9, i)
    }
    snap(lo === 0 ? '0 is a possible count of open parens: valid.' : `At least ${lo} paren${lo > 1 ? 's are' : ' is'} still open: invalid.`, 13)
    frames[frames.length - 1].vars = { result: lo === 0 ? 'True' : 'False' }
    return frames
  },
}
