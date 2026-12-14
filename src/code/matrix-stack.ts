import type { ImplTable } from '../lang'

export const MATRIX_STACK: ImplTable = {
  'rotate-image': {
    cpp: `class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size(); @@2
        for (int i = 0; i < n; i++)             // transpose @@3
            for (int j = i + 1; j < n; j++) @@4
                swap(matrix[i][j], matrix[j][i]); @@5
        for (auto& row : matrix)                // mirror left-right @@6
            reverse(row.begin(), row.end()); @@7
    }
};`,
    java: `class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length; @@2
        for (int i = 0; i < n; i++)             // transpose @@3
            for (int j = i + 1; j < n; j++) { @@4
                int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t; @@5
            }
        for (int[] row : matrix)                // mirror left-right @@6
            for (int l = 0, r = n - 1; l < r; l++, r--) { @@7
                int t = row[l]; row[l] = row[r]; row[r] = t; @@7
            }
    }
}`,
    js: `function rotate(matrix) {
    const n = matrix.length; @@2
    for (let i = 0; i < n; i++)             // transpose @@3
        for (let j = i + 1; j < n; j++) @@4
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]]; @@5
    for (const row of matrix)               // mirror left-right @@6
        row.reverse(); @@7
}`,
    rust: `impl Solution {
    pub fn rotate(matrix: &mut Vec<Vec<i32>>) {
        let n = matrix.len(); @@2
        for i in 0..n {                         // transpose @@3
            for j in i + 1..n { @@4
                let t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t; @@5
            }
        }
        for row in matrix.iter_mut() {          // mirror left-right @@6
            row.reverse(); @@7
        }
    }
}`,
    notes: {
      cpp: '`std::swap` and `std::reverse` do the work. Both operate in place.',
      java: 'Java has no in-place reverse for `int[]`. `Collections.reverse` only works on Lists, so the two-pointer swap is written out.',
      js: 'Destructuring assignment `[a, b] = [b, a]` swaps two values, and `Array.prototype.reverse` works in place.',
      rust: 'You can\'t hold `&mut matrix[i][j]` and `&mut matrix[j][i]` at the same time, so swap through a temporary. `iter_mut()` gives a mutable borrow of each row.',
    },
  },
  'set-matrix-zeroes': {
    cpp: `class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        int R = matrix.size(), C = matrix[0].size(); @@2
        vector<bool> rows(R), cols(C); @@3
        for (int r = 0; r < R; r++) @@4
            for (int c = 0; c < C; c++) @@5
                if (matrix[r][c] == 0) @@6
                    rows[r] = cols[c] = true; @@7,8
        for (int r = 0; r < R; r++) @@9
            for (int c = 0; c < C; c++) @@10
                if (rows[r] || cols[c]) @@11
                    matrix[r][c] = 0; @@12
    }
};`,
    java: `class Solution {
    public void setZeroes(int[][] matrix) {
        int R = matrix.length, C = matrix[0].length; @@2
        boolean[] rows = new boolean[R], cols = new boolean[C]; @@3
        for (int r = 0; r < R; r++) @@4
            for (int c = 0; c < C; c++) @@5
                if (matrix[r][c] == 0) @@6
                    rows[r] = cols[c] = true; @@7,8
        for (int r = 0; r < R; r++) @@9
            for (int c = 0; c < C; c++) @@10
                if (rows[r] || cols[c]) @@11
                    matrix[r][c] = 0; @@12
    }
}`,
    js: `function setZeroes(matrix) {
    const R = matrix.length, C = matrix[0].length; @@2
    const rows = new Set(), cols = new Set(); @@3
    for (let r = 0; r < R; r++) @@4
        for (let c = 0; c < C; c++) @@5
            if (matrix[r][c] === 0) { @@6
                rows.add(r); @@7
                cols.add(c); @@8
            }
    for (let r = 0; r < R; r++) @@9
        for (let c = 0; c < C; c++) @@10
            if (rows.has(r) || cols.has(c)) @@11
                matrix[r][c] = 0; @@12
}`,
    rust: `impl Solution {
    pub fn set_zeroes(matrix: &mut Vec<Vec<i32>>) {
        let (r_n, c_n) = (matrix.len(), matrix[0].len()); @@2
        let (mut rows, mut cols) = (vec![false; r_n], vec![false; c_n]); @@3
        for r in 0..r_n { @@4
            for c in 0..c_n { @@5
                if matrix[r][c] == 0 { @@6
                    rows[r] = true; @@7
                    cols[c] = true; @@8
                }
            }
        }
        for r in 0..r_n { @@9
            for c in 0..c_n { @@10
                if rows[r] || cols[c] { @@11
                    matrix[r][c] = 0; @@12
                }
            }
        }
    }
}`,
    notes: { cpp: 'The row and column indices are dense small integers, so `vector<bool>` flags work as a cheaper set.' },
  },
  'spiral-matrix': {
    cpp: `class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        vector<int> res; @@2
        int top = 0, bottom = matrix.size() - 1; @@3
        int left = 0, right = matrix[0].size() - 1; @@4
        while (top <= bottom && left <= right) { @@5
            for (int c = left; c <= right; c++) @@6
                res.push_back(matrix[top][c]); @@7
            top++; @@8
            for (int r = top; r <= bottom; r++) @@9
                res.push_back(matrix[r][right]); @@10
            right--; @@11
            if (top <= bottom) { @@12
                for (int c = right; c >= left; c--) @@13
                    res.push_back(matrix[bottom][c]); @@14
                bottom--; @@15
            }
            if (left <= right) { @@16
                for (int r = bottom; r >= top; r--) @@17
                    res.push_back(matrix[r][left]); @@18
                left++; @@19
            }
        }
        return res; @@20
    }
};`,
    java: `class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>(); @@2
        int top = 0, bottom = matrix.length - 1; @@3
        int left = 0, right = matrix[0].length - 1; @@4
        while (top <= bottom && left <= right) { @@5
            for (int c = left; c <= right; c++) @@6
                res.add(matrix[top][c]); @@7
            top++; @@8
            for (int r = top; r <= bottom; r++) @@9
                res.add(matrix[r][right]); @@10
            right--; @@11
            if (top <= bottom) { @@12
                for (int c = right; c >= left; c--) @@13
                    res.add(matrix[bottom][c]); @@14
                bottom--; @@15
            }
            if (left <= right) { @@16
                for (int r = bottom; r >= top; r--) @@17
                    res.add(matrix[r][left]); @@18
                left++; @@19
            }
        }
        return res; @@20
    }
}`,
    js: `function spiralOrder(matrix) {
    const res = []; @@2
    let top = 0, bottom = matrix.length - 1; @@3
    let left = 0, right = matrix[0].length - 1; @@4
    while (top <= bottom && left <= right) { @@5
        for (let c = left; c <= right; c++) @@6
            res.push(matrix[top][c]); @@7
        top++; @@8
        for (let r = top; r <= bottom; r++) @@9
            res.push(matrix[r][right]); @@10
        right--; @@11
        if (top <= bottom) { @@12
            for (let c = right; c >= left; c--) @@13
                res.push(matrix[bottom][c]); @@14
            bottom--; @@15
        }
        if (left <= right) { @@16
            for (let r = bottom; r >= top; r--) @@17
                res.push(matrix[r][left]); @@18
            left++; @@19
        }
    }
    return res; @@20
}`,
    rust: `impl Solution {
    pub fn spiral_order(matrix: Vec<Vec<i32>>) -> Vec<i32> {
        let mut res = vec![]; @@2
        // i32 bounds: bottom and right can drop to -1 @@3,4
        let (mut top, mut bottom) = (0i32, matrix.len() as i32 - 1); @@3
        let (mut left, mut right) = (0i32, matrix[0].len() as i32 - 1); @@4
        let at = |r: i32, c: i32| matrix[r as usize][c as usize];
        while top <= bottom && left <= right { @@5
            for c in left..=right { res.push(at(top, c)); } @@6,7
            top += 1; @@8
            for r in top..=bottom { res.push(at(r, right)); } @@9,10
            right -= 1; @@11
            if top <= bottom { @@12
                for c in (left..=right).rev() { res.push(at(bottom, c)); } @@13,14
                bottom -= 1; @@15
            }
            if left <= right { @@16
                for r in (top..=bottom).rev() { res.push(at(r, left)); } @@17,18
                left += 1; @@19
            }
        }
        res @@20
    }
}`,
    notes: { rust: '`(a..=b).rev()` walks an inclusive range backwards. The boundaries use `i32` because `bottom` or `right` can go to −1.' },
  },
  'word-search': {
    cpp: `class Solution {
    int R, C;
    bool dfs(vector<vector<char>>& board, const string& word, int r, int c, int i) { @@3
        if (i == (int)word.size()) @@4
            return true; @@5
        if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] != word[i]) @@6
            return false; @@7
        char ch = board[r][c]; @@8
        board[r][c] = '#';                      // mark as used @@8
        bool found = dfs(board, word, r + 1, c, i + 1) || dfs(board, word, r - 1, c, i + 1) || @@9,10
                     dfs(board, word, r, c + 1, i + 1) || dfs(board, word, r, c - 1, i + 1); @@9,10
        board[r][c] = ch;                       // un-choose @@11
        return found; @@12
    }
public:
    bool exist(vector<vector<char>>& board, string word) {
        R = board.size(); C = board[0].size(); @@2
        for (int r = 0; r < R; r++) @@13
            for (int c = 0; c < C; c++) @@13
                if (dfs(board, word, r, c, 0)) return true; @@13
        return false; @@13
    }
};`,
    java: `class Solution {
    private char[][] board;
    private String word;

    public boolean exist(char[][] board, String word) {
        this.board = board; this.word = word; @@2
        for (int r = 0; r < board.length; r++) @@13
            for (int c = 0; c < board[0].length; c++) @@13
                if (dfs(r, c, 0)) return true; @@13
        return false; @@13
    }

    private boolean dfs(int r, int c, int i) { @@3
        if (i == word.length()) @@4
            return true; @@5
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length || board[r][c] != word.charAt(i)) @@6
            return false; @@7
        char ch = board[r][c]; @@8
        board[r][c] = '#';                      // mark as used @@8
        boolean found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) @@9,10
                     || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1); @@9,10
        board[r][c] = ch;                       // un-choose @@11
        return found; @@12
    }
}`,
    js: `function exist(board, word) {
    const R = board.length, C = board[0].length; @@2
    const dfs = (r, c, i) => { @@3
        if (i === word.length) @@4
            return true; @@5
        if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] !== word[i]) @@6
            return false; @@7
        const ch = board[r][c]; @@8
        board[r][c] = '#';                  // mark as used @@8
        const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || @@9,10
                      dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1); @@9,10
        board[r][c] = ch;                   // un-choose @@11
        return found; @@12
    };
    for (let r = 0; r < R; r++) @@13
        for (let c = 0; c < C; c++) @@13
            if (dfs(r, c, 0)) return true; @@13
    return false; @@13
}`,
    rust: `impl Solution {
    pub fn exist(mut board: Vec<Vec<char>>, word: String) -> bool {
        fn dfs(board: &mut Vec<Vec<char>>, w: &[char], r: i32, c: i32, i: usize) -> bool { @@3
            if i == w.len() { @@4
                return true; @@5
            }
            if r < 0 || c < 0 || r as usize >= board.len() || c as usize >= board[0].len() @@6
                || board[r as usize][c as usize] != w[i] { @@6
                return false; @@7
            }
            let ch = board[r as usize][c as usize]; @@8
            board[r as usize][c as usize] = '#';    // mark as used @@8
            let found = [(1, 0), (-1, 0), (0, 1), (0, -1)] @@9,10
                .iter().any(|&(dr, dc)| dfs(board, w, r + dr, c + dc, i + 1)); @@9,10
            board[r as usize][c as usize] = ch;     // un-choose @@11
            found @@12
        }
        let w: Vec<char> = word.chars().collect(); @@2
        let (rn, cn) = (board.len(), board[0].len()); @@2
        for r in 0..rn { @@13
            for c in 0..cn { @@13
                if dfs(&mut board, &w, r as i32, c as i32, 0) { return true; } @@13
            }
        }
        false @@13
    }
}`,
    notes: {
      cpp: '`||` short-circuits, so the first direction that finds the word stops the search, the way Python\'s `any` does.',
      java: 'Fields hold the board and word so that the recursive helper takes only the changing state.',
      rust: 'A nested `fn` can\'t capture variables, so the board is passed as `&mut`. Collecting `word` into a `Vec<char>` gives O(1) indexing.',
    },
  },
  'happy-number': {
    cpp: `class Solution {
public:
    bool isHappy(int n) {
        unordered_set<int> seen; @@2
        while (n != 1 && !seen.count(n)) { @@3
            seen.insert(n); @@4
            int s = 0; @@5
            for (; n; n /= 10) s += (n % 10) * (n % 10); @@5
            n = s; @@5
        }
        return n == 1; @@6
    }
};`,
    java: `class Solution {
    public boolean isHappy(int n) {
        Set<Integer> seen = new HashSet<>(); @@2
        while (n != 1 && seen.add(n)) {   // add() is false once n repeats @@3,4
            int s = 0; @@5
            for (; n > 0; n /= 10) s += (n % 10) * (n % 10); @@5
            n = s; @@5
        }
        return n == 1; @@6
    }
}`,
    js: `function isHappy(n) {
    const seen = new Set(); @@2
    while (n !== 1 && !seen.has(n)) { @@3
        seen.add(n); @@4
        n = [...String(n)].reduce((s, d) => s + d * d, 0); @@5
    }
    return n === 1; @@6
}`,
    rust: `use std::collections::HashSet;

impl Solution {
    pub fn is_happy(mut n: i32) -> bool {
        let mut seen = HashSet::new(); @@2
        while n != 1 && seen.insert(n) {   // insert() is false once n repeats @@3,4
            let mut s = 0; @@5
            while n > 0 { s += (n % 10) * (n % 10); n /= 10; } @@5
            n = s; @@5
        }
        n == 1 @@6
    }
}`,
    notes: {
      cpp: 'Take digits off with `% 10` and `/ 10` instead of converting to a string. It\'s faster and needs no allocation.',
      js: '`[...String(n)]` splits the number into digit characters. `d * d` converts each one back to a number.',
    },
  },
  'plus-one': {
    cpp: `class Solution {
public:
    vector<int> plusOne(vector<int>& digits) {
        for (int i = digits.size() - 1; i >= 0; i--) { @@2
            if (digits[i] < 9) { @@3
                digits[i]++; @@4
                return digits; @@5
            }
            digits[i] = 0;                      // 9 + 1 -> 0, carry 1 @@6
        }
        digits.insert(digits.begin(), 1); @@7
        return digits; @@7
    }
};`,
    java: `class Solution {
    public int[] plusOne(int[] digits) {
        for (int i = digits.length - 1; i >= 0; i--) { @@2
            if (digits[i] < 9) { @@3
                digits[i]++; @@4
                return digits; @@5
            }
            digits[i] = 0;                      // 9 + 1 -> 0, carry 1 @@6
        }
        int[] res = new int[digits.length + 1];   // all zeros @@7
        res[0] = 1; @@7
        return res; @@7
    }
}`,
    js: `function plusOne(digits) {
    for (let i = digits.length - 1; i >= 0; i--) { @@2
        if (digits[i] < 9) { @@3
            digits[i]++; @@4
            return digits; @@5
        }
        digits[i] = 0;                      // 9 + 1 -> 0, carry 1 @@6
    }
    return [1, ...digits]; @@7
}`,
    rust: `impl Solution {
    pub fn plus_one(mut digits: Vec<i32>) -> Vec<i32> {
        for i in (0..digits.len()).rev() { @@2
            if digits[i] < 9 { @@3
                digits[i] += 1; @@4
                return digits; @@5
            }
            digits[i] = 0;                      // 9 + 1 -> 0, carry 1 @@6
        }
        digits.insert(0, 1); @@7
        digits @@7
    }
}`,
    notes: { java: 'If every digit was 9, the rest of the answer is zeros, and a new `int[]` already holds zeros. Setting `res[0] = 1` finishes it.' },
  },
  'powx-n': {
    cpp: `class Solution {
public:
    double myPow(double x, int n) {
        long long N = n;                        // -INT_MIN overflows int
        if (N < 0) { @@2
            x = 1 / x; @@3
            N = -N; @@3
        }
        double result = 1; @@4
        while (N) { @@5
            if (N & 1)                          // this bit's power is part of n @@6
                result *= x; @@7
            x *= x;                             // x, x^2, x^4, x^8, ... @@8
            N >>= 1; @@9
        }
        return result; @@10
    }
};`,
    java: `class Solution {
    public double myPow(double x, int n) {
        long N = n;                             // -Integer.MIN_VALUE overflows int
        if (N < 0) { @@2
            x = 1 / x; @@3
            N = -N; @@3
        }
        double result = 1; @@4
        while (N != 0) { @@5
            if ((N & 1) == 1)                   // this bit's power is part of n @@6
                result *= x; @@7
            x *= x;                             // x, x^2, x^4, x^8, ... @@8
            N >>= 1; @@9
        }
        return result; @@10
    }
}`,
    js: `function myPow(x, n) {
    if (n < 0) { @@2
        x = 1 / x; @@3
        n = -n; @@3
    }
    let result = 1; @@4
    while (n) { @@5
        if (n % 2 === 1)                    // this bit's power is part of n @@6
            result *= x; @@7
        x *= x;                             // x, x^2, x^4, x^8, ... @@8
        n = Math.floor(n / 2); @@9
    }
    return result; @@10
}`,
    rust: `impl Solution {
    pub fn my_pow(mut x: f64, n: i32) -> f64 {
        let mut n = n as i64;                   // -i32::MIN overflows i32
        if n < 0 { @@2
            x = 1.0 / x; @@3
            n = -n; @@3
        }
        let mut result = 1.0; @@4
        while n != 0 { @@5
            if n & 1 == 1 {                     // this bit's power is part of n @@6
                result *= x; @@7
            }
            x *= x;                             // x, x^2, x^4, x^8, ... @@8
            n >>= 1; @@9
        }
        result @@10
    }
}`,
    notes: {
      cpp: 'Widen `n` to `long long` before negating it. −(−2³¹) doesn\'t fit in an `int`. The built-in is `std::pow`.',
      java: 'Same overflow trap: copy `n` into a `long` first. The built-in is `Math.pow`.',
      js: '`n % 2` and `Math.floor(n / 2)` are used instead of `& 1` and `>> 1`, because JS bitwise operators truncate to 32 bits and |n| can reach 2³¹. The built-in is `x ** n`.',
      rust: 'Cast to `i64` before negating. The built-in is `x.powi(n)`.',
    },
  },
  'multiply-strings': {
    cpp: `class Solution {
public:
    string multiply(string num1, string num2) {
        int m = num1.size(), n = num2.size(); @@2
        vector<int> res(m + n, 0); @@3
        for (int i = m - 1; i >= 0; i--) { @@4
            for (int j = n - 1; j >= 0; j--) { @@5
                int p = (num1[i] - '0') * (num2[j] - '0') + res[i + j + 1]; @@6
                res[i + j + 1] = p % 10; @@7
                res[i + j] += p / 10; @@8
            }
        }
        string s; @@9
        for (int d : res) if (!(s.empty() && d == 0)) s += char('0' + d); @@9
        return s.empty() ? "0" : s; @@10
    }
};`,
    java: `class Solution {
    public String multiply(String num1, String num2) {
        int m = num1.length(), n = num2.length(); @@2
        int[] res = new int[m + n]; @@3
        for (int i = m - 1; i >= 0; i--) { @@4
            for (int j = n - 1; j >= 0; j--) { @@5
                int p = (num1.charAt(i) - '0') * (num2.charAt(j) - '0') + res[i + j + 1]; @@6
                res[i + j + 1] = p % 10; @@7
                res[i + j] += p / 10; @@8
            }
        }
        StringBuilder sb = new StringBuilder(); @@9
        for (int d : res) if (!(sb.length() == 0 && d == 0)) sb.append(d); @@9
        return sb.length() == 0 ? "0" : sb.toString(); @@10
    }
}`,
    js: `function multiply(num1, num2) {
    const m = num1.length, n = num2.length; @@2
    const res = new Array(m + n).fill(0); @@3
    for (let i = m - 1; i >= 0; i--) { @@4
        for (let j = n - 1; j >= 0; j--) { @@5
            const p = (+num1[i]) * (+num2[j]) + res[i + j + 1]; @@6
            res[i + j + 1] = p % 10; @@7
            res[i + j] += Math.floor(p / 10); @@8
        }
    }
    const s = res.join('').replace(/^0+/, ''); @@9
    return s || '0'; @@10
}`,
    rust: `impl Solution {
    pub fn multiply(num1: String, num2: String) -> String {
        let (a, b) = (num1.as_bytes(), num2.as_bytes());
        let (m, n) = (a.len(), b.len()); @@2
        let mut res = vec![0u32; m + n]; @@3
        for i in (0..m).rev() { @@4
            for j in (0..n).rev() { @@5
                let p = (a[i] - b'0') as u32 * (b[j] - b'0') as u32 + res[i + j + 1]; @@6
                res[i + j + 1] = p % 10; @@7
                res[i + j] += p / 10; @@8
            }
        }
        let s: String = res.iter().skip_while(|&&d| d == 0) @@9
            .map(|&d| char::from(b'0' + d as u8)).collect(); @@9
        if s.is_empty() { "0".to_string() } else { s } @@10
    }
}`,
    notes: {
      cpp: '`ch - \'0\'` turns a digit character into its value, and `char(\'0\' + d)` turns it back.',
      js: 'Unary `+` converts a one-character string to a number. A regex strips the leading zeros.',
      rust: '`skip_while` drops the leading zeros lazily, and then `collect()` builds the `String`.',
    },
  },
  'detect-squares': {
    cpp: `class DetectSquares {
    map<pair<int, int>, int> pts; @@5
public:
    DetectSquares() {}
    void add(vector<int> point) {
        pts[{point[0], point[1]}]++; @@8
    }
    int count(vector<int> point) {
        int x = point[0], y = point[1], total = 0; @@11,12
        for (auto& [p, c] : pts) { @@13
            auto [px, py] = p; @@13
            if (abs(px - x) == abs(py - y) && px != x) {   // diagonal corner @@14
                auto a = pts.find({x, py}), b = pts.find({px, y}); @@15
                if (a != pts.end() && b != pts.end()) @@15
                    total += c * a->second * b->second; @@15
            }
        }
        return total; @@16
    }
};`,
    java: `class DetectSquares {
    private final Map<Long, Integer> pts = new HashMap<>(); @@5
    private static long key(int x, int y) { return (long) x << 32 | (y & 0xffffffffL); }

    public void add(int[] point) {
        pts.merge(key(point[0], point[1]), 1, Integer::sum); @@8
    }

    public int count(int[] point) {
        int x = point[0], y = point[1], total = 0; @@11,12
        for (Map.Entry<Long, Integer> e : pts.entrySet()) { @@13
            int px = (int) (e.getKey() >> 32), py = (int) (long) e.getKey(); @@13
            if (Math.abs(px - x) == Math.abs(py - y) && px != x)   // diagonal corner @@14
                total += e.getValue() * pts.getOrDefault(key(x, py), 0) * pts.getOrDefault(key(px, y), 0); @@15
        }
        return total; @@16
    }
}`,
    js: `class DetectSquares {
    constructor() {
        this.pts = new Map();               // "x,y" -> count @@5
    }
    add([x, y]) {
        const k = x + ',' + y; @@8
        this.pts.set(k, (this.pts.get(k) ?? 0) + 1); @@8
    }
    count([x, y]) {
        let total = 0; @@11,12
        for (const [k, c] of this.pts) { @@13
            const [px, py] = k.split(',').map(Number); @@13
            if (Math.abs(px - x) === Math.abs(py - y) && px !== x)   // diagonal corner @@14
                total += c * (this.pts.get(x + ',' + py) ?? 0) * (this.pts.get(px + ',' + y) ?? 0); @@15
        }
        return total; @@16
    }
}`,
    rust: `use std::collections::HashMap;

struct DetectSquares {
    pts: HashMap<(i32, i32), i32>, @@5
}

impl DetectSquares {
    fn new() -> Self {
        DetectSquares { pts: HashMap::new() } @@5
    }

    fn add(&mut self, point: Vec<i32>) {
        *self.pts.entry((point[0], point[1])).or_insert(0) += 1; @@8
    }

    fn count(&self, point: Vec<i32>) -> i32 {
        let (x, y) = (point[0], point[1]); @@11
        let get = |k| *self.pts.get(&k).unwrap_or(&0);
        let mut total = 0; @@12
        for (&(px, py), &c) in &self.pts { @@13
            if (px - x).abs() == (py - y).abs() && px != x {   // diagonal corner @@14
                total += c * get((x, py)) * get((px, y)); @@15
            }
        }
        total @@16
    }
}`,
    notes: {
      cpp: '`std::map` is used because `std::unordered_map` has no built-in hash for `pair`. Writing a hash, or packing the pair into one 64-bit key, would make it O(1).',
      java: 'Two ints are packed into one `long` key, which avoids allocating a key object per point. `merge(k, 1, Integer::sum)` is the counting idiom.',
      js: 'Map keys compare arrays by reference, so the point is turned into a string like "3,10".',
      rust: 'Tuples implement `Hash`, so `HashMap<(i32, i32), i32>` works directly. `entry(...).or_insert(0)` is the counter idiom.',
    },
  },
  'permutation-in-string': {
    cpp: `class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        int k = s1.size(); @@4
        if (k > (int)s2.size()) return false;
        array<int, 26> need{}, window{}; @@5,6
        for (char c : s1) need[c - 'a']++; @@5
        for (int i = 0; i < k; i++) window[s2[i] - 'a']++; @@6
        if (window == need) @@7
            return true; @@8
        for (int i = k; i < (int)s2.size(); i++) { @@9
            window[s2[i] - 'a']++;              // add the new right char @@10
            window[s2[i - k] - 'a']--;          // drop the old left char @@11
            if (window == need) @@12
                return true; @@13
        }
        return false; @@14
    }
};`,
    java: `class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int k = s1.length(); @@4
        if (k > s2.length()) return false;
        int[] need = new int[26], window = new int[26]; @@5,6
        for (char c : s1.toCharArray()) need[c - 'a']++; @@5
        for (int i = 0; i < k; i++) window[s2.charAt(i) - 'a']++; @@6
        if (Arrays.equals(window, need)) @@7
            return true; @@8
        for (int i = k; i < s2.length(); i++) { @@9
            window[s2.charAt(i) - 'a']++;       // add the new right char @@10
            window[s2.charAt(i - k) - 'a']--;   // drop the old left char @@11
            if (Arrays.equals(window, need)) @@12
                return true; @@13
        }
        return false; @@14
    }
}`,
    js: `function checkInclusion(s1, s2) {
    const k = s1.length, idx = (c) => c.charCodeAt(0) - 97; @@4
    if (k > s2.length) return false;
    const need = new Array(26).fill(0), window = new Array(26).fill(0); @@5,6
    for (const c of s1) need[idx(c)]++; @@5
    for (let i = 0; i < k; i++) window[idx(s2[i])]++; @@6
    const same = () => need.every((v, i) => v === window[i]);
    if (same()) @@7
        return true; @@8
    for (let i = k; i < s2.length; i++) { @@9
        window[idx(s2[i])]++;               // add the new right char @@10
        window[idx(s2[i - k])]--;           // drop the old left char @@11
        if (same()) @@12
            return true; @@13
    }
    return false; @@14
}`,
    rust: `impl Solution {
    pub fn check_inclusion(s1: String, s2: String) -> bool {
        let (a, b) = (s1.as_bytes(), s2.as_bytes());
        let k = a.len(); @@4
        if k > b.len() { return false; }
        let (mut need, mut window) = ([0u16; 26], [0u16; 26]); @@5,6
        for &c in a { need[(c - b'a') as usize] += 1; } @@5
        for &c in &b[..k] { window[(c - b'a') as usize] += 1; } @@6
        if window == need { @@7
            return true; @@8
        }
        for i in k..b.len() { @@9
            window[(b[i] - b'a') as usize] += 1;        // add the new right char @@10
            window[(b[i - k] - b'a') as usize] -= 1;    // drop the old left char @@11
            if window == need { @@12
                return true; @@13
            }
        }
        false @@14
    }
}`,
    notes: {
      cpp: '`std::array` supports `==` element by element. With a raw `int[26]`, `==` would compare pointers.',
      java: 'Use `Arrays.equals`: `==` on arrays compares references.',
      rust: 'Fixed-size arrays implement `PartialEq`, so `window == need` compares every count.',
    },
  },
  'sliding-window-maximum': {
    cpp: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq;                          // indices; their values decrease @@4
        vector<int> res; @@4
        for (int i = 0; i < (int)nums.size(); i++) { @@5
            while (!dq.empty() && nums[dq.back()] < nums[i]) @@6
                dq.pop_back();                  // smaller values can never be a max again @@7
            dq.push_back(i); @@8
            if (dq.front() <= i - k) @@9
                dq.pop_front();                 // front slid out of the window @@10
            if (i >= k - 1) @@11
                res.push_back(nums[dq.front()]); @@12
        }
        return res; @@13
    }
};`,
    java: `class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();   // indices; their values decrease @@4
        int[] res = new int[nums.length - k + 1]; @@4
        for (int i = 0; i < nums.length; i++) { @@5
            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) @@6
                dq.pollLast();                  // smaller values can never be a max again @@7
            dq.offerLast(i); @@8
            if (dq.peekFirst() <= i - k) @@9
                dq.pollFirst();                 // front slid out of the window @@10
            if (i >= k - 1) @@11
                res[i - k + 1] = nums[dq.peekFirst()]; @@12
        }
        return res; @@13
    }
}`,
    js: `function maxSlidingWindow(nums, k) {
    // JS has no deque: an array plus a head index gives O(1) pops from the front @@4
    const dq = [], res = []; let head = 0; @@4
    for (let i = 0; i < nums.length; i++) { @@5
        while (dq.length > head && nums[dq.at(-1)] < nums[i]) @@6
            dq.pop();                       // smaller values can never be a max again @@7
        dq.push(i); @@8
        if (dq[head] <= i - k) @@9
            head++;                         // front slid out of the window @@10
        if (i >= k - 1) @@11
            res.push(nums[dq[head]]); @@12
    }
    return res; @@13
}`,
    rust: `use std::collections::VecDeque;

