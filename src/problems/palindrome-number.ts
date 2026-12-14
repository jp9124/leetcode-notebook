import type { Problem } from '../types'
import { integer, recorder } from '../viz/helpers'

export const isPalindromeNumber: Problem = {
  id: 9,
  slug: 'palindrome-number',
  title: 'Palindrome Number',
  difficulty: 'Easy',
  category: 'Math',
  prompt: 'Return whether the integer `x` reads the same forwards and backwards, without converting it to a string.',
  intuition: 'Reversing the whole number risks overflow in fixed-width languages. Reverse only the second half instead: pop digits off x and push them onto rev until rev ≥ x. At that point x holds the first half and rev the reversed second half. For an even digit count they must be equal. For an odd count, rev has the middle digit too, so compare x with rev // 10.',
  steps: ['Negatives, and numbers ending in 0 other than 0 itself, are not palindromes.', 'While x > rev: move x\'s last digit onto rev.', 'Return x == rev or x == rev // 10.'],
  time: 'O(log₁₀ x)',
  space: 'O(1)',
  concepts: ['enumerate'],
  pitfalls: ['Numbers ending in 0 (like 10) would wrongly pass the half-reversal check, so reject them up front.', 'A leading "−" means negatives are never palindromes.'],
  code: `def isPalindrome(x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    rev = 0
    while x > rev:                     # reverse only the second half
        rev = rev * 10 + x % 10
        x //= 10
    return x == rev or x == rev // 10  # odd length: drop the middle digit`,
  examples: [
    { label: '121', input: { x: 121 } },
    { label: '1221', input: { x: 1221 } },
    { label: 'Negative', input: { x: -121 } },
    { label: 'Trailing 0', input: { x: 10 } },
  ],
  visualize(input) {
    let x = integer(input, 'x', -2147483648, 2147483647)
    const { frames, push } = recorder()
    if (x < 0 || (x % 10 === 0 && x !== 0)) { push({ note: x < 0 ? 'Negative numbers are never palindromes.' : `${x} ends in 0 but doesn't start with 0. False.`, line: 3, vars: { x, result: 'False' } }); return frames }
    let rev = 0
    push({ note: 'Move digits from the end of x onto rev until rev catches up.', line: 4, aux: [{ kind: 'row', label: 'x', values: String(x).split('') }, { kind: 'row', label: 'rev', values: [] }], vars: { x, rev } })
    while (x > rev) {
      rev = rev * 10 + (x % 10); x = Math.floor(x / 10)
      push({ note: `Move digit ${rev % 10}: x = ${x}, rev = ${rev}.`, line: 7, aux: [{ kind: 'row', label: 'x', values: x ? String(x).split('') : [] }, { kind: 'row', label: 'rev', values: String(rev).split('') }], vars: { x, rev } })
    }
    const ok = x === rev || x === Math.floor(rev / 10)
    push({ note: x === rev ? `x == rev (${x}). Palindrome.` : x === Math.floor(rev / 10) ? `Odd length: dropping the middle digit gives ${x} == ${Math.floor(rev / 10)}. Palindrome.` : `${x} ≠ ${rev}. Not a palindrome.`, line: 8, vars: { x, rev, result: ok ? 'True' : 'False' } })
    return frames
  },
}
