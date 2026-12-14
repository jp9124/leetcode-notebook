import type { ImplTable } from '../lang'

/** Top Interview 150 / Grind 75: Stack, Bit Manipulation, Math, Binary Search, and a few strings. */
export const TI150_C: ImplTable = {
  'simplify-path': {
    cpp: `class Solution {
public:
    string simplifyPath(string path) { @@1
        vector<string> stack; @@2
        stringstream ss(path); @@3
        for (string part; getline(ss, part, '/');) { @@3
            if (part == "..") { @@4
                if (!stack.empty()) @@5
                    stack.pop_back();      // go up one directory @@6
            } else if (!part.empty() && part != ".") { @@7
                stack.push_back(part);     // a real directory name @@8
            }
        }
        string out; @@9
        for (auto& d : stack) out += "/" + d; @@9
        return out.empty() ? "/" : out; @@9
    }
};`,
    java: `class Solution {
    public String simplifyPath(String path) { @@1
        Deque<String> stack = new ArrayDeque<>(); @@2
        for (String part : path.split("/")) { @@3
            if (part.equals("..")) { @@4
                if (!stack.isEmpty()) @@5
                    stack.pollLast();      // go up one directory @@6
            } else if (!part.isEmpty() && !part.equals(".")) { @@7
                stack.addLast(part);       // a real directory name @@8
            }
        }
        return "/" + String.join("/", stack); @@9
    }
}`,
    js: `function simplifyPath(path) { @@1
    const stack = []; @@2
    for (const part of path.split('/')) { @@3
        if (part === '..') { @@4
            if (stack.length) @@5
                stack.pop();               // go up one directory @@6
        } else if (part && part !== '.') { @@7
            stack.push(part);              // a real directory name @@8
        }
    }
    return '/' + stack.join('/'); @@9
}`,
    rust: `impl Solution {
    pub fn simplify_path(path: String) -> String { @@1
        let mut stack: Vec<&str> = vec![]; @@2
        for part in path.split('/') { @@3
            match part { @@4,7
                ".." => { stack.pop(); }   // go up one directory (no-op at root) @@5,6
                "" | "." => {}
                name => stack.push(name),  // a real directory name @@8
            }
        }
        format!("/{}", stack.join("/")) @@9
    }
}`,
    notes: {
      cpp: '`getline(ss, part, \'/\')` splits on a delimiter. Empty parts appear between doubled slashes, just as in Python.',
      java: 'An `ArrayDeque` used from the tail keeps the order for `String.join`, which iterates from head to tail.',
      js: 'An empty string is falsy, so `part && ...` skips the empty parts.',
      rust: '`match` on string slices sorts every case cleanly. `Vec::pop` on an empty vec just returns None.',
    },
  },
  'basic-calculator': {
    cpp: `class Solution {
public:
    int calculate(string s) { @@1
        vector<pair<int, int>> stack;      // saved (result, sign) before each '(' @@2
        int result = 0, num = 0, sign = 1; @@3
        for (char ch : s) { @@4
            if (isdigit(ch)) { @@5
                num = num * 10 + (ch - '0'); @@6
            } else if (ch == '+' || ch == '-') { @@7
                result += sign * num;      // close off the previous number @@8
                num = 0; sign = ch == '+' ? 1 : -1; @@9
            } else if (ch == '(') { @@10
                stack.push_back({result, sign}); @@11
                result = 0; sign = 1; @@12
            } else if (ch == ')') { @@13
                result += sign * num; @@14
                auto [prev, psign] = stack.back(); stack.pop_back(); @@15
                result = prev + psign * result; num = 0; @@16
            }
        }
        return result + sign * num; @@17
    }
};`,
    java: `class Solution {
    public int calculate(String s) { @@1
        Deque<int[]> stack = new ArrayDeque<>();   // saved (result, sign) before each '(' @@2
        int result = 0, num = 0, sign = 1; @@3
        for (char ch : s.toCharArray()) { @@4
            if (Character.isDigit(ch)) { @@5
                num = num * 10 + (ch - '0'); @@6
            } else if (ch == '+' || ch == '-') { @@7
                result += sign * num;      // close off the previous number @@8
                num = 0; sign = ch == '+' ? 1 : -1; @@9
            } else if (ch == '(') { @@10
                stack.push(new int[]{result, sign}); @@11
                result = 0; sign = 1; @@12
            } else if (ch == ')') { @@13
                result += sign * num; @@14
                int[] saved = stack.pop(); @@15
                result = saved[0] + saved[1] * result; num = 0; @@16
            }
        }
        return result + sign * num; @@17
    }
}`,
    js: `function calculate(s) { @@1
    const stack = [];                  // saved [result, sign] before each '(' @@2
    let result = 0, num = 0, sign = 1; @@3
    for (const ch of s) { @@4
        if (ch >= '0' && ch <= '9') { @@5
            num = num * 10 + Number(ch); @@6
        } else if (ch === '+' || ch === '-') { @@7
            result += sign * num;      // close off the previous number @@8
            num = 0; sign = ch === '+' ? 1 : -1; @@9
        } else if (ch === '(') { @@10
            stack.push([result, sign]); @@11
            result = 0; sign = 1; @@12
        } else if (ch === ')') { @@13
            result += sign * num; @@14
            const [prev, psign] = stack.pop(); @@15
            result = prev + psign * result; num = 0; @@16
        }
    }
    return result + sign * num; @@17
}`,
    rust: `impl Solution {
    pub fn calculate(s: String) -> i32 { @@1
        let mut stack: Vec<(i32, i32)> = vec![];   // saved (result, sign) before each '(' @@2
        let (mut result, mut num, mut sign) = (0, 0, 1); @@3
        for b in s.bytes() { @@4
            match b { @@5
                b'0'..=b'9' => num = num * 10 + (b - b'0') as i32, @@6
                b'+' | b'-' => { @@7
                    result += sign * num;  // close off the previous number @@8
                    num = 0; sign = if b == b'+' { 1 } else { -1 }; @@9
                }
                b'(' => { @@10
                    stack.push((result, sign)); @@11
                    result = 0; sign = 1; @@12
                }
                b')' => { @@13
                    result += sign * num; @@14
                    let (prev, psign) = stack.pop().unwrap(); @@15
                    result = prev + psign * result; num = 0; @@16
                }
                _ => {}
            }
        }
        result + sign * num @@17
    }
}`,
    notes: {
      cpp: '`ch - \'0\'` turns a digit character into its value. Structured bindings unpack the saved pair.',
      java: 'An `int[2]` on an `ArrayDeque` stands in for a tuple.',
      js: 'Comparing characters with `>= \'0\'` and `<= \'9\'` works because JS compares strings by code unit.',
      rust: 'Byte ranges like `b\'0\'..=b\'9\'` in a `match` make a compact tokenizer.',
    },
  },
  'add-binary': {
    cpp: `class Solution {
public:
    string addBinary(string a, string b) { @@1
        int i = a.size() - 1, j = b.size() - 1, carry = 0; @@2
        string out; @@3
        while (i >= 0 || j >= 0 || carry) { @@4
            int total = carry; @@5
            if (i >= 0) total += a[i--] - '0'; @@6,7
            if (j >= 0) total += b[j--] - '0'; @@8,9
            out.push_back('0' + total % 2);   // this column's bit @@10
            carry = total / 2; @@11
        }
        reverse(out.begin(), out.end()); @@12
        return out; @@12
    }
};`,
    java: `class Solution {
    public String addBinary(String a, String b) { @@1
        int i = a.length() - 1, j = b.length() - 1, carry = 0; @@2
        StringBuilder out = new StringBuilder(); @@3
        while (i >= 0 || j >= 0 || carry > 0) { @@4
            int total = carry; @@5
            if (i >= 0) total += a.charAt(i--) - '0'; @@6,7
            if (j >= 0) total += b.charAt(j--) - '0'; @@8,9
            out.append(total % 2);         // this column's bit @@10
            carry = total / 2; @@11
        }
        return out.reverse().toString(); @@12
    }
}`,
    js: `function addBinary(a, b) { @@1
    let i = a.length - 1, j = b.length - 1, carry = 0; @@2
    const out = []; @@3
    while (i >= 0 || j >= 0 || carry) { @@4
        let total = carry; @@5
        if (i >= 0) total += Number(a[i--]); @@6,7
        if (j >= 0) total += Number(b[j--]); @@8,9
        out.push(total % 2);           // this column's bit @@10
        carry = total >> 1; @@11
    }
    return out.reverse().join(''); @@12
}`,
    rust: `impl Solution {
    pub fn add_binary(a: String, b: String) -> String { @@1
        let (a, b) = (a.as_bytes(), b.as_bytes());
        let (mut i, mut j, mut carry) = (a.len(), b.len(), 0u8); @@2
        let mut out = Vec::new(); @@3
        while i > 0 || j > 0 || carry > 0 { @@4
            let mut total = carry; @@5
            if i > 0 { i -= 1; total += a[i] - b'0'; } @@6,7
            if j > 0 { j -= 1; total += b[j] - b'0'; } @@8,9
            out.push(b'0' + total % 2);    // this column's bit @@10
            carry = total / 2; @@11
        }
        out.reverse(); @@12
        String::from_utf8(out).unwrap() @@12
    }
}`,
    notes: {
      cpp: 'Building backwards with `push_back` and reversing once is O(n). Inserting at the front each time would be O(n²).',
      java: '`StringBuilder.reverse()` flips the bits in place before `toString()`.',
      js: '`BigInt(\'0b\' + a) + BigInt(\'0b\' + b)` also works, but it hides the algorithm being tested.',
      rust: 'Keep the indices one past the position (counting down from len) so `usize` never goes below zero.',
    },
  },
  'single-number-ii': {
    cpp: `class Solution {
public:
    int singleNumber(vector<int>& nums) { @@1
        int ones = 0, twos = 0;            // bits seen once / twice (mod 3) @@2
        for (int x : nums) { @@3
            ones = (ones ^ x) & ~twos; @@4
            twos = (twos ^ x) & ~ones; @@5
        }
        return ones; @@6
    }
};`,
    java: `class Solution {
    public int singleNumber(int[] nums) { @@1
        int ones = 0, twos = 0;            // bits seen once / twice (mod 3) @@2
        for (int x : nums) { @@3
            ones = (ones ^ x) & ~twos; @@4
            twos = (twos ^ x) & ~ones; @@5
        }
        return ones; @@6
    }
}`,
    js: `function singleNumber(nums) { @@1
    let ones = 0, twos = 0;            // bits seen once / twice (mod 3) @@2
    for (const x of nums) { @@3
        ones = (ones ^ x) & ~twos; @@4
        twos = (twos ^ x) & ~ones; @@5
    }
    return ones; @@6
}`,
    rust: `impl Solution {
    pub fn single_number(nums: Vec<i32>) -> i32 { @@1
        let (mut ones, mut twos) = (0, 0); // bits seen once / twice (mod 3) @@2
        for x in nums { @@3
            ones = (ones ^ x) & !twos; @@4
            twos = (twos ^ x) & !ones; @@5
        }
        ones @@6
    }
}`,
    notes: {
      cpp: 'Bitwise ops on `int` treat the sign bit like any other bit, so negative inputs work unchanged.',
      java: 'Java ints are two\'s-complement 32-bit, so `~` and `^` behave exactly as in C++.',
      js: 'Bitwise operators convert to 32-bit signed ints, which matches the problem\'s range.',
      rust: 'Rust spells bitwise NOT `!` for integers. `~` doesn\'t exist.',
    },
  },
  'bitwise-and-of-numbers-range': {
    cpp: `class Solution {
public:
    int rangeBitwiseAnd(int left, int right) { @@1
        int shift = 0; @@2
        while (left < right) {             // strip bits until the prefixes agree @@3
            left >>= 1; @@4
            right >>= 1; @@5
            shift++; @@6
        }
        return left << shift; @@7
    }
};`,
    java: `class Solution {
    public int rangeBitwiseAnd(int left, int right) { @@1
        int shift = 0; @@2
        while (left < right) {             // strip bits until the prefixes agree @@3
            left >>= 1; @@4
            right >>= 1; @@5
            shift++; @@6
        }
        return left << shift; @@7
    }
}`,
    js: `function rangeBitwiseAnd(left, right) { @@1
    let shift = 0; @@2
    while (left < right) {             // strip bits until the prefixes agree @@3
        left >>= 1; @@4
        right >>= 1; @@5
        shift++; @@6
    }
    return left << shift; @@7
}`,
    rust: `impl Solution {
    pub fn range_bitwise_and(left: i32, right: i32) -> i32 { @@1
        let shift = 32 - (left ^ right).leading_zeros(); @@2,3,4,5,6
        if shift >= 32 { 0 } else { (left >> shift) << shift } @@7
    }
}`,
    notes: {
      cpp: 'Values are non-negative, so `>>` is a plain logical shift here.',
      java: 'With non-negative ints, `>>` and `>>>` agree.',
      js: '`<<` returns a 32-bit signed int. The answer is at most 2³¹ − 1, so it stays positive.',
      rust: 'The number of bits to clear is 32 minus the leading zeros of `left ^ right` (the highest differing bit). Shifting by 32 would overflow, so that case returns 0.',
    },
  },
  'palindrome-number': {
    cpp: `class Solution {
public:
    bool isPalindrome(int x) { @@1
        if (x < 0 || (x % 10 == 0 && x != 0)) @@2
            return false; @@3
        int rev = 0; @@4
        while (x > rev) {                  // reverse only the second half @@5
            rev = rev * 10 + x % 10; @@6
            x /= 10; @@7
        }
        return x == rev || x == rev / 10;  // odd length: drop the middle digit @@8
    }
};`,
    java: `class Solution {
    public boolean isPalindrome(int x) { @@1
        if (x < 0 || (x % 10 == 0 && x != 0)) @@2
            return false; @@3
        int rev = 0; @@4
        while (x > rev) {                  // reverse only the second half @@5
            rev = rev * 10 + x % 10; @@6
            x /= 10; @@7
        }
        return x == rev || x == rev / 10;  // odd length: drop the middle digit @@8
    }
}`,
    js: `function isPalindrome(x) { @@1
    if (x < 0 || (x % 10 === 0 && x !== 0)) @@2
        return false; @@3
    let rev = 0; @@4
    while (x > rev) {                  // reverse only the second half @@5
        rev = rev * 10 + (x % 10); @@6
        x = Math.floor(x / 10); @@7
    }
    return x === rev || x === Math.floor(rev / 10);   // odd length: drop the middle digit @@8
}`,
    rust: `impl Solution {
    pub fn is_palindrome(mut x: i32) -> bool { @@1
        if x < 0 || (x % 10 == 0 && x != 0) { @@2
            return false; @@3
        }
        let mut rev = 0; @@4
        while x > rev {                    // reverse only the second half @@5
            rev = rev * 10 + x % 10; @@6
            x /= 10; @@7
        }
        x == rev || x == rev / 10          // odd length: drop the middle digit @@8
    }
}`,
    notes: {
      cpp: 'Reversing only half keeps `rev` under about 10⁵, so the full reversal\'s overflow never happens.',
      java: 'Integer division `/ 10` truncates toward zero, which is fine because x is non-negative here.',
      js: '`/` is floating-point division, so `Math.floor` restores integer division.',
      rust: 'Taking `mut x` by value lets the function consume its own copy of the number.',
    },
  },
  'factorial-trailing-zeroes': {
    cpp: `class Solution {
public:
    int trailingZeroes(int n) { @@1
        int count = 0; @@2
        while (n) { @@3
            n /= 5;                        // multiples of 5, then 25, 125, ... @@4
            count += n; @@5
        }
        return count; @@6
    }
};`,
    java: `class Solution {
    public int trailingZeroes(int n) { @@1
        int count = 0; @@2
        while (n > 0) { @@3
            n /= 5;                        // multiples of 5, then 25, 125, ... @@4
            count += n; @@5
        }
        return count; @@6
    }
}`,
    js: `function trailingZeroes(n) { @@1
    let count = 0; @@2
    while (n) { @@3
        n = Math.floor(n / 5);         // multiples of 5, then 25, 125, ... @@4
        count += n; @@5
    }
    return count; @@6
}`,
    rust: `impl Solution {
    pub fn trailing_zeroes(mut n: i32) -> i32 { @@1
        let mut count = 0; @@2
        while n > 0 { @@3
            n /= 5;                        // multiples of 5, then 25, 125, ... @@4
            count += n; @@5
        }
        count @@6
    }
}`,
    notes: {
      cpp: 'Dividing n repeatedly avoids computing 5ᵏ, which could overflow near INT_MAX.',
      java: 'Java needs an explicit `n > 0`, because ints aren\'t booleans.',
      js: 'Use `Math.floor` for integer division.',
      rust: 'Integer `/=` truncates, which is exactly floor division for positive values.',
    },
  },
  sqrtx: {
    cpp: `class Solution {
public:
    int mySqrt(int x) { @@1
        long long lo = 0, hi = x; @@2
        while (lo < hi) { @@3
            long long mid = (lo + hi + 1) / 2;   // round up so lo = mid always makes progress @@4
            if (mid * mid <= x) @@5
                lo = mid; @@6
            else @@7
                hi = mid - 1; @@8
        }
        return lo; @@9
    }
};`,
    java: `class Solution {
    public int mySqrt(int x) { @@1
        long lo = 0, hi = x; @@2
        while (lo < hi) { @@3
            long mid = (lo + hi + 1) / 2;  // round up so lo = mid always makes progress @@4
            if (mid * mid <= x) @@5
                lo = mid; @@6
            else @@7
                hi = mid - 1; @@8
        }
        return (int) lo; @@9
    }
}`,
    js: `function mySqrt(x) { @@1
    let lo = 0, hi = x; @@2
    while (lo < hi) { @@3
        const mid = Math.floor((lo + hi + 1) / 2);   // round up so lo = mid always makes progress @@4
        if (mid * mid <= x) @@5
            lo = mid; @@6
        else @@7
            hi = mid - 1; @@8
    }
    return lo; @@9
}`,
    rust: `impl Solution {
    pub fn my_sqrt(x: i32) -> i32 { @@1
        let (mut lo, mut hi) = (0i64, x as i64); @@2
        while lo < hi { @@3
            let mid = (lo + hi + 1) / 2;   // round up so lo = mid always makes progress @@4
            if mid * mid <= x as i64 { @@5
                lo = mid; @@6
            } else { @@7
                hi = mid - 1; @@8
            }
        }
        lo as i32 @@9
    }
}`,
    notes: {
      cpp: '`mid * mid` overflows `int` for mid > 46340, so do the search in `long long`.',
      java: 'Use `long` for the same overflow reason, and cast back once at the end.',
      js: 'The products stay below 2⁶², but doubles are exact only to 2⁵³. Here mid ≤ 2³¹, so mid² < 2⁶², and the comparison near the boundary still works for this input range.',
      rust: 'Widen to `i64`. An overflowing `i32` multiply would panic in debug builds.',
    },
  },
  'search-insert-position': {
    cpp: `class Solution {
public:
    int searchInsert(vector<int>& nums, int target) { @@1
        int lo = 0, hi = nums.size(); @@2
        while (lo < hi) { @@3
            int mid = (lo + hi) / 2; @@4
            if (nums[mid] < target) @@5
                lo = mid + 1; @@6
            else @@7
                hi = mid; @@8
        }
        return lo;                         // first index with nums[i] >= target @@9
    }
};`,
    java: `class Solution {
    public int searchInsert(int[] nums, int target) { @@1
        int lo = 0, hi = nums.length; @@2
        while (lo < hi) { @@3
            int mid = (lo + hi) >>> 1; @@4
            if (nums[mid] < target) @@5
                lo = mid + 1; @@6
            else @@7
                hi = mid; @@8
        }
        return lo;                         // first index with nums[i] >= target @@9
    }
}`,
    js: `function searchInsert(nums, target) { @@1
    let lo = 0, hi = nums.length; @@2
    while (lo < hi) { @@3
        const mid = (lo + hi) >> 1; @@4
        if (nums[mid] < target) @@5
            lo = mid + 1; @@6
        else @@7
            hi = mid; @@8
    }
    return lo;                         // first index with nums[i] >= target @@9
}`,
    rust: `impl Solution {
    pub fn search_insert(nums: Vec<i32>, target: i32) -> i32 { @@1
        nums.partition_point(|&x| x < target) as i32   // first index with nums[i] >= target @@2,3,4,5,6,7,8,9
    }
}`,
    notes: {
      cpp: '`lower_bound(nums.begin(), nums.end(), target) - nums.begin()` is the one-line library version.',
      java: '`Arrays.binarySearch` returns −(insertion point) − 1 when the value is missing, so decode it or write the loop.',
      js: 'JS has no built-in lower bound, so write this loop yourself.',
      rust: '`partition_point(|x| x < target)` returns exactly the lower bound.',
    },
  },
  'find-first-and-last-position-of-element-in-sorted-array': {
    cpp: `class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) { @@1
        auto lower = [&](long long t) {    // first index with nums[i] >= t @@2
            int lo = 0, hi = nums.size(); @@3
            while (lo < hi) { @@4
                int mid = (lo + hi) / 2; @@5
                if (nums[mid] < t) @@6
                    lo = mid + 1; @@7
                else @@8
                    hi = mid; @@9
            }
            return lo; @@10
        };
        int start = lower(target); @@11
        if (start == (int)nums.size() || nums[start] != target) @@12
            return {-1, -1}; @@13
        return {start, lower((long long)target + 1) - 1}; @@14
    }
};`,
    java: `class Solution {
    private int lower(int[] nums, long t) {    // first index with nums[i] >= t @@2
        int lo = 0, hi = nums.length; @@3
        while (lo < hi) { @@4
            int mid = (lo + hi) >>> 1; @@5
            if (nums[mid] < t) @@6
                lo = mid + 1; @@7
            else @@8
                hi = mid; @@9
        }
        return lo; @@10
    }

    public int[] searchRange(int[] nums, int target) { @@1
        int start = lower(nums, target); @@11
        if (start == nums.length || nums[start] != target) @@12
            return new int[]{-1, -1}; @@13
        return new int[]{start, lower(nums, (long) target + 1) - 1}; @@14
    }
}`,
    js: `function searchRange(nums, target) { @@1
    const lower = (t) => {             // first index with nums[i] >= t @@2
        let lo = 0, hi = nums.length; @@3
        while (lo < hi) { @@4
            const mid = (lo + hi) >> 1; @@5
            if (nums[mid] < t) @@6
                lo = mid + 1; @@7
            else @@8
                hi = mid; @@9
        }
        return lo; @@10
    };
    const start = lower(target); @@11
    if (start === nums.length || nums[start] !== target) @@12
        return [-1, -1]; @@13
    return [start, lower(target + 1) - 1]; @@14
}`,
    rust: `impl Solution {
    pub fn search_range(nums: Vec<i32>, target: i32) -> Vec<i32> { @@1
        let lower = |t: i64| nums.partition_point(|&x| (x as i64) < t);   // first index with nums[i] >= t @@2,3,4,5,6,7,8,9,10
        let start = lower(target as i64); @@11
        if start == nums.len() || nums[start] != target { @@12
            return vec![-1, -1]; @@13
        }
        vec![start as i32, lower(target as i64 + 1) as i32 - 1] @@14
    }
}`,
    notes: {
      cpp: '`equal_range` returns both bounds at once. The lambda shows the single search it uses twice.',
      java: 'Pass `target + 1` as a `long`, so `Integer.MAX_VALUE + 1` doesn\'t wrap around.',
      js: 'Numbers don\'t overflow at 2³¹, so `target + 1` is safe.',
      rust: 'A closure over `partition_point` makes the lower-bound helper a one-liner. Widen to `i64` for `target + 1`.',
    },
  },
  'first-bad-version': {
    cpp: `// The API isBadVersion is defined for you.
bool isBadVersion(int version);

class Solution {
public:
    int firstBadVersion(int n) { @@1
        int lo = 1, hi = n; @@2
        while (lo < hi) { @@3
            int mid = lo + (hi - lo) / 2;  // avoids overflow of lo + hi @@4
            if (isBadVersion(mid)) @@5
                hi = mid;                  // mid might be the first bad one @@6
            else @@7
                lo = mid + 1; @@8
        }
        return lo; @@9
    }
};`,
    java: `/* isBadVersion(int) is inherited from VersionControl. */
public class Solution extends VersionControl {
    public int firstBadVersion(int n) { @@1
        int lo = 1, hi = n; @@2
        while (lo < hi) { @@3
            int mid = lo + (hi - lo) / 2;  // avoids overflow of lo + hi @@4
            if (isBadVersion(mid)) @@5
                hi = mid;                  // mid might be the first bad one @@6
            else @@7
                lo = mid + 1; @@8
        }
        return lo; @@9
    }
}`,
    js: `// LeetCode wraps this in solution(isBadVersion) => (n) => ...; here isBadVersion is global.
function firstBadVersion(n) { @@1
    let lo = 1, hi = n; @@2
    while (lo < hi) { @@3
        const mid = Math.floor((lo + hi) / 2); @@4
        if (isBadVersion(mid)) @@5
            hi = mid;                  // mid might be the first bad one @@6
        else @@7
            lo = mid + 1; @@8
    }
    return lo; @@9
}`,
    rust: `// The API isBadVersion is defined for you on Solution.
impl Solution {
    pub fn first_bad_version(&self, n: i32) -> i32 { @@1
        let (mut lo, mut hi) = (1, n); @@2
        while lo < hi { @@3
            let mid = lo + (hi - lo) / 2;  // avoids overflow of lo + hi @@4
            if self.isBadVersion(mid) { @@5
                hi = mid;                  // mid might be the first bad one @@6
            } else { @@7
                lo = mid + 1; @@8
            }
        }
        lo @@9
    }
}`,
    notes: {
      cpp: 'n can be 2³¹ − 1, so `lo + hi` would overflow. `lo + (hi - lo) / 2` never does.',
      java: 'LeetCode\'s template makes `Solution` extend `VersionControl`, which provides the API.',
      js: 'On LeetCode the outer `solution(isBadVersion)` returns this inner function as a closure.',
      rust: 'LeetCode\'s Rust template exposes the API as a method on `Solution`, so the function takes `&self`.',
    },
  },
  'longest-palindrome': {
    cpp: `class Solution {
public:
    int longestPalindrome(string s) { @@3
        unordered_map<char, int> cnt; @@5
        for (char ch : s) cnt[ch]++; @@5
        int length = 0; bool odd = false; @@4
        for (auto& [ch, c] : cnt) { @@5
            length += c / 2 * 2;           // use every pair @@6
            if (c % 2) @@7
                odd = true; @@8
        }
        return length + odd;               // one odd letter can sit in the middle @@9
    }
};`,
    java: `class Solution {
    public int longestPalindrome(String s) { @@3
        int[] cnt = new int[128]; @@5
        for (char ch : s.toCharArray()) cnt[ch]++; @@5
        int length = 0; boolean odd = false; @@4
        for (int c : cnt) { @@5
            length += c / 2 * 2;           // use every pair @@6
            if (c % 2 == 1) @@7
                odd = true; @@8
        }
        return length + (odd ? 1 : 0);     // one odd letter can sit in the middle @@9
    }
}`,
    js: `function longestPalindrome(s) { @@3
    const cnt = new Map(); @@5
    for (const ch of s) cnt.set(ch, (cnt.get(ch) || 0) + 1); @@5
    let length = 0, odd = false; @@4
    for (const c of cnt.values()) { @@5
        length += Math.floor(c / 2) * 2;   // use every pair @@6
        if (c % 2) @@7
            odd = true; @@8
    }
    return length + (odd ? 1 : 0);     // one odd letter can sit in the middle @@9
}`,
    rust: `impl Solution {
    pub fn longest_palindrome(s: String) -> i32 { @@3
        let mut cnt = [0i32; 128]; @@5
        for b in s.bytes() { cnt[b as usize] += 1; } @@5
        let (mut length, mut odd) = (0, false); @@4
        for &c in cnt.iter() { @@5
            length += c / 2 * 2;           // use every pair @@6
            if c % 2 == 1 { @@7
                odd = true; @@8
            }
        }
        length + odd as i32                // one odd letter can sit in the middle @@9
    }
}`,
    notes: {
      cpp: 'Adding a `bool` to an `int` promotes it to 0 or 1, just like Python.',
      java: 'An `int[128]` indexed by char covers all of ASCII, including both cases.',
      js: '`true + 0` is 1 in JS, but the explicit ternary is clearer.',
      rust: '`odd as i32` converts the bool to 0 or 1. Rust never does that conversion implicitly.',
    },
  },
  'sort-colors': {
    cpp: `class Solution {
public:
    void sortColors(vector<int>& nums) { @@1
        int lo = 0, i = 0, hi = nums.size() - 1; @@2
        while (i <= hi) { @@3
            if (nums[i] == 0) { @@4
                swap(nums[lo], nums[i]); @@5
                lo++; i++; @@6
            } else if (nums[i] == 2) { @@7
                swap(nums[hi], nums[i]); @@8
                hi--;                      // don't advance i: the swapped-in value is unchecked @@9
            } else { @@10
                i++; @@11
            }
        }
    }
};`,
    java: `class Solution {
    public void sortColors(int[] nums) { @@1
        int lo = 0, i = 0, hi = nums.length - 1; @@2
        while (i <= hi) { @@3
            if (nums[i] == 0) { @@4
                int t = nums[lo]; nums[lo] = nums[i]; nums[i] = t; @@5
                lo++; i++; @@6
            } else if (nums[i] == 2) { @@7
                int t = nums[hi]; nums[hi] = nums[i]; nums[i] = t; @@8
                hi--;                      // don't advance i: the swapped-in value is unchecked @@9
            } else { @@10
                i++; @@11
            }
        }
    }
}`,
    js: `function sortColors(nums) { @@1
    let lo = 0, i = 0, hi = nums.length - 1; @@2
    while (i <= hi) { @@3
        if (nums[i] === 0) { @@4
            [nums[lo], nums[i]] = [nums[i], nums[lo]]; @@5
            lo++; i++; @@6
        } else if (nums[i] === 2) { @@7
            [nums[hi], nums[i]] = [nums[i], nums[hi]]; @@8
            hi--;                      // don't advance i: the swapped-in value is unchecked @@9
        } else { @@10
            i++; @@11
        }
    }
}`,
    rust: `impl Solution {
    pub fn sort_colors(nums: &mut Vec<i32>) { @@1
        let (mut lo, mut i, mut hi) = (0usize, 0usize, nums.len()); // hi is one past the 2s boundary @@2
        while i < hi { @@3
            match nums[i] { @@4,7,10
                0 => { nums.swap(lo, i); lo += 1; i += 1; } @@5,6
                2 => { hi -= 1; nums.swap(hi, i); }   // don't advance i @@8,9
                _ => i += 1, @@11
            }
        }
    }
}`,
    notes: {
      cpp: '`std::swap` exchanges the two elements in place.',
      java: 'Java has no swap for primitive array elements, so use a temporary.',
      js: 'Destructuring assignment swaps two array elements in one line.',
      rust: 'Keeping `hi` exclusive avoids decrementing a `usize` below zero when the array is empty. `Vec::swap` takes two indices.',
    },
  },
  'string-to-integer-atoi': {
    cpp: `class Solution {
public:
    int myAtoi(string s) { @@1
        int i = 0, n = s.size(); @@2
        while (i < n && s[i] == ' ') @@3
            i++; @@4
        int sign = 1; @@5
        if (i < n && (s[i] == '+' || s[i] == '-')) { @@6
            sign = s[i] == '-' ? -1 : 1; @@7
            i++; @@8
        }
        long long num = 0; @@9
        while (i < n && isdigit(s[i])) { @@10
            num = num * 10 + (s[i] - '0'); @@11
            if (num > INT_MAX) break;      // already out of range: clamp below @@14
            i++; @@12
        }
        num *= sign; @@13
        return (int)max<long long>(INT_MIN, min<long long>(INT_MAX, num));   // clamp to 32-bit range @@14
    }
};`,
    java: `class Solution {
    public int myAtoi(String s) { @@1
        int i = 0, n = s.length(); @@2
        while (i < n && s.charAt(i) == ' ') @@3
            i++; @@4
        int sign = 1; @@5
        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) { @@6
            sign = s.charAt(i) == '-' ? -1 : 1; @@7
            i++; @@8
        }
        long num = 0; @@9
        while (i < n && Character.isDigit(s.charAt(i))) { @@10
            num = num * 10 + (s.charAt(i) - '0'); @@11
            if (num > Integer.MAX_VALUE) break;   // already out of range: clamp below @@14
            i++; @@12
        }
        num *= sign; @@13
        return (int) Math.max(Integer.MIN_VALUE, Math.min(Integer.MAX_VALUE, num));   // clamp to 32-bit range @@14
    }
}`,
    js: `function myAtoi(s) { @@1
    let i = 0; const n = s.length; @@2
    while (i < n && s[i] === ' ') @@3
        i++; @@4
    let sign = 1; @@5
    if (i < n && (s[i] === '+' || s[i] === '-')) { @@6
        sign = s[i] === '-' ? -1 : 1; @@7
        i++; @@8
    }
    let num = 0; @@9
    while (i < n && s[i] >= '0' && s[i] <= '9') { @@10
        num = Math.min(num * 10 + Number(s[i]), 2 ** 31);   // cap early; clamp below @@11
        i++; @@12
    }
    num *= sign; @@13
    return Math.max(-(2 ** 31), Math.min(2 ** 31 - 1, num)) || 0;   // clamp to 32-bit range (no -0) @@14
}`,
    rust: `impl Solution {
    pub fn my_atoi(s: String) -> i32 { @@1
        let b = s.as_bytes(); @@2
        let mut i = 0; @@2
        while i < b.len() && b[i] == b' ' { @@3
            i += 1; @@4
        }
        let mut sign = 1i64; @@5
        if i < b.len() && (b[i] == b'+' || b[i] == b'-') { @@6
            if b[i] == b'-' { sign = -1; } @@7
            i += 1; @@8
        }
        let mut num = 0i64; @@9
        while i < b.len() && b[i].is_ascii_digit() { @@10
            num = (num * 10 + (b[i] - b'0') as i64).min(1 << 31);   // cap early; clamp below @@11
            i += 1; @@12
        }
        (sign * num).clamp(i32::MIN as i64, i32::MAX as i64) as i32   // clamp to 32-bit range @@13,14
    }
}`,
    notes: {
      cpp: 'Accumulate in `long long` and stop once past INT_MAX, so even a 100-digit input can\'t overflow.',
      java: 'The same idea with `long`. Stopping early bounds `num` by about 2³¹ × 10.',
      js: 'Capping at 2³¹ keeps the value exact. `|| 0` turns `-0` into `0`.',
      rust: '`i64::clamp` (Rust 1.50+) does the final range clamp in one call.',
    },
  },
  'find-all-anagrams-in-a-string': {
    cpp: `class Solution {
public:
    vector<int> findAnagrams(string s, string p) { @@3
        int k = p.size(); @@4
        array<int, 26> need{}, window{}; @@5
        for (char ch : p) need[ch - 'a']++; @@5
        vector<int> out; @@6
        for (int i = 0; i < (int)s.size(); i++) { @@7
            window[s[i] - 'a']++; @@8
            if (i >= k)                    // slide: drop the character that left @@9
                window[s[i - k] - 'a']--; @@10,11,12,13
            if (window == need) @@14
                out.push_back(i - k + 1); @@15
        }
        return out; @@16
    }
};`,
    java: `class Solution {
    public List<Integer> findAnagrams(String s, String p) { @@3
        int k = p.length(); @@4
        int[] need = new int[26], window = new int[26]; @@5
        for (char ch : p.toCharArray()) need[ch - 'a']++; @@5
        List<Integer> out = new ArrayList<>(); @@6
        for (int i = 0; i < s.length(); i++) { @@7
            window[s.charAt(i) - 'a']++; @@8
            if (i >= k)                    // slide: drop the character that left @@9
                window[s.charAt(i - k) - 'a']--; @@10,11,12,13
            if (Arrays.equals(window, need)) @@14
                out.add(i - k + 1); @@15
        }
        return out; @@16
    }
}`,
    js: `function findAnagrams(s, p) { @@3
    const k = p.length, a = 'a'.charCodeAt(0); @@4
    const need = new Array(26).fill(0), window = new Array(26).fill(0); @@5
    for (const ch of p) need[ch.charCodeAt(0) - a]++; @@5
    const out = []; @@6
    for (let i = 0; i < s.length; i++) { @@7
        window[s.charCodeAt(i) - a]++; @@8
        if (i >= k)                    // slide: drop the character that left @@9
            window[s.charCodeAt(i - k) - a]--; @@10,11,12,13
        if (window.every((c, j) => c === need[j])) @@14
            out.push(i - k + 1); @@15
    }
    return out; @@16
}`,
    rust: `impl Solution {
    pub fn find_anagrams(s: String, p: String) -> Vec<i32> { @@3
        let (s, k) = (s.as_bytes(), p.len()); @@4
        let (mut need, mut window) = ([0u16; 26], [0u16; 26]); @@5
        for b in p.bytes() { need[(b - b'a') as usize] += 1; } @@5
        let mut out = vec![]; @@6
        for i in 0..s.len() { @@7
            window[(s[i] - b'a') as usize] += 1; @@8
            if i >= k {                    // slide: drop the character that left @@9
                window[(s[i - k] - b'a') as usize] -= 1; @@10,11,12,13
            }
            if window == need { @@14
                out.push((i + 1 - k) as i32); @@15
            }
        }
        out @@16
    }
}`,
    notes: {
      cpp: '`std::array` supports `==` element by element, so comparing two count arrays takes one line. Zero counts need no deleting.',
      java: '`Arrays.equals` compares two int arrays element by element.',
      js: 'Fixed 26-slot count arrays avoid the zero-key problem a `Map` would have.',
      rust: 'Arrays implement `PartialEq`, so `window == need` compares all 26 counts. Write `i + 1 - k` so `usize` never underflows.',
    },
  },
}