impl Solution {
    pub fn max_sliding_window(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let (mut dq, mut res) = (VecDeque::new(), vec![]);   // indices; their values decrease @@4
        for i in 0..nums.len() { @@5
            while dq.back().map_or(false, |&j| nums[j] < nums[i]) { @@6
                dq.pop_back();                  // smaller values can never be a max again @@7
            }
            dq.push_back(i); @@8
            if dq[0] + k <= i { @@9
                dq.pop_front();                 // front slid out of the window @@10
            }
            if i + 1 >= k { @@11
                res.push(nums[dq[0]]); @@12
            }
        }
        res @@13
    }
}`,
    notes: {
      js: 'The array never shifts. A `head` index marks the logical front, which keeps both ends O(1). `Array.shift()` would re-index the whole array every time.',
      java: '`ArrayDeque` gives O(1) operations at both ends: `peekFirst/peekLast`, `pollFirst/pollLast` and `offerLast`.',
      rust: '`VecDeque` is a ring buffer and can be indexed directly (`dq[0]`). `i - k` is rewritten as `dq[0] + k <= i` so that the `usize` never goes negative.',
    },
  },
  'min-stack': {
    cpp: `class MinStack {
    vector<int> stack, mins;                    // mins[i] = min of stack[..=i]
public:
    MinStack() {}
    void push(int val) {
        stack.push_back(val);
        mins.push_back(mins.empty() ? val : min(val, mins.back())); @@8
    }
    void pop() {
        stack.pop_back();
        mins.pop_back(); @@12
    }
    int top() { return stack.back(); } @@15
    int getMin() { return mins.back(); } @@18
};`,
    java: `class MinStack {
    private final Deque<Integer> stack = new ArrayDeque<>();
    private final Deque<Integer> mins = new ArrayDeque<>();   // top = min of stack so far

    public void push(int val) {
        stack.push(val);
        mins.push(mins.isEmpty() ? val : Math.min(val, mins.peek())); @@8
    }
    public void pop() {
        stack.pop();
        mins.pop(); @@12
    }
    public int top() { return stack.peek(); } @@15
    public int getMin() { return mins.peek(); } @@18
}`,
    js: `class MinStack {
    constructor() {
        this.stack = [];
        this.mins = [];                     // mins[i] = min of stack[0..i]
    }
    push(val) {
        this.stack.push(val);
        this.mins.push(this.mins.length ? Math.min(val, this.mins.at(-1)) : val); @@8
    }
    pop() {
        this.stack.pop();
        this.mins.pop(); @@12
    }
    top() { return this.stack.at(-1); } @@15
    getMin() { return this.mins.at(-1); } @@18
}`,
    rust: `struct MinStack {
    stack: Vec<i32>,
    mins: Vec<i32>,                             // mins[i] = min of stack[..=i]
}

