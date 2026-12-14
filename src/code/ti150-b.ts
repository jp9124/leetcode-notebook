import type { ImplTable } from '../lang'

/** Top Interview 150: Array / String (part 2), Sliding Window, Matrix, Hashmap, Intervals. */
export const TI150_B: ImplTable = {
  'length-of-last-word': {
    cpp: `class Solution {
public:
    int lengthOfLastWord(string s) { @@1
        int i = s.size() - 1; @@2
        while (i >= 0 && s[i] == ' ')      // skip trailing spaces @@3
            i--; @@4
        int length = 0; @@5
        while (i >= 0 && s[i] != ' ') {    // count the last word @@6
            length++; @@7
            i--; @@8
        }
        return length; @@9
    }
};`,
    java: `class Solution {
    public int lengthOfLastWord(String s) { @@1
        int i = s.length() - 1; @@2
        while (i >= 0 && s.charAt(i) == ' ')   // skip trailing spaces @@3
            i--; @@4
        int length = 0; @@5
        while (i >= 0 && s.charAt(i) != ' ') { // count the last word @@6
            length++; @@7
            i--; @@8
        }
        return length; @@9
    }
}`,
    js: `function lengthOfLastWord(s) { @@1
    let i = s.length - 1; @@2
    while (i >= 0 && s[i] === ' ')     // skip trailing spaces @@3
        i--; @@4
    let length = 0; @@5
    while (i >= 0 && s[i] !== ' ') {   // count the last word @@6
        length++; @@7
        i--; @@8
    }
    return length; @@9
}`,
    rust: `impl Solution {
    pub fn length_of_last_word(s: String) -> i32 { @@1
        s.trim_end()                       // skip trailing spaces @@2,3,4
            .bytes().rev() @@5
            .take_while(|&b| b != b' ')    // count the last word @@6,7,8
            .count() as i32 @@9
    }
}`,
    notes: {
      cpp: 'Use a signed `int i`. With `size_t`, `i >= 0` is always true and the loop never stops.',
      java: '`s.trim()` plus `lastIndexOf(\' \')` would also work, but the scan avoids creating a new string.',
      js: '`s.trimEnd().split(\' \').pop().length` is a one-liner, at the cost of allocating.',
      rust: '`trim_end` returns a slice without allocating. `take_while` stops at the first space from the right.',
    },
  },
  'longest-common-prefix': {
    cpp: `class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) { @@1
        const string& first = strs[0]; @@2
        for (int i = 0; i < (int)first.size(); i++) @@3
            for (int k = 1; k < (int)strs.size(); k++) @@4
                if (i == (int)strs[k].size() || strs[k][i] != first[i])   // mismatch or a word ran out @@5
                    return first.substr(0, i); @@6
        return first; @@7
    }
};`,
    java: `class Solution {
    public String longestCommonPrefix(String[] strs) { @@1
        String first = strs[0]; @@2
        for (int i = 0; i < first.length(); i++) @@3
            for (int k = 1; k < strs.length; k++) @@4
                if (i == strs[k].length() || strs[k].charAt(i) != first.charAt(i))   // mismatch or a word ran out @@5
                    return first.substring(0, i); @@6
        return first; @@7
    }
}`,
    js: `function longestCommonPrefix(strs) { @@1
    const first = strs[0]; @@2
    for (let i = 0; i < first.length; i++) @@3
        for (const s of strs.slice(1)) @@4
            if (i === s.length || s[i] !== first[i])   // mismatch or a word ran out @@5
                return first.slice(0, i); @@6
    return first; @@7
}`,
    rust: `impl Solution {
    pub fn longest_common_prefix(strs: Vec<String>) -> String { @@1
        let first = strs[0].as_bytes(); @@2
        for i in 0..first.len() { @@3
            for s in &strs[1..] { @@4
                if i == s.len() || s.as_bytes()[i] != first[i] {   // mismatch or a word ran out @@5
                    return strs[0][..i].to_string(); @@6
                }
            }
        }
        strs[0].clone() @@7
    }
}`,
    notes: {
      cpp: 'Taking `first` by `const&` avoids copying the string. `substr(0, i)` makes the answer.',
      java: '`charAt` reads a single character with no allocation. `substring` returns the prefix.',
      js: 'Indexing past the end of a string gives `undefined`, but the explicit length check is clearer.',
      rust: 'Compare bytes, then slice `&strs[0][..i]`. That\'s safe here because it\'s ASCII, so byte indices are char boundaries.',
    },
  },
  'zigzag-conversion': {
    cpp: `class Solution {
public:
    string convert(string s, int numRows) { @@1
        if (numRows == 1) @@2
            return s; @@3
        vector<string> rows(numRows); @@4
        int r = 0, step = 1; @@5
        for (char ch : s) { @@6
            rows[r] += ch; @@7
            if (r == 0) @@8
                step = 1;                  // bounce off the top @@9
            else if (r == numRows - 1) @@10
                step = -1;                 // bounce off the bottom @@11
            r += step; @@12
        }
        string out; @@13
        for (auto& row : rows) out += row; @@13
        return out; @@13
    }
};`,
    java: `class Solution {
    public String convert(String s, int numRows) { @@1
        if (numRows == 1) @@2
            return s; @@3
        StringBuilder[] rows = new StringBuilder[numRows]; @@4
        for (int i = 0; i < numRows; i++) rows[i] = new StringBuilder(); @@4
        int r = 0, step = 1; @@5
        for (char ch : s.toCharArray()) { @@6
            rows[r].append(ch); @@7
            if (r == 0) @@8
                step = 1;                  // bounce off the top @@9
            else if (r == numRows - 1) @@10
                step = -1;                 // bounce off the bottom @@11
            r += step; @@12
        }
        return String.join("", rows); @@13
    }
}`,
    js: `function convert(s, numRows) { @@1
    if (numRows === 1) @@2
        return s; @@3
    const rows = new Array(numRows).fill(''); @@4
    let r = 0, step = 1; @@5
    for (const ch of s) { @@6
        rows[r] += ch; @@7
        if (r === 0) @@8
            step = 1;                  // bounce off the top @@9
        else if (r === numRows - 1) @@10
            step = -1;                 // bounce off the bottom @@11
        r += step; @@12
    }
    return rows.join(''); @@13
}`,
    rust: `impl Solution {
    pub fn convert(s: String, num_rows: i32) -> String { @@1
        if num_rows == 1 { @@2
            return s; @@3
        }
        let n = num_rows as usize;
        let mut rows = vec![String::new(); n]; @@4
        let (mut r, mut down) = (0usize, true); @@5
        for ch in s.chars() { @@6
            rows[r].push(ch); @@7
            if r == 0 { @@8
                down = true;               // bounce off the top @@9
            } else if r == n - 1 { @@10
                down = false;              // bounce off the bottom @@11
            }
            if down { r += 1 } else { r -= 1 } @@12
        }
        rows.concat() @@13
    }
}`,
    notes: {
      cpp: 'Each row is a growing `std::string`. Concatenating them at the end is linear in total length.',
      java: '`String.join` accepts any `CharSequence`, so an array of `StringBuilder`s joins directly.',
      js: 'Strings are immutable, but `+=` on short strings is optimised by modern engines.',
      rust: 'A `usize` row index can\'t hold −1, so a `down` flag replaces the ±1 step. `concat` joins a `Vec<String>`.',
    },
  },
  'find-the-index-of-the-first-occurrence-in-a-string': {
    cpp: `class Solution {
public:
    int strStr(string haystack, string needle) { @@1
        int n = haystack.size(), m = needle.size(); @@2
        for (int i = 0; i + m <= n; i++) @@3
            if (haystack.compare(i, m, needle) == 0)   // compare the window starting at i @@4
                return i; @@5
        return -1; @@6
    }
};`,
    java: `class Solution {
    public int strStr(String haystack, String needle) { @@1
        int n = haystack.length(), m = needle.length(); @@2
        for (int i = 0; i + m <= n; i++) @@3
            if (haystack.startsWith(needle, i))        // compare the window starting at i @@4
                return i; @@5
        return -1; @@6
    }
}`,
    js: `function strStr(haystack, needle) { @@1
    const n = haystack.length, m = needle.length; @@2
    for (let i = 0; i + m <= n; i++) @@3
        if (haystack.startsWith(needle, i))        // compare the window starting at i @@4
            return i; @@5
    return -1; @@6
}`,
    rust: `impl Solution {
    pub fn str_str(haystack: String, needle: String) -> i32 { @@1
        let (h, nd) = (haystack.as_bytes(), needle.as_bytes()); @@2
        for i in 0..=h.len().saturating_sub(nd.len()) { @@3
            if h[i..].starts_with(nd) {            // compare the window starting at i @@4
                return i as i32; @@5
            }
        }
        -1 @@6
    }
}`,
    notes: {
      cpp: '`compare(pos, len, other)` checks the window without making a substring. `haystack.find(needle)` is the built-in.',
      java: '`startsWith(prefix, offset)` checks in place. `indexOf` is the library one-liner.',
      js: '`haystack.indexOf(needle)` is the built-in. `startsWith` with an offset avoids slicing.',
      rust: '`h[i..].starts_with(nd)` compares bytes in place. `haystack.find(&needle)` is the idiomatic answer.',
    },
  },
  'text-justification': {
    cpp: `class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) { @@1
        vector<string> lines, cur; @@2
        int width = 0; @@2
        for (auto& w : words) { @@3
            if (width + (int)w.size() + (int)cur.size() > maxWidth) {   // w doesn't fit: flush the line @@4
                int gaps = max(1, (int)cur.size() - 1); @@5
                int spaces = maxWidth - width; @@6
                for (int k = 0; k < spaces; k++) @@7
                    cur[k % gaps] += ' ';                   // leftmost gaps get the extras @@8
                string line; @@9
                for (auto& c : cur) line += c; @@9
                lines.push_back(line); @@9
                cur.clear(); width = 0; @@10
            }
            cur.push_back(w); @@11
            width += w.size(); @@12
        }
        string last; @@13
        for (int i = 0; i < (int)cur.size(); i++) last += (i ? " " : "") + cur[i]; @@13
        last.resize(maxWidth, ' ');                          // last line: left-justified @@13
        lines.push_back(last); @@13
        return lines; @@14
    }
};`,
    java: `class Solution {
    public List<String> fullJustify(String[] words, int maxWidth) { @@1
        List<String> lines = new ArrayList<>(); @@2
        List<StringBuilder> cur = new ArrayList<>(); @@2
        int width = 0; @@2
        for (String w : words) { @@3
            if (width + w.length() + cur.size() > maxWidth) {   // w doesn't fit: flush the line @@4
                int gaps = Math.max(1, cur.size() - 1); @@5
                int spaces = maxWidth - width; @@6
                for (int k = 0; k < spaces; k++) @@7
                    cur.get(k % gaps).append(' ');          // leftmost gaps get the extras @@8
                lines.add(String.join("", cur)); @@9
                cur.clear(); width = 0; @@10
            }
            cur.add(new StringBuilder(w)); @@11
            width += w.length(); @@12
        }
        StringBuilder last = new StringBuilder(String.join(" ", cur)); @@13
        while (last.length() < maxWidth) last.append(' '); // last line: left-justified @@13
        lines.add(last.toString()); @@13
        return lines; @@14
    }
}`,
    js: `function fullJustify(words, maxWidth) { @@1
    const lines = []; @@2
    let cur = [], width = 0; @@2
    for (const w of words) { @@3
        if (width + w.length + cur.length > maxWidth) {   // w doesn't fit: flush the line @@4
            const gaps = cur.length - 1 || 1; @@5
            const spaces = maxWidth - width; @@6
            for (let k = 0; k < spaces; k++) @@7
                cur[k % gaps] += ' ';                    // leftmost gaps get the extras @@8
            lines.push(cur.join('')); @@9
            cur = []; width = 0; @@10
        }
        cur.push(w); @@11
        width += w.length; @@12
    }
    lines.push(cur.join(' ').padEnd(maxWidth));          // last line: left-justified @@13
    return lines; @@14
}`,
    rust: `impl Solution {
    pub fn full_justify(words: Vec<String>, max_width: i32) -> Vec<String> { @@1
        let mw = max_width as usize;
        let (mut lines, mut cur, mut width) = (Vec::new(), Vec::<String>::new(), 0usize); @@2
        for w in words { @@3
            if width + w.len() + cur.len() > mw {        // w doesn't fit: flush the line @@4
                let gaps = (cur.len().saturating_sub(1)).max(1); @@5
                let spaces = mw - width; @@6
                for k in 0..spaces { @@7
                    cur[k % gaps].push(' ');             // leftmost gaps get the extras @@8
                }
                lines.push(cur.concat()); @@9
                cur.clear(); width = 0; @@10
            }
            width += w.len(); @@12
            cur.push(w); @@11
        }
        lines.push(format!("{:<width$}", cur.join(" "), width = mw));   // last line: left-justified @@13
        lines @@14
    }
}`,
    notes: {
      cpp: '`resize(maxWidth, \' \')` pads the last line with spaces. Appending to `cur[k % gaps]` builds each gap in place.',
      java: '`String.join` works with any `CharSequence` list, including `StringBuilder`s.',
      js: '`len - 1 || 1` copies Python\'s `or 1` trick, because 0 is falsy. `padEnd` left-justifies the last line.',
      rust: '`format!("{:<width$}", ...)` left-aligns and pads to the given width. Read `w.len()` before moving `w` into `cur`.',
    },
  },
  'minimum-size-subarray-sum': {
    cpp: `class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) { @@1
        int best = INT_MAX; @@2
        int total = 0, lo = 0; @@3
        for (int hi = 0; hi < (int)nums.size(); hi++) { @@4
            total += nums[hi]; @@5
            while (total >= target) {      // shrink while the window still qualifies @@6
                best = min(best, hi - lo + 1); @@7
                total -= nums[lo]; @@8
                lo++; @@9
            }
        }
        return best == INT_MAX ? 0 : best; @@10
    }
};`,
    java: `class Solution {
    public int minSubArrayLen(int target, int[] nums) { @@1
        int best = Integer.MAX_VALUE; @@2
        int total = 0, lo = 0; @@3
        for (int hi = 0; hi < nums.length; hi++) { @@4
            total += nums[hi]; @@5
            while (total >= target) {      // shrink while the window still qualifies @@6
                best = Math.min(best, hi - lo + 1); @@7
                total -= nums[lo]; @@8
                lo++; @@9
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best; @@10
    }
}`,
    js: `function minSubArrayLen(target, nums) { @@1
    let best = Infinity; @@2
    let total = 0, lo = 0; @@3
    for (let hi = 0; hi < nums.length; hi++) { @@4
        total += nums[hi]; @@5
        while (total >= target) {      // shrink while the window still qualifies @@6
            best = Math.min(best, hi - lo + 1); @@7
            total -= nums[lo]; @@8
            lo++; @@9
        }
    }
    return best === Infinity ? 0 : best; @@10
}`,
    rust: `impl Solution {
    pub fn min_sub_array_len(target: i32, nums: Vec<i32>) -> i32 { @@1
        let mut best = usize::MAX; @@2
        let (mut total, mut lo) = (0, 0); @@3
        for hi in 0..nums.len() { @@4
            total += nums[hi]; @@5
            while total >= target {        // shrink while the window still qualifies @@6
                best = best.min(hi - lo + 1); @@7
                total -= nums[lo]; @@8
                lo += 1; @@9
            }
        }
        if best == usize::MAX { 0 } else { best as i32 } @@10
    }
}`,
    notes: {
      cpp: '`INT_MAX` acts as "not found yet". Window lengths never reach it.',
      java: 'The sum fits in `int` (n ≤ 10⁵, values ≤ 10⁴), so there\'s no overflow.',
      js: '`Infinity` mirrors Python\'s `float(\'inf\')` sentinel.',
      rust: '`usize::MAX` is the sentinel. Convert back to `i32` only at the end.',
    },
  },
  'substring-with-concatenation-of-all-words': {
    cpp: `class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) { @@3
        int L = words[0].size(), k = words.size(), n = s.size(); @@4
        unordered_map<string, int> need; @@5
        for (auto& w : words) need[w]++; @@5
        vector<int> out; @@6
        for (int off = 0; off < L; off++) {             // one sliding window per alignment @@7
            int lo = off, used = 0; @@8
            unordered_map<string, int> seen; @@8
            for (int hi = off; hi + L <= n; hi += L) { @@9
                string w = s.substr(hi, L); @@10
                if (!need.count(w)) {                   // a foreign word breaks the window @@11
                    lo = hi + L; seen.clear(); used = 0; @@12
                    continue; @@13
                }
                seen[w]++; @@14
                used++; @@15
                while (seen[w] > need[w]) {             // too many copies of w: shrink from the left @@16
                    seen[s.substr(lo, L)]--; @@17
                    used--; @@18
                    lo += L; @@19
                }
                if (used == k) @@20
                    out.push_back(lo); @@21
            }
        }
        sort(out.begin(), out.end()); @@22
        return out; @@22
    }
};`,
    java: `class Solution {
    public List<Integer> findSubstring(String s, String[] words) { @@3
        int L = words[0].length(), k = words.length, n = s.length(); @@4
        Map<String, Integer> need = new HashMap<>(); @@5
        for (String w : words) need.merge(w, 1, Integer::sum); @@5
        List<Integer> out = new ArrayList<>(); @@6
        for (int off = 0; off < L; off++) {             // one sliding window per alignment @@7
            int lo = off, used = 0; @@8
            Map<String, Integer> seen = new HashMap<>(); @@8
            for (int hi = off; hi + L <= n; hi += L) { @@9
                String w = s.substring(hi, hi + L); @@10
                if (!need.containsKey(w)) {             // a foreign word breaks the window @@11
                    lo = hi + L; seen.clear(); used = 0; @@12
                    continue; @@13
                }
                seen.merge(w, 1, Integer::sum); @@14
                used++; @@15
                while (seen.get(w) > need.get(w)) {     // too many copies of w: shrink from the left @@16
                    seen.merge(s.substring(lo, lo + L), -1, Integer::sum); @@17
                    used--; @@18
                    lo += L; @@19
                }
                if (used == k) @@20
                    out.add(lo); @@21
            }
        }
        Collections.sort(out); @@22
        return out; @@22
    }
}`,
    js: `function findSubstring(s, words) { @@3
    const L = words[0].length, k = words.length; @@4
    const need = new Map(); @@5
    for (const w of words) need.set(w, (need.get(w) || 0) + 1); @@5
    const out = []; @@6
    for (let off = 0; off < L; off++) {             // one sliding window per alignment @@7
        let lo = off, used = 0, seen = new Map(); @@8
        for (let hi = off; hi + L <= s.length; hi += L) { @@9
            const w = s.slice(hi, hi + L); @@10
            if (!need.has(w)) {                     // a foreign word breaks the window @@11
                lo = hi + L; seen = new Map(); used = 0; @@12
                continue; @@13
            }
            seen.set(w, (seen.get(w) || 0) + 1); @@14
            used++; @@15
            while (seen.get(w) > need.get(w)) {     // too many copies of w: shrink from the left @@16
                const d = s.slice(lo, lo + L); @@17
                seen.set(d, seen.get(d) - 1); @@17
                used--; @@18
                lo += L; @@19
            }
            if (used === k) @@20
                out.push(lo); @@21
        }
    }
    return out.sort((a, b) => a - b); @@22
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn find_substring(s: String, words: Vec<String>) -> Vec<i32> { @@3
        let (l, k, n) = (words[0].len(), words.len(), s.len()); @@4
        let mut need: HashMap<&str, i32> = HashMap::new(); @@5
        for w in &words { *need.entry(w.as_str()).or_insert(0) += 1; } @@5
        let mut out = vec![]; @@6
        for off in 0..l {                                // one sliding window per alignment @@7
            let (mut lo, mut used) = (off, 0); @@8
            let mut seen: HashMap<&str, i32> = HashMap::new(); @@8
            let mut hi = off; @@9
            while hi + l <= n { @@9
                let w = &s[hi..hi + l]; @@10
                if !need.contains_key(w) {               // a foreign word breaks the window @@11
                    lo = hi + l; seen.clear(); used = 0; @@12
                    hi += l; @@13
                    continue; @@13
                }
                *seen.entry(w).or_insert(0) += 1; @@14
                used += 1; @@15
                while seen[w] > need[w] {                // too many copies of w: shrink from the left @@16
                    *seen.get_mut(&s[lo..lo + l]).unwrap() -= 1; @@17
                    used -= 1; @@18
                    lo += l; @@19
                }
                if used == k { @@20
                    out.push(lo as i32); @@21
                }
                hi += l;
            }
        }
        out.sort_unstable(); @@22
        out @@22
    }
}`,
    notes: {
      cpp: '`need.count(w)` checks for a key without inserting it. `seen[w]++` default-inserts 0, which is what we want here.',
      java: '`merge(key, delta, Integer::sum)` is the idiomatic Java counter update.',
      js: 'A `Map` acts as the Counter. `(get || 0) + 1` handles missing keys.',
      rust: 'Keying the maps by `&str` slices of `s` avoids allocating a `String` per chunk.',
    },
  },
  'game-of-life': {
    cpp: `class Solution {
public:
    void gameOfLife(vector<vector<int>>& board) { @@1
        int R = board.size(), C = board[0].size(); @@2
        for (int r = 0; r < R; r++) @@3
            for (int c = 0; c < C; c++) { @@4
                int live = 0; @@5
                for (int dr = -1; dr <= 1; dr++) @@6
                    for (int dc = -1; dc <= 1; dc++) @@7
                        if ((dr || dc) && r + dr >= 0 && r + dr < R && c + dc >= 0 && c + dc < C) @@8
                            live += board[r + dr][c + dc] & 1;   // bit 0 = current state @@9
                bool alive = board[r][c] & 1;
                if ((alive && (live == 2 || live == 3)) || (!alive && live == 3)) @@10
                    board[r][c] |= 2;                            // bit 1 = next state @@11
            }
        for (auto& row : board) @@12,13
            for (int& x : row) @@13
                x >>= 1; @@14
    }
};`,
    java: `class Solution {
    public void gameOfLife(int[][] board) { @@1
        int R = board.length, C = board[0].length; @@2
        for (int r = 0; r < R; r++) @@3
            for (int c = 0; c < C; c++) { @@4
                int live = 0; @@5
                for (int dr = -1; dr <= 1; dr++) @@6
                    for (int dc = -1; dc <= 1; dc++) @@7
                        if ((dr != 0 || dc != 0) && r + dr >= 0 && r + dr < R && c + dc >= 0 && c + dc < C) @@8
                            live += board[r + dr][c + dc] & 1;   // bit 0 = current state @@9
                boolean alive = (board[r][c] & 1) == 1;
                if ((alive && (live == 2 || live == 3)) || (!alive && live == 3)) @@10
                    board[r][c] |= 2;                            // bit 1 = next state @@11
            }
        for (int[] row : board) @@12,13
            for (int c = 0; c < C; c++) @@13
                row[c] >>= 1; @@14
    }
}`,
    js: `function gameOfLife(board) { @@1
    const R = board.length, C = board[0].length; @@2
    for (let r = 0; r < R; r++) @@3
        for (let c = 0; c < C; c++) { @@4
            let live = 0; @@5
            for (let dr = -1; dr <= 1; dr++) @@6
                for (let dc = -1; dc <= 1; dc++) @@7
                    if ((dr || dc) && r + dr >= 0 && r + dr < R && c + dc >= 0 && c + dc < C) @@8
                        live += board[r + dr][c + dc] & 1;   // bit 0 = current state @@9
            const alive = board[r][c] & 1;
            if ((alive && (live === 2 || live === 3)) || (!alive && live === 3)) @@10
                board[r][c] |= 2;                            // bit 1 = next state @@11
        }
    for (const row of board) @@12,13
        for (let c = 0; c < C; c++) @@13
            row[c] >>= 1; @@14
}`,
    rust: `impl Solution {
    pub fn game_of_life(board: &mut Vec<Vec<i32>>) { @@1
        let (rows, cols) = (board.len() as i32, board[0].len() as i32); @@2
        for r in 0..rows { @@3
            for c in 0..cols { @@4
                let mut live = 0; @@5
                for dr in -1..=1 { @@6
                    for dc in -1..=1 { @@7
                        let (nr, nc) = (r + dr, c + dc);
                        if (dr != 0 || dc != 0) && nr >= 0 && nr < rows && nc >= 0 && nc < cols { @@8
                            live += board[nr as usize][nc as usize] & 1;   // bit 0 = current state @@9
                        }
                    }
                }
                let cell = &mut board[r as usize][c as usize];
                if (*cell & 1 == 1 && (live == 2 || live == 3)) || (*cell & 1 == 0 && live == 3) { @@10
                    *cell |= 2;                                        // bit 1 = next state @@11
                }
            }
        }
        for row in board.iter_mut() { @@12,13
            for x in row.iter_mut() { @@13
                *x >>= 1; @@14
            }
        }
    }
}`,
    notes: {
      cpp: '`for (int& x : row)` takes each cell by reference, so `x >>= 1` updates the board.',
      java: 'Java ints aren\'t booleans, so write `dr != 0 || dc != 0` and compare `& 1` against 1.',
      js: 'Bitwise operators work on the numbers directly. `&` binds tighter than `+=`, so `live += x & 1` parses as intended.',
      rust: 'Keep coordinates as `i32` for the bounds checks, and take `&mut` to the cell only after the neighbour reads.',
    },
  },
  'insert-delete-getrandom-o1': {
    cpp: `class RandomizedSet { @@3
    unordered_map<int, int> idx;           // value -> position in vals @@5
    vector<int> vals; @@6
public:
    RandomizedSet() {} @@4
    bool insert(int val) { @@7
        if (idx.count(val)) @@8
            return false; @@9
        idx[val] = vals.size(); @@10
        vals.push_back(val); @@11
        return true; @@12
    }
    bool remove(int val) { @@13
        if (!idx.count(val)) @@14
            return false; @@15
        int i = idx[val], last = vals.back(); @@16
        vals[i] = last;                    // move the last value into the hole @@17
        idx[last] = i; @@18
        vals.pop_back(); @@19
        idx.erase(val); @@20
        return true; @@21
    }
    int getRandom() { @@22
        return vals[rand() % vals.size()]; @@23
    }
};`,
    java: `class RandomizedSet { @@3
    private final Map<Integer, Integer> idx = new HashMap<>();   // value -> position in vals @@5
    private final List<Integer> vals = new ArrayList<>(); @@6
    private final Random rng = new Random();

    public RandomizedSet() {} @@4

    public boolean insert(int val) { @@7
        if (idx.containsKey(val)) @@8
            return false; @@9
        idx.put(val, vals.size()); @@10
        vals.add(val); @@11
        return true; @@12
    }

    public boolean remove(int val) { @@13
        if (!idx.containsKey(val)) @@14
            return false; @@15
        int i = idx.get(val), last = vals.get(vals.size() - 1); @@16
        vals.set(i, last);                 // move the last value into the hole @@17
        idx.put(last, i); @@18
        vals.remove(vals.size() - 1); @@19
        idx.remove(val); @@20
        return true; @@21
    }

    public int getRandom() { @@22
        return vals.get(rng.nextInt(vals.size())); @@23
    }
}`,
    js: `class RandomizedSet { @@3
    constructor() { @@4
        this.idx = new Map();              // value -> position in vals @@5
        this.vals = []; @@6
    }
    insert(val) { @@7
        if (this.idx.has(val)) @@8
            return false; @@9
        this.idx.set(val, this.vals.length); @@10
        this.vals.push(val); @@11
        return true; @@12
    }
    remove(val) { @@13
        if (!this.idx.has(val)) @@14
            return false; @@15
        const i = this.idx.get(val), last = this.vals[this.vals.length - 1]; @@16
        this.vals[i] = last;               // move the last value into the hole @@17
        this.idx.set(last, i); @@18
        this.vals.pop(); @@19
        this.idx.delete(val); @@20
        return true; @@21
    }
    getRandom() { @@22
        return this.vals[Math.floor(Math.random() * this.vals.length)]; @@23
    }
}`,
    rust: `use std::collections::hash_map::RandomState;
use std::collections::HashMap;
use std::hash::BuildHasher;

struct RandomizedSet { @@3
    idx: HashMap<i32, usize>,              // value -> position in vals @@5
    vals: Vec<i32>, @@6
}

impl RandomizedSet {
    fn new() -> Self { @@4
        RandomizedSet { idx: HashMap::new(), vals: vec![] } @@5,6
    }

    fn insert(&mut self, val: i32) -> bool { @@7
        if self.idx.contains_key(&val) { @@8
            return false; @@9
        }
        self.idx.insert(val, self.vals.len()); @@10
        self.vals.push(val); @@11
        true @@12
    }

    fn remove(&mut self, val: i32) -> bool { @@13
        let Some(i) = self.idx.remove(&val) else { return false }; @@14,15,20
        let last = self.vals.pop().unwrap(); @@16,19
        if i < self.vals.len() {
            self.vals[i] = last;           // move the last value into the hole @@17
            self.idx.insert(last, i); @@18
        }
        true @@21
    }

    fn get_random(&self) -> i32 { @@22
        // LeetCode provides the rand crate: rand::thread_rng().gen_range(0..len)
        let r = RandomState::new().hash_one(self.vals.len()) as usize; @@23
        self.vals[r % self.vals.len()] @@23
    }
}`,
    notes: {
      cpp: '`rand() % n` is fine here. For uniform, high-quality randomness use `std::mt19937` with `uniform_int_distribution`.',
      java: '`List.remove(int index)` removes by position. Removing the last index is O(1). Don\'t pass an `Integer`, which removes by value.',
      js: '`Math.floor(Math.random() * n)` picks a uniform index from 0 to n − 1.',
      rust: 'Pop the last value first and then fill the hole, which avoids borrowing the map and vec at the same time. Each `RandomState` is randomly seeded, so hashing gives std-only randomness.',
    },
  },
  'ransom-note': {
    cpp: `class Solution {
public:
    bool canConstruct(string ransomNote, string magazine) { @@3
        int have[26] = {}; @@4
        for (char ch : magazine) have[ch - 'a']++; @@4
        for (char ch : ransomNote) { @@5
            if (have[ch - 'a'] == 0)       // no copy of ch left to cut out @@6
                return false; @@7
            have[ch - 'a']--; @@8
        }
        return true; @@9
    }
};`,
    java: `class Solution {
    public boolean canConstruct(String ransomNote, String magazine) { @@3
        int[] have = new int[26]; @@4
        for (char ch : magazine.toCharArray()) have[ch - 'a']++; @@4
        for (char ch : ransomNote.toCharArray()) { @@5
            if (have[ch - 'a'] == 0)       // no copy of ch left to cut out @@6
                return false; @@7
            have[ch - 'a']--; @@8
        }
        return true; @@9
    }
}`,
    js: `function canConstruct(ransomNote, magazine) { @@3
    const have = new Map(); @@4
    for (const ch of magazine) have.set(ch, (have.get(ch) || 0) + 1); @@4
    for (const ch of ransomNote) { @@5
        if (!have.get(ch))             // no copy of ch left to cut out @@6
            return false; @@7
        have.set(ch, have.get(ch) - 1); @@8
    }
    return true; @@9
}`,
    rust: `impl Solution {
    pub fn can_construct(ransom_note: String, magazine: String) -> bool { @@3
        let mut have = [0i32; 26]; @@4
        for b in magazine.bytes() { have[(b - b'a') as usize] += 1; } @@4
        for b in ransom_note.bytes() { @@5
            let slot = &mut have[(b - b'a') as usize];
            if *slot == 0 {                // no copy of ch left to cut out @@6
                return false; @@7
            }
            *slot -= 1; @@8
        }
        true @@9
    }
}`,
    notes: {
      cpp: 'For lowercase letters, an `int[26]` indexed by `ch - \'a\'` beats a hash map.',
      java: '`new int[26]` starts zeroed. Subtracting `\'a\'` turns a char into an index.',
      js: '`!have.get(ch)` is true for both a missing key (undefined) and a count of 0.',
      rust: 'Byte arithmetic `b - b\'a\'` gives the slot. Taking `&mut` once avoids indexing twice.',
    },
  },
  'isomorphic-strings': {
    cpp: `class Solution {
public:
    bool isIsomorphic(string s, string t) { @@1
        unordered_map<char, char> st, ts; @@2
        for (int i = 0; i < (int)s.size(); i++) { @@3
            char a = s[i], b = t[i];
            if ((st.count(a) && st[a] != b) || (ts.count(b) && ts[b] != a))   // a clash in either direction @@4
                return false; @@5
            st[a] = b; ts[b] = a; @@6
        }
        return true; @@7
    }
};`,
    java: `class Solution {
    public boolean isIsomorphic(String s, String t) { @@1
        Map<Character, Character> st = new HashMap<>(), ts = new HashMap<>(); @@2
        for (int i = 0; i < s.length(); i++) { @@3
            char a = s.charAt(i), b = t.charAt(i);
            if (st.getOrDefault(a, b) != b || ts.getOrDefault(b, a) != a)   // a clash in either direction @@4
                return false; @@5
            st.put(a, b); ts.put(b, a); @@6
        }
        return true; @@7
    }
}`,
    js: `function isIsomorphic(s, t) { @@1
    const st = new Map(), ts = new Map(); @@2
    for (let i = 0; i < s.length; i++) { @@3
        const a = s[i], b = t[i];
        if ((st.get(a) ?? b) !== b || (ts.get(b) ?? a) !== a)   // a clash in either direction @@4
            return false; @@5
        st.set(a, b); ts.set(b, a); @@6
    }
    return true; @@7
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn is_isomorphic(s: String, t: String) -> bool { @@1
        let (mut st, mut ts) = (HashMap::new(), HashMap::new()); @@2
        for (a, b) in s.bytes().zip(t.bytes()) { @@3
            if *st.get(&a).unwrap_or(&b) != b || *ts.get(&b).unwrap_or(&a) != a {   // a clash in either direction @@4
                return false; @@5
            }
            st.insert(a, b); ts.insert(b, a); @@6
        }
        true @@7
    }
}`,
    notes: {
      cpp: 'Check `count` before using `[]`, because `operator[]` would insert a default `\'\\0\'` entry.',
      java: '`getOrDefault(a, b) != b` compares unboxed `char`s, since `b` is a primitive. That makes the comparison safe here.',
      js: '`??` falls back only on undefined, which mirrors `dict.get(a, b)`.',
      rust: '`unwrap_or(&b)` supplies the default reference. `zip` walks both strings together.',
    },
  },
  'word-pattern': {
    cpp: `class Solution {
public:
    bool wordPattern(string pattern, string s) { @@1
        vector<string> words; @@2
        stringstream ss(s); @@2
        for (string w; ss >> w;) words.push_back(w); @@2
        if (words.size() != pattern.size()) @@3
            return false; @@4
        unordered_map<char, string> pw; @@5
        unordered_map<string, char> wp; @@5
        for (int i = 0; i < (int)words.size(); i++) { @@6
            char ch = pattern[i]; const string& w = words[i];
            if ((pw.count(ch) && pw[ch] != w) || (wp.count(w) && wp[w] != ch))   // must be a bijection @@7
                return false; @@8
            pw[ch] = w; wp[w] = ch; @@9
        }
        return true; @@10
    }
};`,
    java: `class Solution {
    public boolean wordPattern(String pattern, String s) { @@1
        String[] words = s.split(" "); @@2
        if (words.length != pattern.length()) @@3
            return false; @@4
        Map<Character, String> pw = new HashMap<>(); @@5
        Map<String, Character> wp = new HashMap<>(); @@5
        for (int i = 0; i < words.length; i++) { @@6
            char ch = pattern.charAt(i); String w = words[i];
            if (!pw.getOrDefault(ch, w).equals(w) || wp.getOrDefault(w, ch) != ch)   // must be a bijection @@7
                return false; @@8
            pw.put(ch, w); wp.put(w, ch); @@9
        }
        return true; @@10
    }
}`,
    js: `function wordPattern(pattern, s) { @@1
    const words = s.split(' '); @@2
    if (words.length !== pattern.length) @@3
        return false; @@4
    const pw = new Map(), wp = new Map(); @@5
    for (let i = 0; i < words.length; i++) { @@6
        const ch = pattern[i], w = words[i];
        if ((pw.get(ch) ?? w) !== w || (wp.get(w) ?? ch) !== ch)   // must be a bijection @@7
            return false; @@8
        pw.set(ch, w); wp.set(w, ch); @@9
    }
    return true; @@10
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn word_pattern(pattern: String, s: String) -> bool { @@1
        let words: Vec<&str> = s.split_whitespace().collect(); @@2
        if words.len() != pattern.len() { @@3
            return false; @@4
        }
        let (mut pw, mut wp) = (HashMap::new(), HashMap::new()); @@5
        for (ch, w) in pattern.chars().zip(words) { @@6
            if *pw.get(&ch).unwrap_or(&w) != w || *wp.get(w).unwrap_or(&ch) != ch {   // must be a bijection @@7
                return false; @@8
            }
            pw.insert(ch, w); wp.insert(w, ch); @@9
        }
        true @@10
    }
}`,
    notes: {
      cpp: '`stringstream >> w` splits on any whitespace, like Python\'s `split()`.',
      java: 'Compare `String`s with `.equals`, never `==`. Here `wp.getOrDefault(w, ch) != ch` compares an unboxed `char`, so it\'s safe.',
      js: 'The input uses single spaces, so `split(\' \')` is enough. Use `split(/\\s+/)` for messier input.',
      rust: '`split_whitespace` yields `&str` slices without allocating, and both maps store borrowed slices.',
    },
  },
  'contains-duplicate-ii': {
    cpp: `class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) { @@1
        unordered_map<int, int> last;      // value -> latest index @@2
        for (int i = 0; i < (int)nums.size(); i++) { @@3
            auto it = last.find(nums[i]);
            if (it != last.end() && i - it->second <= k) @@4
                return true; @@5
            last[nums[i]] = i; @@6
        }
        return false; @@7
    }
};`,
    java: `class Solution {
    public boolean containsNearbyDuplicate(int[] nums, int k) { @@1
        Map<Integer, Integer> last = new HashMap<>();   // value -> latest index @@2
        for (int i = 0; i < nums.length; i++) { @@3
            Integer j = last.put(nums[i], i);       // returns the previous index, if any @@6
            if (j != null && i - j <= k) @@4
                return true; @@5
        }
        return false; @@7
    }
}`,
    js: `function containsNearbyDuplicate(nums, k) { @@1
    const last = new Map();            // value -> latest index @@2
    for (let i = 0; i < nums.length; i++) { @@3
        if (last.has(nums[i]) && i - last.get(nums[i]) <= k) @@4
            return true; @@5
        last.set(nums[i], i); @@6
    }
    return false; @@7
}`,
    rust: `use std::collections::HashMap;

impl Solution {
    pub fn contains_nearby_duplicate(nums: Vec<i32>, k: i32) -> bool { @@1
        let mut last = HashMap::new();     // value -> latest index @@2
        for (i, x) in nums.into_iter().enumerate() { @@3
            if let Some(j) = last.insert(x, i) {   // insert returns the previous index @@6
                if i - j <= k as usize { @@4
                    return true; @@5
                }
            }
        }
        false @@7
    }
}`,
    notes: {
      cpp: '`find` looks the key up once and gives an iterator, which avoids inserting a default entry.',
      java: '`Map.put` returns the previous value, so a single call both reads the old index and stores the new one.',
      js: '`Map` keeps number keys as numbers. A plain object would turn them into strings.',
      rust: '`HashMap::insert` returns `Option<old value>`, so one call does the lookup and the update.',
    },
  },
  'summary-ranges': {
    cpp: `class Solution {
public:
    vector<string> summaryRanges(vector<int>& nums) { @@1
        vector<string> out; @@2
        int i = 0, n = nums.size(); @@2
        while (i < n) { @@3
            int j = i; @@4
            while (j + 1 < n && (long long)nums[j + 1] == (long long)nums[j] + 1)   // extend the run @@5
                j++; @@6
            out.push_back(i == j ? to_string(nums[i]) : to_string(nums[i]) + "->" + to_string(nums[j])); @@7
            i = j + 1; @@8
        }
        return out; @@9
    }
};`,
    java: `class Solution {
    public List<String> summaryRanges(int[] nums) { @@1
        List<String> out = new ArrayList<>(); @@2
        int i = 0, n = nums.length; @@2
        while (i < n) { @@3
            int j = i; @@4
            while (j + 1 < n && (long) nums[j + 1] == (long) nums[j] + 1)   // extend the run @@5
                j++; @@6
            out.add(i == j ? String.valueOf(nums[i]) : nums[i] + "->" + nums[j]); @@7
            i = j + 1; @@8
        }
        return out; @@9
    }
}`,
    js: `function summaryRanges(nums) { @@1
    const out = []; @@2
    let i = 0; @@2
    while (i < nums.length) { @@3
        let j = i; @@4
        while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1)   // extend the run @@5
            j++; @@6
        out.push(i === j ? String(nums[i]) : nums[i] + '->' + nums[j]); @@7
        i = j + 1; @@8
    }
    return out; @@9
}`,
    rust: `impl Solution {
    pub fn summary_ranges(nums: Vec<i32>) -> Vec<String> { @@1
        let mut out = vec![]; @@2
        let mut i = 0; @@2
        while i < nums.len() { @@3
            let mut j = i; @@4
            while j + 1 < nums.len() && nums[j + 1] as i64 == nums[j] as i64 + 1 {   // extend the run @@5
                j += 1; @@6
            }
            out.push(if i == j { nums[i].to_string() } else { format!("{}->{}", nums[i], nums[j]) }); @@7
            i = j + 1; @@8
        }
        out @@9
    }
}`,
    notes: {
      cpp: 'Values can be INT_MAX, where `nums[j] + 1` overflows. Widening to `long long` avoids that.',
      java: 'String concatenation with `+` converts ints automatically. Cast to `long` for the overflow-safe check.',
      js: 'Numbers are doubles, so `+ 1` can\'t overflow at 32-bit values.',
      rust: '`format!` builds "a->b". Widen to `i64` so `i32::MAX + 1` doesn\'t panic in debug builds.',
    },
  },
}