impl MinStack {
    fn new() -> Self {
        MinStack { stack: vec![], mins: vec![] }
    }
    fn push(&mut self, val: i32) {
        self.stack.push(val);
        let m = self.mins.last().map_or(val, |&m| m.min(val)); @@8
        self.mins.push(m); @@8
    }
    fn pop(&mut self) {
        self.stack.pop();
        self.mins.pop(); @@12
    }
    fn top(&self) -> i32 { *self.stack.last().unwrap() } @@15
    fn get_min(&self) -> i32 { *self.mins.last().unwrap() } @@18
}`,
    notes: {
      java: '`ArrayDeque` used as a stack: `push`, `pop` and `peek` all work at the head.',
      rust: '`last()` returns `Option<&i32>`. `map_or(val, ...)` handles the empty case in one expression.',
    },
  },
  'evaluate-reverse-polish-notation': {
    cpp: `class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        vector<long long> stack; @@2
        for (auto& t : tokens) { @@3
            if (t == "+" || t == "-" || t == "*" || t == "/") { @@4
                long long b = stack.back(); stack.pop_back(); @@5
                long long a = stack.back(); stack.pop_back(); @@5
                if (t == "+") stack.push_back(a + b); @@6
                else if (t == "-") stack.push_back(a - b); @@7
                else if (t == "*") stack.push_back(a * b); @@8
                else stack.push_back(a / b);    // C++ division already truncates toward zero @@9
            } else {
                stack.push_back(stoll(t)); @@11
            }
        }
        return stack[0]; @@12
    }
};`,
    java: `class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> stack = new ArrayDeque<>(); @@2
        for (String t : tokens) { @@3
            switch (t) { @@4
                case "+" -> stack.push(stack.pop() + stack.pop()); @@5,6
                case "-" -> { int b = stack.pop(), a = stack.pop(); stack.push(a - b); } @@5,7
                case "*" -> stack.push(stack.pop() * stack.pop()); @@5,8
                case "/" -> { int b = stack.pop(), a = stack.pop(); stack.push(a / b); }   // truncates toward zero @@5,9
                default -> stack.push(Integer.parseInt(t)); @@11
            }
        }
        return stack.pop(); @@12
    }
}`,
    js: `function evalRPN(tokens) {
    const stack = []; @@2
    for (const t of tokens) { @@3
        if ('+-*/'.includes(t) && t.length === 1) { @@4
            const b = stack.pop(), a = stack.pop(); @@5
            if (t === '+') stack.push(a + b); @@6
            else if (t === '-') stack.push(a - b); @@7
            else if (t === '*') stack.push(a * b); @@8
            else stack.push(Math.trunc(a / b));   // truncate toward zero @@9
        } else {
            stack.push(Number(t)); @@11
        }
    }
    return stack[0]; @@12
}`,
    rust: `impl Solution {
    pub fn eval_rpn(tokens: Vec<String>) -> i32 {
        let mut stack: Vec<i32> = vec![]; @@2
        for t in &tokens { @@3
            match t.as_str() { @@4
                op @ ("+" | "-" | "*" | "/") => { @@4
                    let (b, a) = (stack.pop().unwrap(), stack.pop().unwrap()); @@5
                    stack.push(match op { @@6,7,8,9
                        "+" => a + b, @@6
                        "-" => a - b, @@7
                        "*" => a * b, @@8
                        _ => a / b,            // truncates toward zero @@9
                    });
                }
                num => stack.push(num.parse().unwrap()), @@11
            }
        }
        stack[0] @@12
    }
}`,
    notes: {
      cpp: 'Python has to write `int(a / b)` because `//` floors. C++ `/` on integers already truncates toward zero, which is what the problem asks for.',
      java: 'Arrow-form `switch` on strings (Java 14+). Pop order matters for `-` and `/`: the first pop is the right operand.',
      js: '`Math.trunc` rounds toward zero. `Math.floor(-7 / 2)` would give −4 and be wrong.',
      rust: 'Matching on `t.as_str()` with an or-pattern binding (`op @ (...)`) handles the operator check and the dispatch together. `parse()` infers `i32` from the stack\'s type.',
    },
  },
  'generate-parentheses': {
    cpp: `class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<string> res; @@2
        string cur;
        function<void(int, int)> bt = [&](int opened, int closed) { @@3
            if ((int)cur.size() == 2 * n) { @@4
                res.push_back(cur); @@5
                return; @@6
            }
            if (opened < n) { @@7
                cur.push_back('('); bt(opened + 1, closed); cur.pop_back(); @@8
            }
            if (closed < opened) { @@9
                cur.push_back(')'); bt(opened, closed + 1); cur.pop_back(); @@10
            }
        };
        bt(0, 0); @@11
        return res; @@12
    }
};`,
    java: `class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>(); @@2
        bt(new StringBuilder(), 0, 0, n, res); @@11
        return res; @@12
    }

    private void bt(StringBuilder cur, int opened, int closed, int n, List<String> res) { @@3
        if (cur.length() == 2 * n) { @@4
            res.add(cur.toString()); @@5
            return; @@6
        }
        if (opened < n) { @@7
            cur.append('('); bt(cur, opened + 1, closed, n, res); cur.deleteCharAt(cur.length() - 1); @@8
        }
        if (closed < opened) { @@9
            cur.append(')'); bt(cur, opened, closed + 1, n, res); cur.deleteCharAt(cur.length() - 1); @@10
        }
    }
}`,
    js: `function generateParenthesis(n) {
    const res = []; @@2
    const bt = (cur, opened, closed) => { @@3
        if (cur.length === 2 * n) { @@4
            res.push(cur); @@5
            return; @@6
        }
        if (opened < n) @@7
            bt(cur + '(', opened + 1, closed); @@8
        if (closed < opened) @@9
            bt(cur + ')', opened, closed + 1); @@10
    };
    bt('', 0, 0); @@11
    return res; @@12
}`,
    rust: `impl Solution {
    pub fn generate_parenthesis(n: i32) -> Vec<String> {
        fn bt(cur: &mut String, opened: i32, closed: i32, n: i32, res: &mut Vec<String>) { @@3
            if cur.len() as i32 == 2 * n { @@4
                res.push(cur.clone()); @@5
                return; @@6
            }
            if opened < n { @@7
                cur.push('('); bt(cur, opened + 1, closed, n, res); cur.pop(); @@8
            }
            if closed < opened { @@9
                cur.push(')'); bt(cur, opened, closed + 1, n, res); cur.pop(); @@10
            }
        }
        let mut res = vec![]; @@2
        bt(&mut String::new(), 0, 0, n, &mut res); @@11
        res @@12
    }
}`,
    notes: {
      cpp: 'A single shared buffer is pushed and popped around each recursive call, so the recursion never copies strings. `std::function` lets the lambda call itself.',
      java: 'One `StringBuilder` is shared: append, recurse, then `deleteCharAt` to undo. Only finished strings are materialized.',
      rust: 'Closures can\'t recurse, so this is a nested `fn` that takes `&mut` buffers. `push` and `pop` on the `String` do the backtracking.',
    },
  },
  'daily-temperatures': {
    cpp: `class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        vector<int> ans(temperatures.size(), 0); @@2
        vector<int> stack;                      // indices waiting for a warmer day @@3
        for (int i = 0; i < (int)temperatures.size(); i++) { @@4
            while (!stack.empty() && temperatures[stack.back()] < temperatures[i]) { @@5
                int j = stack.back(); stack.pop_back(); @@6
                ans[j] = i - j; @@7
            }
            stack.push_back(i); @@8
        }
        return ans; @@9
    }
};`,
    java: `class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] ans = new int[temperatures.length]; @@2
        Deque<Integer> stack = new ArrayDeque<>();   // indices waiting for a warmer day @@3
        for (int i = 0; i < temperatures.length; i++) { @@4
            while (!stack.isEmpty() && temperatures[stack.peek()] < temperatures[i]) { @@5
                int j = stack.pop(); @@6
                ans[j] = i - j; @@7
            }
            stack.push(i); @@8
        }
        return ans; @@9
    }
}`,
    js: `function dailyTemperatures(temperatures) {
    const ans = new Array(temperatures.length).fill(0); @@2
    const stack = [];                       // indices waiting for a warmer day @@3
    temperatures.forEach((t, i) => { @@4
        while (stack.length && temperatures[stack.at(-1)] < t) { @@5
            const j = stack.pop(); @@6
            ans[j] = i - j; @@7
        }
        stack.push(i); @@8
    });
    return ans; @@9
}`,
    rust: `impl Solution {
    pub fn daily_temperatures(temperatures: Vec<i32>) -> Vec<i32> {
        let mut ans = vec![0; temperatures.len()]; @@2
        let mut stack: Vec<usize> = vec![];     // indices waiting for a warmer day @@3
        for (i, &t) in temperatures.iter().enumerate() { @@4
            while let Some(&j) = stack.last() { @@5
                if temperatures[j] >= t { break; } @@5
                stack.pop(); @@6
                ans[j] = (i - j) as i32; @@7
            }
            stack.push(i); @@8
        }
        ans @@9
    }
}`,
    notes: { rust: '`while let Some(&j) = stack.last()` peeks at the top on each pass, and the `break` acts as the second half of the loop condition.' },
  },
  'car-fleet': {
    cpp: `class Solution {
public:
    int carFleet(int target, vector<int>& position, vector<int>& speed) {
        vector<pair<int, int>> cars; @@2
        for (size_t i = 0; i < position.size(); i++) cars.push_back({position[i], speed[i]}); @@2
        sort(cars.rbegin(), cars.rend());       // closest to target first @@2
        vector<double> stack;                   // arrival times of fleets @@3
        for (auto [p, s] : cars) { @@4
            double t = double(target - p) / s; @@5
            if (stack.empty() || t > stack.back()) @@6
                stack.push_back(t);             // can't catch the fleet ahead: new fleet @@7
        }
        return stack.size(); @@8
    }
};`,
    java: `class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        int n = position.length; @@2
        Integer[] order = new Integer[n]; @@2
        for (int i = 0; i < n; i++) order[i] = i; @@2
        Arrays.sort(order, (a, b) -> position[b] - position[a]);   // closest to target first @@2
        int fleets = 0; @@3
        double last = -1;                       // arrival time of the fleet just ahead @@3
        for (int i : order) { @@4
            double t = (double) (target - position[i]) / speed[i]; @@5
            if (t > last) { @@6
                fleets++;                       // can't catch the fleet ahead: new fleet @@7
                last = t; @@7
            }
        }
        return fleets; @@8
    }
}`,
    js: `function carFleet(target, position, speed) {
    const cars = position.map((p, i) => [p, speed[i]]) @@2
        .sort((a, b) => b[0] - a[0]);       // closest to target first @@2
    const stack = [];                       // arrival times of fleets @@3
    for (const [p, s] of cars) { @@4
        const t = (target - p) / s; @@5
        if (!stack.length || t > stack.at(-1)) @@6
            stack.push(t);                  // can't catch the fleet ahead: new fleet @@7
    }
    return stack.length; @@8
}`,
    rust: `impl Solution {
    pub fn car_fleet(target: i32, position: Vec<i32>, speed: Vec<i32>) -> i32 {
        let mut cars: Vec<(i32, i32)> = position.into_iter().zip(speed).collect(); @@2
        cars.sort_unstable_by(|a, b| b.0.cmp(&a.0));   // closest to target first @@2
        let mut stack: Vec<f64> = vec![];       // arrival times of fleets @@3
        for (p, s) in cars { @@4
            let t = (target - p) as f64 / s as f64; @@5
            if stack.last().map_or(true, |&top| t > top) { @@6
                stack.push(t);                  // can't catch the fleet ahead: new fleet @@7
            }
        }
        stack.len() as i32 @@8
    }
}`,
    notes: {
      cpp: 'Sorting with reverse iterators (`rbegin`/`rend`) gives descending order with no comparator. Pairs compare by `.first` first.',
      java: 'Sorting an `Integer[]` of indices with a comparator stands in for Python\'s `sorted(zip(...))`. The stack is replaced by "the last fleet\'s time", since only the top is ever read.',
      rust: '`into_iter().zip(speed).collect()` builds the pairs. `sort_unstable_by` with `b.cmp(&a)` sorts in descending order.',
    },
  },
  'largest-rectangle-in-histogram': {
    cpp: `class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int best = 0; @@2
        vector<pair<int, int>> stack;           // (start index, height), heights increasing @@2
        heights.push_back(0);                   // sentinel flushes the stack @@3
        for (int i = 0; i < (int)heights.size(); i++) { @@3
            int h = heights[i], start = i; @@4
            while (!stack.empty() && stack.back().second >= h) { @@5
                auto [j, sh] = stack.back(); stack.pop_back(); @@6
                best = max(best, sh * (i - j)); @@7
                start = j;                      // h can extend back to where sh began @@8
            }
            stack.push_back({start, h}); @@9
        }
        heights.pop_back();
        return best; @@10
    }
};`,
    java: `class Solution {
    public int largestRectangleArea(int[] heights) {
        int best = 0, n = heights.length; @@2
        Deque<int[]> stack = new ArrayDeque<>();   // {start index, height}, heights increasing @@2
        for (int i = 0; i <= n; i++) { @@3
            int h = i == n ? 0 : heights[i], start = i;   // h = 0 at the end flushes the stack @@3,4
            while (!stack.isEmpty() && stack.peek()[1] >= h) { @@5
                int[] top = stack.pop(); @@6
                best = Math.max(best, top[1] * (i - top[0])); @@7
                start = top[0];                 // h can extend back to where it began @@8
            }
            stack.push(new int[] {start, h}); @@9
        }
        return best; @@10
    }
}`,
    js: `function largestRectangleArea(heights) {
    let best = 0; const stack = [];        // [start index, height], heights increasing @@2
    [...heights, 0].forEach((h, i) => { @@3
        let start = i; @@4
        while (stack.length && stack.at(-1)[1] >= h) { @@5
            const [j, sh] = stack.pop(); @@6
            best = Math.max(best, sh * (i - j)); @@7
            start = j;                      // h can extend back to where sh began @@8
        }
        stack.push([start, h]); @@9
    });
    return best; @@10
}`,
    rust: `impl Solution {
    pub fn largest_rectangle_area(heights: Vec<i32>) -> i32 {
        let (mut best, mut stack) = (0, Vec::<(usize, i32)>::new());   // (start, height) increasing @@2
        for (i, &h) in heights.iter().chain(std::iter::once(&0)).enumerate() { @@3
            let mut start = i; @@4
            while let Some(&(j, sh)) = stack.last() { @@5
                if sh < h { break; } @@5
                stack.pop(); @@6
                best = best.max(sh * (i - j) as i32); @@7
                start = j;                      // h can extend back to where sh began @@8
            }
            stack.push((start, h)); @@9
        }
        best @@10
    }
}`,
    notes: {
      java: 'The `+ [0]` sentinel is handled by running the loop to `i == n` and treating that position\'s height as 0, so the input array is never copied.',
      rust: '`chain(std::iter::once(&0))` appends the sentinel lazily, without allocating a new vector.',
    },
  },
}
